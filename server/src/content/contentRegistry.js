import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';
import { parse } from 'node-html-parser';
import { sanitizeAnswerHtml, isBlankAnswer } from '../services/answerSanitizer.js';
import { validateOptionalMetadata } from './contentSchema.js';
import { answerToPlainText } from '../services/searchService.js';

// Internal projection cache follows entity lifetime and never adds fields to API payloads.
const searchProjections = new WeakMap();
export function searchTextFor(entity) {
  if (!searchProjections.has(entity)) searchProjections.set(entity, answerToPlainText(entity.answerHtml ?? ''));
  return searchProjections.get(entity);
}

export const contentRoot = fileURLToPath(new URL('../../content/', import.meta.url));
// Tests set CONTENT_ROOT to an empty fixture so the real course files never leak into API assertions.
export const defaultContentRoot = process.env.CONTENT_ROOT?.trim()
  ? path.resolve(process.env.CONTENT_ROOT.trim())
  : contentRoot;
const keyPattern = /^[a-z0-9][a-z0-9-]{0,119}$/;
export const sortContent = (a, b) => (a.order - b.order) || a.id.localeCompare(b.id);

// JSON is a YAML subset. Simple YAML scalar fields and string lists are also accepted.
export function parseMetadata(input) {
  if (input.trim().startsWith('{')) return JSON.parse(input);
  const data = {};
  let list;
  for (const line of input.split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const item = /^\s+-\s+(.+)$/.exec(line);
    if (item && list) { data[list].push(item[1].replace(/^["']|["']$/g, '')); continue; }
    const match = /^([\w]+):\s*(.*)$/.exec(line);
    if (!match) throw new Error('Unsupported front matter; use JSON or simple YAML fields.');
    const [, key, value] = match;
    list = undefined;
    if (!value) { data[key] = []; list = key; }
    else if (/^(true|false)$/.test(value)) data[key] = value === 'true';
    else if (/^-?\d+(\.\d+)?$/.test(value)) data[key] = Number(value);
    else if (value.startsWith('[')) data[key] = JSON.parse(value);
    else data[key] = value.replace(/^["']|["']$/g, '');
  }
  return data;
}

export class ContentRegistry {
  constructor(root = contentRoot) { this.root = root; this.entities = new Map(); this.errors = []; this.scannedAt = 0; this.pending = null; this.cache = new Map(); }
  async refresh(force = false) {
    if (this.pending) return this.pending;
    if (!force && Date.now() - this.scannedAt < 2000) return;
    this.pending = this.scan().finally(() => { this.pending = null; });
    return this.pending;
  }
  async scan() {
    const next = new Map(); const errors = []; const seen = new Set(); const activePaths = new Set();
    const walk = async (dir, parent = null) => {
      let entries;
      try { entries = await readdir(dir, { withFileTypes: true }); }
      catch (error) { if (error.code === 'ENOENT') return; throw error; }
      const config = ['skill.json', 'part.json', 'module.json'].find(name => entries.some(e => e.name === name && e.isFile() && !e.isSymbolicLink()));
      const load = async (name, kind, inherited) => {
        const full = path.join(dir, name); const relative = path.relative(this.root, full).split(path.sep).join('/');
        try {
          const info = await stat(full);
          if (info.size > 500000) throw new Error('Content exceeds 500 KB.');
          activePaths.add(relative);
          const cached = this.cache.get(relative);
          if (cached && cached.signature === `${info.mtimeMs}:${info.size}` && cached.inherited === inherited) {
            if (seen.has(cached.entity.id)) throw new Error(`Duplicate permanent ID: ${cached.entity.id}`);
            seen.add(cached.entity.id); next.set(cached.entity.id, cached.entity); return cached.entity.id;
          }
          let raw = await readFile(full, 'utf8'); let meta; let body = '';
          if (kind === 'article') {
            const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/.exec(raw);
            if (!match) throw new Error('Markdown requires front matter.');
            meta = parseMetadata(match[1]); body = match[2];
          } else meta = JSON.parse(raw);
          if (meta.schemaVersion !== 1 || !keyPattern.test(meta.id ?? '') || !keyPattern.test(meta.slug ?? '') || typeof meta.title !== 'string' || !meta.title.trim() || meta.title.length > 200) throw new Error('Require schemaVersion: 1, stable id, slug and title (maximum 200 characters).');
          if (typeof meta.published !== 'boolean' || !Number.isFinite(meta.order)) throw new Error('Require boolean published and numeric order.');
          const contentStatus = meta.contentStatus ?? (meta.published ? 'published' : 'draft');
          if (!['pending', 'draft', 'published'].includes(contentStatus)) throw new Error('Unknown contentStatus.');
          if ((contentStatus === 'published') !== meta.published) throw new Error('contentStatus and published must agree.');
          if (kind === 'article' && contentStatus === 'pending' && body.trim()) throw new Error('Pending articles must have an empty body.');
          if (meta.tags && (!Array.isArray(meta.tags) || meta.tags.some(t => typeof t !== 'string'))) throw new Error('Tags must be a string array.');
          const metadataError = validateOptionalMetadata(meta, kind);
          if (metadataError) throw new Error(metadataError);
          if (kind === 'module' && !['qa','notes','cheatsheet','roadmap','prompt'].includes(meta.type)) throw new Error('Unknown module type.');
          const id = `file:${meta.id}`;
          if (seen.has(id)) throw new Error(`Duplicate permanent ID: ${id}`);
          seen.add(id);
          const entity = { ...meta, contentStatus, id, kind, source: 'file', parentRef: meta.parentRef ?? inherited, sourcePath: relative, capabilities: { editContent: false, deleteContent: false } };
          if (kind !== 'skill' && !/^(file:[a-z0-9][a-z0-9-]{0,119}|[a-f\d]{24})$/.test(entity.parentRef ?? '')) throw new Error('Missing or invalid parentRef.');
          if (kind === 'article') {
            entity.answerHtml = sanitizeAnswerHtml(marked.parse(body));
            if (contentStatus === 'published' && isBlankAnswer(entity.answerHtml)) throw new Error('Published articles require learning content.');
            entity.plainText = parse(entity.answerHtml).textContent;
            entity.readingTimeMinutes = Math.max(1, Math.ceil(entity.plainText.split(/\s+/).length / 200));
          }
          this.cache.set(relative, { signature: `${info.mtimeMs}:${info.size}`, inherited, entity });
          next.set(id, entity); return id;
        } catch (error) {
          errors.push({ path: relative, message: error.message });
          const previous = [...this.entities.values()].find(e => e.sourcePath === relative);
          if (previous && !next.has(previous.id)) next.set(previous.id, previous);
          return null;
        }
      };
      if (config) parent = await load(config, config.split('.')[0], parent);
      for (const entry of entries.sort((a,b) => a.name.localeCompare(b.name))) {
        if (entry.isSymbolicLink()) continue;
        if (entry.isDirectory() && entry.name !== 'assets') await walk(path.join(dir, entry.name), parent);
        else if (entry.isFile() && entry.name.endsWith('.md')) await load(entry.name, 'article', parent);
      }
    };
    await walk(path.join(this.root, 'courses'));
    for (const entity of next.values()) {
      if (!entity.parentRef?.startsWith('file:')) continue;
      const parent = next.get(entity.parentRef);
      const valid = entity.kind === 'part' ? ['skill'] : entity.kind === 'module' ? ['skill','part'] : ['module'];
      if (!parent || !valid.includes(parent.kind)) { errors.push({ path: entity.sourcePath, message: 'Missing parent or incorrect parent type.' }); next.delete(entity.id); }
    }
    for (const key of this.cache.keys()) if (!activePaths.has(key)) this.cache.delete(key);
    this.entities = next; this.errors = errors; this.scannedAt = Date.now();
  }
  published(entity) {
    if (!entity?.published) return false;
    return !entity.parentRef?.startsWith('file:') || this.published(this.entities.get(entity.parentRef));
  }
  /** Nearest explicit topic on the entity or its file ancestors; null means "use the teal default". */
  topicOf(entity) {
    let current = entity;
    const seen = new Set();
    while (current && !seen.has(current.id)) {
      seen.add(current.id);
      if (current.topic) return current.topic;
      current = current.parentRef?.startsWith('file:') ? this.entities.get(current.parentRef) : null;
    }
    return null;
  }
  list({ owner = false, bodies = false } = {}) {
    return [...this.entities.values()].filter(e => owner || this.published(e)).sort(sortContent).map(e => {
      const result = { ...e };
      if (!owner) delete result.sourcePath;
      if (!bodies) { delete result.answerHtml; delete result.plainText; }
      return result;
    });
  }
}
export const contentRegistry = new ContentRegistry(defaultContentRoot);
