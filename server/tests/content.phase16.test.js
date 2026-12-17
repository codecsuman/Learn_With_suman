import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rename, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { ContentRegistry } from '../src/content/contentRegistry.js';

async function fixture(run) {
 const root = await mkdtemp(path.join(os.tmpdir(),'lws-content-'));
 const dir = path.join(root,'courses','example','module'); await mkdir(dir,{recursive:true});
 const meta = (id,title,extra={}) => JSON.stringify({schemaVersion:1,id,slug:id,title,order:1,published:true,...extra});
 await writeFile(path.join(root,'courses','example','skill.json'),meta('example','Example'));
 await writeFile(path.join(dir,'module.json'),meta('example-module','Module',{type:'notes'}));
 const article = (id='example-article',extra={},body='## Hello\n\nExample material') => `---\n${meta(id,'Article',extra)}\n---\n${body}`;
 await writeFile(path.join(dir,'article.md'),article());
 try { await run(new ContentRegistry(root),dir,article); } finally { await rm(root,{recursive:true,force:true}); }
}
test('discovers normalized hierarchy without MongoDB',()=>fixture(async registry=>{
 await registry.refresh(true); assert.equal(registry.errors.length,0); assert.equal(registry.list().length,3);
 const article=registry.list({bodies:true}).find(e=>e.kind==='article');
 assert.equal(article.parentRef,'file:example-module'); assert.match(article.answerHtml,/<h2>Hello/);
 assert.equal(registry.list().find(e=>e.kind==='article').answerHtml,undefined);
 assert.equal(article.sourcePath,undefined);
}));
test('renames retain permanent identities and updates refresh',()=>fixture(async(registry,dir,article)=>{
 await registry.refresh(true); await rename(path.join(dir,'article.md'),path.join(dir,'renamed.md'));
 await writeFile(path.join(dir,'renamed.md'),article('example-article',{},'Updated body'));
 await registry.refresh(true); assert.match(registry.entities.get('file:example-article').plainText,/Updated/);
}));
test('draft ancestors hide published descendants',()=>fixture(async(registry,dir)=>{
 const target=path.join(dir,'module.json'); const fs=await import('node:fs/promises');
 const meta=JSON.parse(await fs.readFile(target,'utf8')); meta.published=false; await writeFile(target,JSON.stringify(meta));
 await registry.refresh(true); assert.equal(registry.list().length,1); assert.equal(registry.list({owner:true}).length,3);
}));
test('duplicates report validation errors',()=>fixture(async(registry,dir,article)=>{
 await writeFile(path.join(dir,'duplicate.md'),article()); await registry.refresh(true);
 assert.ok(registry.errors.some(e=>e.message.includes('Duplicate')));
}));
test('invalid updates retain last valid article',()=>fixture(async(registry,dir)=>{
 await registry.refresh(true); await writeFile(path.join(dir,'article.md'),'bad front matter'); await registry.refresh(true);
 assert.equal(registry.errors.length,1); assert.ok(registry.entities.has('file:example-article'));
}));
test('HTML scripts and unsafe attributes are removed',()=>fixture(async(registry,dir,article)=>{
 await writeFile(path.join(dir,'article.md'),article('example-article',{},'<script>alert(1)</script><img src="x" onerror="alert(1)"><a href="javascript:alert(1)">unsafe</a>'));
 await registry.refresh(true); const html=registry.entities.get('file:example-article').answerHtml;
 assert.doesNotMatch(html,/script|onerror|javascript:/);
}));
test('missing parents exclude orphaned children',()=>fixture(async(registry,dir)=>{
 await rm(path.join(dir,'module.json')); await registry.refresh(true);
 assert.ok(registry.errors.length); assert.ok(!registry.list().some(e=>e.kind==='article'));
}));

test('file export loader uses safe ordered article content and blocks drafts',()=>fixture(async(registry,dir,article)=>{
 const { contentRegistry } = await import('../src/content/contentRegistry.js');
 const { loadExportContent } = await import('../src/services/export/contentLoader.js');
 const previousRoot=contentRegistry.root;
 try {
  contentRegistry.root=registry.root; contentRegistry.entities.clear(); contentRegistry.cache.clear(); await contentRegistry.refresh(true);
  const output=await loadExportContent('skill','file:example');
  assert.equal(output.sections.length,1);assert.equal(output.sections[0].questions[0].id,'file:example-article');
  assert.match(output.sections[0].questions[0].answer,/<h2>Hello/);
  await writeFile(path.join(dir,'article.md'),article('example-article',{published:false})); await contentRegistry.refresh(true);
  await assert.rejects(loadExportContent('question','file:example-article'),error=>error.status===404);
 } finally {contentRegistry.root=previousRoot;contentRegistry.entities.clear();contentRegistry.cache.clear();contentRegistry.scannedAt=0;}
}));

test('content endpoints reject malformed IDs and protect owner diagnostics without MongoDB',async()=>{
 const { createApp } = await import('../src/app.js');
 const { default: request } = await import('supertest');
 const app=createApp();
 const invalid=await request(app).get('/api/content/not-an-id');
 assert.equal(invalid.status,400); assert.equal(invalid.body.error.code,'INVALID_ID');
 const report=await request(app).get('/api/content/report');
 assert.equal(report.status,401);
});
