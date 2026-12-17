import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { ContentRegistry, contentRoot, sortContent } from '../src/content/contentRegistry.js';
import { buildContentTracker } from '../src/content/contentTracker.js';

test('Java skeleton matches the supplied six-part 61-module outline exactly', async()=>{
  const source=JSON.parse(await readFile(new URL('../../docs/sources/java-module-outline.json',import.meta.url),'utf8'));
  const registry=new ContentRegistry(); await registry.refresh(true);
  assert.deepEqual(registry.errors,[]);
  const all=registry.list({owner:true}); const course=all.find(e=>e.id==='file:java');
  assert.equal(course.title,'Java + DSA + Placement Preparation');
  const parts=all.filter(e=>e.parentRef===course.id).sort(sortContent);
  assert.equal(parts.length,6);
  assert.deepEqual(parts.map(e=>e.title),source.parts.map(e=>e.title));
  for(let i=0;i<parts.length;i++) {
    const modules=all.filter(e=>e.parentRef===parts[i].id).sort(sortContent);
    assert.deepEqual(modules.map(e=>e.title),source.parts[i].modules);
    assert.deepEqual(modules.map(e=>e.order),modules.map((_,index)=>index+1));
  }
  const metrics=buildContentTracker(all);
  const imported = JSON.parse(await readFile(new URL('../../docs/sources/java-material-import.json',import.meta.url),'utf8'));
  // Module 1 was supplied separately after the bulk import: 10 topics, 1 published.
  const moduleOne = all.filter(e=>e.parentRef==='file:java-core-java-java-fundamentals');
  assert.equal(moduleOne.length,10);
  assert.equal(moduleOne.filter(e=>e.contentStatus==='published').length,1);
  assert.equal(moduleOne.filter(e=>e.contentStatus==='pending').length,9);
  assert.equal(moduleOne.find(e=>e.id==='file:java-core-java-java-fundamentals-introduction-to-java').title,'Introduction to Java');
  // Modules 2–6 were supplied separately after Module 1: 27, 27, 22, 14 and 26 published lessons.
  const moduleTwo = all.filter(e=>e.parentRef==='file:java-core-java-control-flow').sort(sortContent);
  const moduleThree = all.filter(e=>e.parentRef==='file:java-core-java-basic-java-programming-questions').sort(sortContent);
  const moduleFour = all.filter(e=>e.parentRef==='file:java-core-java-pattern-programming').sort(sortContent);
  const moduleFive = all.filter(e=>e.parentRef==='file:java-core-java-methods').sort(sortContent);
  const moduleSix = all.filter(e=>e.parentRef==='file:java-core-java-object-oriented-programming').sort(sortContent);
  assert.equal(moduleTwo.length,27);
  assert.equal(moduleTwo.filter(e=>e.contentStatus==='published').length,27);
  assert.deepEqual(moduleTwo.map(e=>e.order),moduleTwo.map((_,index)=>index+1));
  assert.equal(moduleTwo[0].id,'file:java-core-java-control-flow-introduction-to-control-flow');
  assert.equal(moduleTwo[0].title,'1. Introduction to Control Flow');
  assert.equal(moduleThree.length,27);
  assert.equal(moduleThree.filter(e=>e.contentStatus==='published').length,27);
  assert.deepEqual(moduleThree.map(e=>e.order),moduleThree.map((_,index)=>index+1));
  assert.equal(moduleThree[0].id,'file:java-core-java-basic-java-programming-questions-even-or-odd-number');
  assert.equal(moduleThree[0].title,'1. Even or Odd Number');
  assert.equal(moduleFour.length,22);
  assert.equal(moduleFour.filter(e=>e.contentStatus==='published').length,22);
  assert.deepEqual(moduleFour.map(e=>e.order),moduleFour.map((_,index)=>index+1));
  assert.equal(moduleFour[0].id,'file:java-core-java-pattern-programming-understanding-pattern-programming');
  assert.equal(moduleFour[0].title,'1. Understanding Pattern Programming');
  assert.equal(moduleFour[21].id,'file:java-core-java-pattern-programming-module-completion-checklist');
  assert.equal(moduleFour[21].title,'22. Module Completion Checklist');
  assert.equal(moduleFive.length,14);
  assert.equal(moduleFive.filter(e=>e.contentStatus==='published').length,14);
  assert.deepEqual(moduleFive.map(e=>e.order),moduleFive.map((_,index)=>index+1));
  assert.equal(moduleFive[0].id,'file:java-core-java-methods-1-method-declaration-and-calling');
  assert.equal(moduleFive[0].title,'5.1 Method Declaration and Calling');
  assert.equal(moduleFive[13].id,'file:java-core-java-methods-14-module-completion-checklist');
  assert.equal(moduleFive[13].title,'5.14 Module Completion Checklist');
  assert.equal(moduleSix.length,26);
  assert.equal(moduleSix.filter(e=>e.contentStatus==='published').length,26);
  assert.deepEqual(moduleSix.map(e=>e.order),moduleSix.map((_,index)=>index+1));
  assert.equal(moduleSix[0].id,'file:java-core-java-object-oriented-programming-introduction-to-object-oriented-programming');
  assert.equal(moduleSix[0].title,'1. Introduction to Object-Oriented Programming');
  assert.equal(moduleSix[25].id,'file:java-core-java-object-oriented-programming-placement-preparation-priority');
  assert.equal(moduleSix[25].title,'26. Placement Preparation Priority');
  assert.equal(metrics.totalModules,61);
  const suppliedLessons = 10 + 27 + 27 + 22 + 14 + 26;
  assert.equal(metrics.totalPlannedTopics,imported.counts.published+imported.counts.pending+imported.counts.draft+suppliedLessons);
  assert.equal(metrics.publishedTopics,imported.counts.published+1+27+27+22+14+26);
  assert.equal(new Set(all.map(e=>e.id)).size,all.length);
  for(const entity of all) assert.ok(!path.isAbsolute(entity.sourcePath) && !entity.sourcePath.includes('..'));
});

