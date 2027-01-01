import { readdir, readFile, stat } from 'node:fs/promises';
import { readFileSync, readdirSync, watch } from 'node:fs';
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

// Bounded lazy body cache. Rendered HTML + plain text + raw Markdown for file
// articles share a byte budget; beyond it the oldest payloads are evicted (LRU by
// scan order / access) and re-materialised on demand through non-enumerable
// getters, so API list payloads stay body-free and memory stays bounded.
// Read lazily so tests can lower the budget at runtime.
const bodyCacheMaxBytes = () =>
  Number.parseInt(process.env.CONTENT_BODY_CACHE_BYTES ?? '', 10) || 8 * 1024 * 1024;
// The filesystem watcher refreshes the registry as soon as files change. The
// lazy TTL is only a fallback for environments where watching is unavailable,
// so keep it long enough that normal reads do not rescan the whole tree.
const refreshTtlMs = () =>
  Number.parseInt(process.env.CONTENT_REFRESH_TTL_MS ?? '', 10) || 30_000;
const byteLength = (value) => Buffer.byteLength(value ?? '', 'utf8');

// Optional resolver so the server (with a live MongoDB connection) can verify that
// a file entity's 24-hex parentRef points at a real skill/module of the expected
// kind. The `content:validate` CLI has no connection and therefore skips the check.
let dbParentResolver = null;
export function setDbParentResolver(resolver) {
  dbParentResolver = resolver ?? null;
}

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

/** Parent kinds accepted for each container/article kind (file-side hierarchy). */
const validParentsFor = (kind) => {
  if (kind === 'part') return ['skill'];
  if (kind === 'group') return ['module'];
  if (kind === 'module') return ['skill', 'part'];
  return ['module', 'group']; // article
};

/** Kinds a 24-hex database parentRef may point at, given the child kind. */
const dbParentKindsFor = (kind) => {
  if (kind === 'article') return ['module'];
  if (kind === 'group') return ['module'];
  if (kind === 'part') return ['skill'];
  if (kind === 'module') return ['skill'];
  return [];
};

export class ContentRegistry {
  constructor(root = contentRoot) {
    this.root = root;
    this.entities = new Map();
    this.errors = [];
    this.scannedAt = 0;
    this.pending = null;
    this.cache = new Map();
    this.parentCache = new Map();
    this.changeListeners = new Set();
  }
  async refresh(force = false) {
    if (this.pending) return this.pending;
    if (!force && Date.now() - this.scannedAt < refreshTtlMs()) return;
    this.pending = this.scan().finally(() => { this.pending = null; });
    return this.pending;
  }

  /** Subscribe to watcher-driven refresh notifications. Returns an unsubscribe fn. */
  onChange(listener) {
    this.changeListeners.add(listener);
    return () => this.changeListeners.delete(listener);
  }

  emitChange(info) {
    for (const listener of [...this.changeListeners]) {
      try { listener(info); } catch { /* one bad listener must not break the stream */ }
    }
  }

  /**
   * Resolve a database parent reference through the optional resolver.
   * Returns true (exists with an accepted kind), false (missing/incorrect) or
   * null (no resolver / connection unavailable → skip validation). Cached per scan.
   */
  async resolveDbParent(id, expectedKinds) {
    if (!dbParentResolver) return null;
    const key = `${id}|${expectedKinds.join(',')}`;
    if (this.parentCache.has(key)) return this.parentCache.get(key);
    let result = null;
    try {
      result = await dbParentResolver(id, expectedKinds);
      if (result !== true && result !== false) result = null;
    } catch {
      result = null;
    }
    this.parentCache.set(key, result);
    return result;
  }

  /**
   * Render (or re-render after budget eviction) one article body.
   * Reads synchronously from disk only when the payload was evicted.
   */
  materializeBody(relative) {
    const entry = this.cache.get(relative);
    if (!entry) return { html: '', plain: '' };
    if (entry.html !== undefined) return { html: entry.html, plain: entry.plain };
    let raw = entry.raw;
    if (raw === undefined) {
      try {
        const file = readFileSync(path.join(this.root, relative), 'utf8');
        const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/.exec(file);
        raw = match ? match[2] : '';
      } catch {
        return { html: '', plain: '' };
      }
      entry.raw = raw;
    }
    const html = sanitizeAnswerHtml(marked.parse(raw));
    const plain = parse(html).textContent;
    entry.html = html;
    entry.plain = plain;
    entry.bytes = byteLength(entry.raw) + byteLength(html) + byteLength(plain);
    this.enforceBodyBudget(relative);
    // Touch so this entry becomes the newest for future eviction decisions.
    this.cache.delete(relative);
    this.cache.set(relative, entry);
    return { html, plain };
  }

  /** Evict the oldest body payloads until the shared byte budget is respected. */
  enforceBodyBudget(excludeKey) {
    const maxBytes = bodyCacheMaxBytes();
    let total = 0;
    for (const entry of this.cache.values()) total += entry.bytes ?? 0;
    if (total <= maxBytes) return;
    for (const [key, entry] of this.cache) {
      if (total <= maxBytes) break;
      if (key === excludeKey || !entry.bytes) continue;
      total -= entry.bytes;
      entry.raw = undefined;
      entry.html = undefined;
      entry.plain = undefined;
      entry.bytes = 0;
    }
  }

