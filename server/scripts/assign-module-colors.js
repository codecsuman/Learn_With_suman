#!/usr/bin/env node
/**
 * Assigns a stable colour to every course module.
 *
 * Rules:
 * - An existing `color` in module.json is never changed (reordering is safe).
 * - Otherwise a suggested colour is used when one exists, else the palette
 *   cycles in module order within the part.
 * - Two neighbouring modules never share a colour on first assignment.
 *
 * Usage:
 *   node scripts/assign-module-colors.js           # print the proposed list
 *   node scripts/assign-module-colors.js --apply   # save colours into module.json
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { contentRoot } from '../src/content/contentRegistry.js';

export const PALETTE = [
  'orange', 'violet', 'blue', 'fuchsia', 'cyan', 'rose',
  'gold', 'emerald', 'indigo', 'lime', 'sky', 'stone',
];

/** Starting colours suggested by the design brief (module title -> palette name). */
export const SUGGESTED = {
  'Java Fundamentals': 'orange',
  'Control Flow': 'gold',
  'Basic Java Programming Questions': 'lime',
  'Pattern Programming': 'sky',
  Methods: 'cyan',
  'Object-Oriented Programming': 'violet',
  Strings: 'emerald',
  'Exception Handling': 'rose',
  'Collections Framework': 'blue',
  'Modern Java Features': 'indigo',
  'Multithreading and Concurrency': 'fuchsia',
  'Advanced Java Fundamentals': 'stone',
  'Algorithm Fundamentals': 'stone',
  Arrays: 'orange',
  'Sorting Algorithms': 'gold',
  'Binary Search': 'blue',
  Hashing: 'cyan',
  'Two Pointers': 'violet',
  'Sliding Window': 'sky',
  'Prefix Sum': 'lime',
  'Linked Lists': 'rose',
  'Stack and Queue': 'indigo',
  'Recursion and Backtracking': 'fuchsia',
  'Binary Trees': 'emerald',
  'Binary Search Trees': 'orange',
  'Heap and Priority Queue': 'blue',
  'Greedy Algorithms': 'gold',
  Graphs: 'violet',
  'Dynamic Programming': 'rose',
  'Bit Manipulation': 'cyan',
  'Mathematics and Number Theory': 'lime',
  Matrix: 'sky',
  Trie: 'indigo',
  'Advanced Data Structures': 'fuchsia',
};

/**
 * @param {Array<{id:string,title:string,partId:string,order:number,color?:string}>} modules
 * @returns {Map<string,string>} module id -> palette name
 */
export function assignColors(modules, { palette = PALETTE, suggested = SUGGESTED } = {}) {
  const parts = new Map();
  for (const module of modules) {
    const list = parts.get(module.partId) ?? [];
    list.push(module);
    parts.set(module.partId, list);
  }
  const assigned = new Map();
  for (const list of parts.values()) {
    list.sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
    let previous = null;
    for (const module of list) {
      let color = module.color ?? null;
      let locked = Boolean(module.color);
      if (!color) {
        const preferred = suggested[module.title];
        const start = preferred ? palette.indexOf(preferred) : list.indexOf(module) % palette.length;
        for (let i = 0; i < palette.length; i++) {
          const candidate = palette[(start + i) % palette.length];
          if (candidate !== previous) { color = candidate; break; }
        }
      }
      // Only a fresh assignment may be adjusted to avoid a neighbour clash.
      if (!locked && color === previous) {
        const start = palette.indexOf(color);
        for (let i = 1; i <= palette.length; i++) {
          const candidate = palette[(start + i) % palette.length];
          if (candidate !== previous) { color = candidate; break; }
        }
      }
      assigned.set(module.id, color);
      previous = color;
    }
  }
  return assigned;
}

async function collectModules(dir) {
  const modules = [];
  const walk = async (current, partId = null) => {
    const entries = await readdir(current, { withFileTypes: true });
    const part = entries.find(entry => entry.isFile() && entry.name === 'part.json');
    let nextPart = partId;
    if (part) {
      const meta = JSON.parse(await readFile(path.join(current, 'part.json'), 'utf8'));
      nextPart = meta.id;
    }
    const module = entries.find(entry => entry.isFile() && entry.name === 'module.json');
    if (module) {
      const file = path.join(current, 'module.json');
      const meta = JSON.parse(await readFile(file, 'utf8'));
      modules.push({ id: meta.id, title: meta.title, order: meta.order, color: meta.color, partId: nextPart, file });
    }
    for (const entry of entries) {
      if (entry.isDirectory() && entry.name !== 'assets') await walk(path.join(current, entry.name), nextPart);
    }
  };
  await walk(path.join(contentRoot, 'courses'));
  return modules;
}

async function main() {
  const apply = process.argv.includes('--apply');
  const modules = await collectModules(path.join(contentRoot, 'courses'));
  const colors = assignColors(modules);
  const rows = modules
    .sort((a, b) => a.partId.localeCompare(b.partId) || a.order - b.order)
    .map(module => ({ ...module, color: colors.get(module.id) }));
  for (const row of rows) console.log(`${row.partId.padEnd(40)} ${String(row.order).padStart(2)}  ${row.color.padEnd(8)} ${row.title}`);
  if (!apply) {
    console.log('\nDry run. Re-run with --apply to save these colours into module.json files.');
    return;
  }
  for (const row of rows) {
    const meta = JSON.parse(await readFile(row.file, 'utf8'));
    if (meta.color) continue;
    meta.color = row.color;
    await writeFile(row.file, `${JSON.stringify(meta, null, 2)}\n`);
  }
  console.log('\nSaved colours into module.json files.');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(error => { console.error(error); process.exitCode = 1; });
}
