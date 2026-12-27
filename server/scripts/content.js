import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { ContentRegistry, defaultContentRoot as contentRoot } from '../src/content/contentRegistry.js';
const [command, ...args] = process.argv.slice(2);
const options = {};
for (let i=0;i<args.length;i+=2) { if (!args[i].startsWith('--') || !args[i+1]) throw new Error('Expected --option value'); options[args[i].slice(2)] = args[i+1]; }
const slug = value => value?.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const isDbRef = value => /^[a-f\d]{24}$/.test(value);

/** Resolve a CLI parent reference (file id, slug or 24-hex MongoDB id) to a permanent ref. */
function resolveParentRef(registry, reference) {
  if (!reference) throw new Error('Provide --parentRef or a parent option.');
  if (isDbRef(reference)) return reference;
  const normalized = reference.startsWith('file:') ? reference : `file:${reference}`;
  const matches = [...registry.entities.values()].filter(e => e.id === normalized || e.slug === reference);
  if (matches.length > 1) throw new Error('Parent slug is ambiguous; use its permanent metadata ID.');
  if (!matches[0]) throw new Error(`No content parent matches "${reference}".`);
  return matches[0].id;
}

/** Rewrite one entity's `parentRef` in its own metadata file (JSON config or JSON front matter). */
async function writeParentRef(file, parentRef) {
  const text = await readFile(file, 'utf8');
  if (text.trim().startsWith('{')) {
    const meta = JSON.parse(text);
    meta.parentRef = parentRef;
    await writeFile(file, JSON.stringify(meta, null, 2) + '\n');
    return;
  }
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---(\r?\n|$)([\s\S]*)$/);
  if (!match) throw new Error(`${path.relative(contentRoot, file)} has an unsupported format; edit parentRef manually.`);
  let meta;
  try { meta = JSON.parse(match[1]); }
  catch { throw new Error(`${path.relative(contentRoot, file)} front matter is not JSON; edit parentRef manually.`); }
  meta.parentRef = parentRef;
  await writeFile(file, `---\n${JSON.stringify(meta, null, 2)}\n---${match[2]}${match[3]}`);
}

/**
 * Locate an entity's metadata file even when the registry excluded it (missing
 * parents keep the file on disk but drop the entity from `registry.entities`).
 */
async function findEntityFile(id) {
  const rawId = id.startsWith('file:') ? id.slice(5) : id;
  const walk = async (directory) => {
    let entries;
    try { entries = await readdir(directory, { withFileTypes: true }); } catch { return null; }
    for (const entry of entries) {
      if (entry.isSymbolicLink()) continue;
      const full = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        const found = await walk(full);
        if (found) return found;
        continue;
      }
      if (!entry.name.endsWith('.json') && !entry.name.endsWith('.md')) continue;
      try {
        const text = await readFile(full, 'utf8');
        let meta = null;
        if (text.trim().startsWith('{')) meta = JSON.parse(text);
        else {
          const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
          if (match) meta = JSON.parse(match[1]);
        }
        if (meta && String(meta.id ?? '') === rawId) return full;
      } catch { /* unparseable files cannot hold a recoverable id */ }
    }
    return null;
  };
  return walk(path.join(contentRoot, 'courses'));
}

async function main() {
  const registry = new ContentRegistry(contentRoot); await registry.refresh(true);
  if (['validate','report'].includes(command)) {
    process.stdout.write(JSON.stringify({ count: registry.entities.size, errors: registry.errors },null,2)+'\n');
    if (registry.errors.length) process.exitCode=1;
    return;
  }
  if (command === 'reassign-parent') {
    // Missing-parent recovery: point an orphaned entity at an existing parent.
    // Works for entities the registry excluded (their files stay on disk).
    const id = options.id?.startsWith('file:') ? options.id : `file:${options.id}`;
    const entity = registry.entities.get(id);
    if (entity && entity.kind === 'skill') throw new Error('Skills have no parent.');
    const parentRef = resolveParentRef(registry, options.parentRef);
    if (parentRef === id) throw new Error('An entity cannot be its own parent.');
    if (entity) {
      let target = parentRef.startsWith('file:') ? registry.entities.get(parentRef) : null;
      const seen = new Set();
      // Walk from the new parent up; hitting the entity means a cycle.
      while (target) {
        if (target.id === id) throw new Error('Reassignment would create a cycle.');
        if (seen.has(target.id)) break;
        seen.add(target.id);
        target = target.parentRef?.startsWith('file:') ? registry.entities.get(target.parentRef) : null;
      }
    }
    const file = entity ? path.join(contentRoot, entity.sourcePath) : await findEntityFile(id);
    if (!file) throw new Error(`Could not locate a metadata file for "${id}".`);
    await writeParentRef(file, parentRef);
    process.stdout.write(`Reassigned ${id} → ${parentRef}\n`);
    return;
  }
  const kind = command?.replace('create-','');
  if (!['skill','part','group','module','article'].includes(kind)) throw new Error('Unknown content command.');
  const title = options.title; const name = slug(options.id ?? title);
  if (!title || !name || !/^[a-z0-9][a-z0-9-]{0,119}$/.test(options.id ?? name)) throw new Error('Provide --title and a safe optional --id.');
  let dir = path.join(contentRoot,'courses');
  let parent;
  let explicitParentRef = null;
  if (options.parentRef) {
    // Mixed-source creation: an explicit parentRef may point at a database
    // parent (24-hex), in which case the file content lives under
    // courses/external/; file parents place the entity inside the parent's
    // directory while still pinning the permanent parentRef.
    explicitParentRef = resolveParentRef(registry, options.parentRef);
    if (explicitParentRef.startsWith('file:')) {
      dir = path.dirname(path.join(contentRoot, registry.entities.get(explicitParentRef).sourcePath));
    } else {
      dir = path.join(dir, 'external');
    }
  } else if (kind !== 'skill') {
    const parentKind = kind === 'part' ? 'skill' : kind === 'group' ? 'module'
      : kind === 'article' ? (options.group ? 'group' : 'module')
      : options.part ? 'part' : 'skill';
    const reference = options[parentKind];
    const matches = [...registry.entities.values()].filter(e => e.kind === parentKind && (e.id === `file:${reference}` || e.slug === reference));
    if (matches.length > 1) throw new Error('Parent slug is ambiguous; use its permanent metadata ID.');
    parent = matches[0];
    if (!parent) throw new Error(`Provide an existing --${parentKind}.`);
    dir = path.dirname(path.join(contentRoot,parent.sourcePath));
  }
  if (kind !== 'article') dir = path.join(dir,name);
  const id = options.id ?? `${name}-${randomUUID().slice(0,8)}`;
  if (registry.entities.has(`file:${id}`)) throw new Error('ID already exists.');
  const metadata = { schemaVersion:1,id,slug:name,title,description:'',order:1,published:false,...(explicitParentRef ? {parentRef: explicitParentRef} : {}),...(kind === 'module' ? {type:'notes'} : {}),...(kind === 'article' ? {contentStatus:'pending'} : {}) };
  await mkdir(dir,{recursive:true});
  const target = path.join(dir,kind === 'article' ? `${name}.md` : `${kind}.json`);
  const text = kind === 'article' ? `---\n${JSON.stringify(metadata,null,2)}\n---\n` : JSON.stringify(metadata,null,2)+'\n';
  await writeFile(target,text,{flag:'wx'});
  process.stdout.write(`Created ${path.relative(contentRoot,target)} (${kind === 'article' ? 'pending' : 'draft'})\n`);
}
main().catch(error => { process.stderr.write(error.message+'\n'); process.exitCode=1; });