  /** Attach non-enumerable lazy body accessors (never appear in `{...entity}` copies). */
  attachBodyAccessors(entity, relative) {
    Object.defineProperty(entity, 'answerHtml', {
      configurable: true, enumerable: false,
      get: () => this.materializeBody(relative).html,
    });
    Object.defineProperty(entity, 'plainText', {
      configurable: true, enumerable: false,
      get: () => this.materializeBody(relative).plain,
    });
  }

  async scan() {
    const next = new Map(); const errors = []; const seen = new Set(); const activePaths = new Set();
    this.parentCache = new Map();
    const walk = async (dir, parent = null) => {
      let entries;
      try { entries = await readdir(dir, { withFileTypes: true }); }
      catch (error) { if (error.code === 'ENOENT') return; throw error; }
      const config = ['skill.json', 'group.json', 'part.json', 'module.json'].find(name => entries.some(e => e.name === name && e.isFile() && !e.isSymbolicLink()));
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
          // External MongoDB parents are verified only when a resolver is installed
          // (the API server); the standalone validator skips this check.
          if (kind !== 'skill' && /^[a-f\d]{24}$/.test(entity.parentRef ?? '')) {
            const exists = await this.resolveDbParent(entity.parentRef, dbParentKindsFor(kind));
            if (exists === false) throw new Error('Missing MongoDB parent reference or incorrect parent type.');
          }
          let html; let plainText;
          if (kind === 'article') {
            html = sanitizeAnswerHtml(marked.parse(body));
            if (contentStatus === 'published' && isBlankAnswer(html)) throw new Error('Published articles require learning content.');
            plainText = parse(html).textContent;
            entity.readingTimeMinutes = Math.max(1, Math.ceil(plainText.split(/\s+/).length / 200));
          }
          const entry = { signature: `${info.mtimeMs}:${info.size}`, inherited, entity };
          if (kind === 'article') {
            entry.raw = body;
            entry.html = html;
            entry.plain = plainText;
            entry.bytes = byteLength(body) + byteLength(html) + byteLength(plainText);
            this.attachBodyAccessors(entity, relative);
            this.cache.set(relative, entry);
            this.enforceBodyBudget(relative);
          } else {
            this.cache.set(relative, entry);
          }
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
        if (entry.isDirectory() && entry.name !== 'assets' && entry.name !== 'shared-assets') await walk(path.join(dir, entry.name), parent);
        else if (entry.isFile() && entry.name.endsWith('.md')) await load(entry.name, 'article', parent);
      }
    };
    await walk(path.join(this.root, 'courses'));
    for (const entity of next.values()) {
      if (!entity.parentRef?.startsWith('file:')) continue;
      const parent = next.get(entity.parentRef);
      const valid = validParentsFor(entity.kind);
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
      if (bodies && e.kind === 'article') {
        // Materialise explicitly; the lazy accessors are non-enumerable.
        result.answerHtml = e.answerHtml;
        result.plainText = e.plainText;
      }
      return result;
    });
  }
}
export const contentRegistry = new ContentRegistry(defaultContentRoot);

// ---------------------------------------------------------------------------
// Filesystem watcher: debounced refresh + change events that drive the SSE
// push-refresh stream. Recursive fs.watch is used where the platform supports
// it; otherwise every directory under the content root is watched and the
// fallback watchers are re-attached after each refresh so new directories are
// covered too.
// ---------------------------------------------------------------------------
let contentWatcherStop = null;

export function startContentWatcher({ root = defaultContentRoot, debounceMs = 400 } = {}) {
  if (contentWatcherStop) return contentWatcherStop;
  let timer = null;
  let watchers = [];
  let stopped = false;
  let recursive = true;

  const schedule = () => {
    clearTimeout(timer);
    timer = setTimeout(fire, debounceMs);
  };

  const fire = async () => {
    if (stopped) return;
    try {
      await contentRegistry.refresh(true);
      contentRegistry.emitChange({ scannedAt: contentRegistry.scannedAt, count: contentRegistry.entities.size });
    } catch { /* refresh failures surface through registry.errors */ }
    if (!recursive) attachAll();
  };

  const attachAll = () => {
    for (const w of watchers) { try { w.close(); } catch { /* already closed */ } }
    watchers = [];
    if (recursive) {
      try {
        watchers.push(watch(root, { recursive: true }, schedule));
        return;
      } catch {
        recursive = false;
      }
    }
    const walk = (directory) => {
      let entries;
      try { entries = readdirSync(directory, { withFileTypes: true }); } catch { return; }
      for (const entry of entries) {
        if (!entry.isDirectory() || entry.isSymbolicLink()) continue;
        const child = path.join(directory, entry.name);
        try { watchers.push(watch(child, schedule)); } catch { /* unreadable dir */ }
        walk(child);
      }
    };
    walk(root);
  };

  attachAll();

  contentWatcherStop = () => {
    stopped = true;
    clearTimeout(timer);
    for (const w of watchers) { try { w.close(); } catch { /* already closed */ } }
    watchers = [];
    contentWatcherStop = null;
  };
  return contentWatcherStop;
}
