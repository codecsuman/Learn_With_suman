import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { ContentRegistry, contentRoot } from '../src/content/contentRegistry.js';
const [command, ...args] = process.argv.slice(2);
const options = {};
for (let i=0;i<args.length;i+=2) { if (!args[i].startsWith('--') || !args[i+1]) throw new Error('Expected --option value'); options[args[i].slice(2)] = args[i+1]; }
const slug = value => value?.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
async function main() {
  const registry = new ContentRegistry(); await registry.refresh(true);
  if (['validate','report'].includes(command)) {
    process.stdout.write(JSON.stringify({ count: registry.entities.size, errors: registry.errors },null,2)+'\n');
    if (registry.errors.length) process.exitCode=1;
    return;
  }
  const kind = command?.replace('create-','');
  if (!['skill','part','module','article'].includes(kind)) throw new Error('Unknown content command.');
  const title = options.title; const name = slug(options.id ?? title);
  if (!title || !name || !/^[a-z0-9][a-z0-9-]{0,119}$/.test(options.id ?? name)) throw new Error('Provide --title and a safe optional --id.');
  let dir = path.join(contentRoot,'courses');
  let parent;
  if (kind !== 'skill') {
    const parentKind = kind === 'part' ? 'skill' : kind === 'article' ? 'module' : options.part ? 'part' : 'skill';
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
  const metadata = { schemaVersion:1,id,slug:name,title,description:'',order:1,published:false,...(kind === 'module' ? {type:'notes'} : {}),...(kind === 'article' ? {contentStatus:'pending'} : {}) };
  await mkdir(dir,{recursive:true});
  const target = path.join(dir,kind === 'article' ? `${name}.md` : `${kind}.json`);
  const text = kind === 'article' ? `---\n${JSON.stringify(metadata,null,2)}\n---\n` : JSON.stringify(metadata,null,2)+'\n';
  await writeFile(target,text,{flag:'wx'});
  process.stdout.write(`Created ${path.relative(contentRoot,target)} (${kind === 'article' ? 'pending' : 'draft'})\n`);
}
main().catch(error => { process.stderr.write(error.message+'\n'); process.exitCode=1; });