async function withArticles(run) {
  const root=await mkdtemp(path.join(os.tmpdir(),'lws-status-'));
  try {
    const dir=path.join(root,'courses','sample','module');await mkdir(dir,{recursive:true});
    const meta=(id,extra={})=>({schemaVersion:1,id,slug:id,title:id,order:1,published:true,...extra});
    await writeFile(path.join(dir,'..','skill.json'),JSON.stringify(meta('sample')));
    await writeFile(path.join(dir,'module.json'),JSON.stringify(meta('module',{type:'notes'})));
    const write=async(id,extra,body='')=>writeFile(path.join(dir,`${id}.md`),`---\n${JSON.stringify(meta(id,extra))}\n---\n${body}`);
    await run(new ContentRegistry(root),write);
  } finally {await rm(root,{recursive:true,force:true});}
}

test('pending and draft topics are owner-visible with protected bodies and published-only public reads',()=>withArticles(async(registry,write)=>{
  await write('pending',{contentStatus:'pending',published:false});
  await write('draft',{contentStatus:'draft',published:false},'Private draft fixture');
  await write('published',{contentStatus:'published'},'Published fixture');
  await registry.refresh(true);assert.deepEqual(registry.errors,[]);
  const owner=registry.list({owner:true,bodies:true});const publicData=registry.list({bodies:true});
  assert.equal(owner.filter(e=>e.kind==='article').length,3);
  assert.deepEqual(publicData.filter(e=>e.kind==='article').map(e=>e.id),['file:published']);
  assert.ok(!JSON.stringify(publicData).includes('Private draft'));
  assert.ok(!JSON.stringify(registry.list({owner:true})).includes('Private draft'));
  const tracker=buildContentTracker(owner);
  assert.equal(tracker.totalPlannedTopics,3);assert.equal(tracker.pendingTopics,1);
  assert.equal(tracker.draftTopics,1);assert.equal(tracker.publishedTopics,1);assert.equal(tracker.preparationPercentage,33.33);
  assert.ok(tracker.scopes.every(e=>e.preparationPercentage===33.33));
}));

test('status inconsistencies, pending bodies and empty published lessons are rejected',()=>withArticles(async(registry,write)=>{
  await write('mismatch',{contentStatus:'pending',published:true});
  await write('pending-body',{contentStatus:'pending',published:false},'Must be empty');
  await write('empty-published',{contentStatus:'published'},'');
  await registry.refresh(true);assert.equal(registry.errors.length,3);assert.equal(registry.list({owner:true}).filter(e=>e.kind==='article').length,0);
}));

test('publishing a supplied fixture preserves its ID and updates preparation counts',()=>withArticles(async(registry,write)=>{
  await write('first',{contentStatus:'pending',published:false});await registry.refresh(true);
  assert.equal(buildContentTracker(registry.list({owner:true})).pendingTopics,1);
  await write('first',{contentStatus:'published',published:true},'Isolated supplied learning fixture');await registry.refresh(true);
  const tracker=buildContentTracker(registry.list({owner:true}));
  assert.equal(tracker.publishedTopics,1);assert.equal(tracker.pendingTopics,0);assert.equal(tracker.preparationPercentage,100);
  assert.equal(registry.entities.get('file:first').id,'file:first');
}));

test('owner syllabus and draft preview require authentication',async()=>{
  const {createApp}=await import('../src/app.js');const {default:request}=await import('supertest');
  for(const url of ['/api/content/owner','/api/content/owner/file:java','/api/content/report']) assert.equal((await request(createApp()).get(url)).status,401);
});
test('public detail rejects pending and draft bodies and reading navigation skips them',()=>withArticles(async(registry,write)=>{
  const {contentRegistry}=await import('../src/content/contentRegistry.js');
  const {getContentById}=await import('../src/services/unifiedContentService.js');
  const previousRoot=contentRegistry.root;
  try {
    await write('first',{contentStatus:'published',order:1},'First supplied fixture');
    await write('pending',{contentStatus:'pending',published:false,order:2});
    await write('draft',{contentStatus:'draft',published:false,order:3},'Private draft fixture');
    await write('last',{contentStatus:'published',order:4},'Last supplied fixture');
    contentRegistry.root=registry.root;contentRegistry.entities.clear();contentRegistry.cache.clear();await contentRegistry.refresh(true);
    await assert.rejects(getContentById('file:pending'),error=>error.status===404);
    await assert.rejects(getContentById('file:draft'),error=>error.status===404);
    const pending=await getContentById('file:pending',{owner:true});
    assert.equal(pending.answerHtml,'');assert.equal(pending.nextId,null);assert.equal(pending.previousId,null);
    const first=await getContentById('file:first');assert.equal(first.nextId,'file:last');assert.equal(first.sourcePath,undefined);
    const preview=await getContentById('file:draft',{owner:true});assert.match(preview.answerHtml,/Private draft fixture/);assert.ok(preview.sourcePath);
  } finally {contentRegistry.root=previousRoot;contentRegistry.entities.clear();contentRegistry.cache.clear();contentRegistry.scannedAt=0;}
}));
