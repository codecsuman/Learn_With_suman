import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { ContentRegistry, parseMetadata } from '../src/content/contentRegistry.js';

const root=new URL('../../',import.meta.url);
const completion=JSON.parse(await readFile(new URL('docs/sources/java-authored-completion.json',root),'utf8'));
const digest=text=>createHash('sha256').update(text).digest('hex');

test('authorized completion preserves original identities and binds verification to current answer bytes',async()=>{
  const completed=completion.records.filter(e=>e.previousStatus==='pending');
  assert.equal(completed.length,162);
  assert.ok(completion.verification.length>150);
  assert.ok(completion.verification.every(e=>e.status==='passed'));
  for(const entry of completion.records){
    assert.equal(digest(entry.original),entry.originalFileSha256);
    const raw=await readFile(new URL(entry.path,root),'utf8');
    assert.equal(digest(raw),entry.fileSha256,entry.path);
    const match=/^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(raw);assert.ok(match);
    const meta=parseMetadata(match[1]);
    const old=/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(entry.original);
    const previous=parseMetadata(old[1]);
    for(const key of ['id','slug','title','order','sourceId','sourceStartLine','sourceEndLine'])assert.equal(meta[key],previous[key],`${entry.path}: ${key}`);
    assert.equal(meta.contentStatus,'published');assert.equal(meta.published,true);
    assert.equal(meta.authoredSourceId,completion.sourceId);
    assert.ok(match[2].startsWith(old[2]));
    assert.match(match[2],/```(?:java|sql)\n/);
    assert.match(match[2],/dry run/i);
  }
});

test('all planned file-course lessons are published and completed company practice is publicly readable',async()=>{
  const registry=new ContentRegistry();await registry.refresh(true);assert.deepEqual(registry.errors,[]);
  const all=registry.list({owner:true,bodies:true});
  const topics=all.filter(e=>e.sourcePath.startsWith('courses/java/') && e.kind==='article' && e.role!=='reference');
  assert.equal(topics.length,1204);
  assert.ok(topics.every(e=>e.contentStatus==='published'));
  const companies=topics.filter(e=>e.sourcePath.includes('06-company-wise-coding-preparation/'));
  assert.equal(companies.length,100);
  const publicIds=new Set(registry.list().map(e=>e.id));
  for(const entry of companies){assert.ok(publicIds.has(entry.id));assert.ok(entry.answerHtml.length>500);}
});
