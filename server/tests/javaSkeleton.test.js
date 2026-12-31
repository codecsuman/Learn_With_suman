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
  const javaEntities=all.filter(e=>e.sourcePath.startsWith('courses/java/'));
  const metrics=buildContentTracker(javaEntities);
  const imported = JSON.parse(await readFile(new URL('../../docs/sources/java-material-import.json',import.meta.url),'utf8'));
  // Module 1 was supplied separately after the bulk import: 10 topics plus a module-wide
  // practice article, all published.
  const moduleOne = all.filter(e=>e.parentRef==='file:java-core-java-java-fundamentals');
  assert.equal(moduleOne.length,11);
  assert.equal(moduleOne.filter(e=>e.contentStatus==='published').length,11);
  assert.equal(moduleOne.filter(e=>e.contentStatus==='pending').length,0);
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
  // Modules 7–12 were supplied next: 11 new Module 7 lessons plus 14, 27, 15, 17 and 21
  // published supplement lessons appended after the preserved bulk-import files in Modules 8–12.
  const moduleSeven = all.filter(e=>e.parentRef==='file:java-core-java-strings').sort(sortContent);
  assert.equal(moduleSeven.length,11);
  assert.equal(moduleSeven.filter(e=>e.contentStatus==='published').length,11);
  assert.deepEqual(moduleSeven.map(e=>e.order),moduleSeven.map((_,index)=>index+1));
  assert.equal(moduleSeven[0].id,'file:java-core-java-strings-1-string-class');
  assert.equal(moduleSeven[0].title,'7.1 String Class');
  assert.equal(moduleSeven[10].id,'file:java-core-java-strings-most-important-placement-interview-questions-module-7-strings');
  assert.equal(moduleSeven[10].title,'Most Important Placement Interview Questions — Module 7 — Strings');
  const moduleEight = all.filter(e=>e.parentRef==='file:java-core-java-exception-handling').sort(sortContent);
  const moduleNine = all.filter(e=>e.parentRef==='file:java-core-java-collections-framework').sort(sortContent);
  const moduleTen = all.filter(e=>e.parentRef==='file:java-core-java-modern-java-features').sort(sortContent);
  const moduleEleven = all.filter(e=>e.parentRef==='file:java-core-java-multithreading-and-concurrency').sort(sortContent);
  const moduleTwelve = all.filter(e=>e.parentRef==='file:java-core-java-advanced-java-fundamentals').sort(sortContent);
  for(const [module,base,newCount,total] of [
    [moduleEight,119,14,133],
    [moduleNine,25,27,52],
    [moduleTen,16,15,31],
    [moduleEleven,18,17,35],
    [moduleTwelve,21,21,42],
  ]) {
    const additions=module.filter(e=>e.order>base);
    assert.equal(module.length,total);
    assert.equal(additions.length,newCount);
    assert.ok(additions.every(e=>e.contentStatus==='published' && e.role==='lesson'));
    assert.deepEqual(additions.map(e=>e.order),additions.map((_,index)=>base+index+1));
  }
  assert.equal(moduleEight[119].id,'file:java-core-java-exception-handling-1-introduction-to-exception-handling');
  assert.equal(moduleEight[119].title,'8.1 Introduction to Exception Handling');
  assert.equal(moduleNine[25].id,'file:java-core-java-collections-framework-1-introduction-to-collections-framework');
  assert.equal(moduleNine[25].title,'9.1 Introduction to Collections Framework');
  assert.equal(moduleNine[51].id,'file:java-core-java-collections-framework-practical-mini-projects');
  assert.equal(moduleNine[51].title,'Practical Mini Projects');
  assert.equal(moduleTen[16].id,'file:java-core-java-modern-java-features-1-lambda-expressions');
  assert.equal(moduleTen[16].title,'10.1 Lambda Expressions');
  assert.equal(moduleEleven[18].id,'file:java-core-java-multithreading-and-concurrency-1-introduction-to-multithreading');
  assert.equal(moduleEleven[18].title,'11.1 Introduction to Multithreading');
  assert.equal(moduleTwelve[21].id,'file:java-core-java-advanced-java-fundamentals-1-wrapper-classes');
  assert.equal(moduleTwelve[21].title,'12.1 Wrapper Classes');
  assert.equal(moduleTwelve[41].id,'file:java-core-java-advanced-java-fundamentals-part-1-core-java-syllabus-completion');
  assert.equal(moduleTwelve[41].title,'Part 1 — Core Java Syllabus Completion');
  // DSA Part 2 Modules 1-4 were supplied next: 9, 27, 18 and 17 published supplements
  // appended after the preserved bulk-import files in Modules 1-4.
  const dsaModuleOne = all.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-algorithm-fundamentals').sort(sortContent);
  const dsaModuleTwo = all.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-arrays').sort(sortContent);
  const dsaModuleThree = all.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-strings').sort(sortContent);
  const dsaModuleFour = all.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-sorting-algorithms').sort(sortContent);
  for(const [module,base,newCount,total] of [
    [dsaModuleOne,903,9,25],
    [dsaModuleTwo,27,27,54],
    [dsaModuleThree,18,18,36],
    [dsaModuleFour,13,17,30],
  ]) {
    const additions=module.filter(e=>e.order>base);
    assert.equal(module.length,total);
    assert.equal(additions.length,newCount);
    assert.ok(additions.every(e=>e.contentStatus==='published' && e.role==='lesson'));
    assert.deepEqual(additions.map(e=>e.order),additions.map((_,index)=>base+index+1));
  }
  assert.equal(dsaModuleOne[16].id,'file:java-data-structures-and-algorithms-algorithm-fundamentals-1-1-time-complexity');
  assert.equal(dsaModuleOne[16].title,'1.1 Time Complexity');
  assert.equal(dsaModuleTwo[27].id,'file:java-data-structures-and-algorithms-arrays-2-1-introduction-to-arrays');
  assert.equal(dsaModuleTwo[27].title,'2.1 Introduction to Arrays');
  assert.equal(dsaModuleTwo[53].id,'file:java-data-structures-and-algorithms-arrays-26-reverse-pairs-lc-493');
  assert.equal(dsaModuleThree[18].id,'file:java-data-structures-and-algorithms-strings-3-1-introduction-to-strings');
  assert.equal(dsaModuleThree[35].id,'file:java-data-structures-and-algorithms-strings-17-z-algorithm');
  assert.equal(dsaModuleFour[13].id,'file:java-data-structures-and-algorithms-sorting-algorithms-4-1-introduction-to-sorting');
  assert.equal(dsaModuleFour[29].id,'file:java-data-structures-and-algorithms-sorting-algorithms-final-module-completion-checklist');
  // DSA Part 2 Modules 5-7 were supplied next: 17, 13 and 13 published supplements
  // appended after the preserved bulk-import files in Modules 5-7.
  const dsaModuleFive = all.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-binary-search').sort(sortContent);
  const dsaModuleSix = all.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-hashing').sort(sortContent);
  const dsaModuleSeven = all.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-two-pointers').sort(sortContent);
  for(const [module,base,newCount,total] of [
    [dsaModuleFive,16,17,33],
    [dsaModuleSix,14,13,27],
    [dsaModuleSeven,13,13,26],
  ]) {
    const additions=module.filter(e=>e.order>base);
    assert.equal(module.length,total);
    assert.equal(additions.length,newCount);
    assert.ok(additions.every(e=>e.contentStatus==='published' && e.role==='lesson'));
    assert.deepEqual(additions.map(e=>e.order),additions.map((_,index)=>base+index+1));
  }
  assert.equal(dsaModuleFive[16].id,'file:java-data-structures-and-algorithms-binary-search-5-1-introduction-to-binary-search');
  assert.equal(dsaModuleFive[16].title,'5.1 Introduction to Binary Search');
  assert.equal(dsaModuleFive[26].id,'file:java-data-structures-and-algorithms-binary-search-binary-search-on-answer');
  assert.equal(dsaModuleFive[32].id,'file:java-data-structures-and-algorithms-binary-search-5-16-median-of-two-sorted-arrays-lc-4');
  assert.equal(dsaModuleSix[14].id,'file:java-data-structures-and-algorithms-hashing-6-1-introduction-to-hashing');
  assert.equal(dsaModuleSix[14].title,'6.1 Introduction to Hashing');
  assert.equal(dsaModuleSix[26].id,'file:java-data-structures-and-algorithms-hashing-6-13-subarray-xor-equal-to-k');
  assert.equal(dsaModuleSeven[13].id,'file:java-data-structures-and-algorithms-two-pointers-7-1-introduction-to-two-pointers');
  assert.equal(dsaModuleSeven[13].title,'7.1 Introduction to Two Pointers');
  assert.equal(dsaModuleSeven[23].id,'file:java-data-structures-and-algorithms-two-pointers-modules-5-7-placement-revision-sheet');
  assert.equal(dsaModuleSeven[24].id,'file:java-data-structures-and-algorithms-two-pointers-important-interview-questions');
  assert.equal(dsaModuleSeven[25].id,'file:java-data-structures-and-algorithms-two-pointers-final-learning-checklist');
  // DSA Part 2 Modules 8-23 were supplied next: 7, 10, 10, 10, 9, 6, 6, 5, 6, 12, 12, 6,
  // 6, 5, 3 and 13 published supplements appended after the preserved bulk-import files.
  const dsaModuleEight = all.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-sliding-window').sort(sortContent);
  const dsaModuleNine = all.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-prefix-sum').sort(sortContent);
  const dsaModuleTen = all.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-linked-lists').sort(sortContent);
  const dsaModuleEleven = all.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-stack-and-queue').sort(sortContent);
  const dsaModuleTwelve = all.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-recursion-and-backtracking').sort(sortContent);
  const dsaModuleThirteen = all.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-binary-trees').sort(sortContent);
  const dsaModuleFourteen = all.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-binary-search-trees').sort(sortContent);
  const dsaModuleFifteen = all.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-heap-and-priority-queue').sort(sortContent);
  const dsaModuleSixteen = all.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-greedy-algorithms').sort(sortContent);
  const dsaModuleSeventeen = all.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-graphs').sort(sortContent);
  const dsaModuleEighteen = all.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-dynamic-programming').sort(sortContent);
  const dsaModuleNineteen = all.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-bit-manipulation').sort(sortContent);
  const dsaModuleTwenty = all.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-mathematics-and-number-theory').sort(sortContent);
  const dsaModuleTwentyOne = all.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-matrix').sort(sortContent);
  const dsaModuleTwentyTwo = all.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-trie').sort(sortContent);
  const dsaModuleTwentyThree = all.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-advanced-data-structures').sort(sortContent);
  for(const [module,base,newCount,total] of [
    [dsaModuleEight,14,7,21],
    [dsaModuleNine,11,10,21],
    [dsaModuleTen,23,10,33],
    [dsaModuleEleven,23,10,33],
    [dsaModuleTwelve,20,9,29],
    [dsaModuleThirteen,21,6,27],
    [dsaModuleFourteen,12,6,18],
    [dsaModuleFifteen,13,5,18],
    [dsaModuleSixteen,15,6,21],
    [dsaModuleSeventeen,28,12,40],
    [dsaModuleEighteen,40,12,52],
    [dsaModuleNineteen,14,6,20],
    [dsaModuleTwenty,11,6,17],
    [dsaModuleTwentyOne,11,5,16],
    [dsaModuleTwentyTwo,9,3,12],
    [dsaModuleTwentyThree,12,13,25],
  ]) {
    const additions=module.filter(e=>e.order>base);
    assert.equal(module.length,total);
    assert.equal(additions.length,newCount);
    assert.ok(additions.every(e=>e.contentStatus==='published' && e.role==='lesson'));
    assert.deepEqual(additions.map(e=>e.order),additions.map((_,index)=>base+index+1));
  }
  assert.equal(dsaModuleEight[14].id,'file:java-data-structures-and-algorithms-sliding-window-8-1-introduction-to-sliding-window');
  assert.equal(dsaModuleEight[14].title,'8.1 Introduction to Sliding Window');
  assert.equal(dsaModuleEight[20].id,'file:java-data-structures-and-algorithms-sliding-window-8-7-remaining-sliding-window-problems');
  assert.equal(dsaModuleNine[11].id,'file:java-data-structures-and-algorithms-prefix-sum-9-1-introduction');
  assert.equal(dsaModuleNine[20].id,'file:java-data-structures-and-algorithms-prefix-sum-9-10-2d-prefix-sum');
  assert.equal(dsaModuleTen[23].id,'file:java-data-structures-and-algorithms-linked-lists-10-1-introduction');
  assert.equal(dsaModuleTen[32].id,'file:java-data-structures-and-algorithms-linked-lists-10-10-remaining-linked-list-problems');
  assert.equal(dsaModuleEleven[23].id,'file:java-data-structures-and-algorithms-stack-and-queue-11-1-stack');
  assert.equal(dsaModuleEleven[32].id,'file:java-data-structures-and-algorithms-stack-and-queue-11-10-stack-and-queue-practice-problems');
  assert.equal(dsaModuleTwelve[20].id,'file:java-data-structures-and-algorithms-recursion-and-backtracking-12-1-recursion');
  assert.equal(dsaModuleTwelve[28].id,'file:java-data-structures-and-algorithms-recursion-and-backtracking-12-9-recursion-and-backtracking-problems');
  assert.equal(dsaModuleThirteen[21].id,'file:java-data-structures-and-algorithms-binary-trees-13-1-introduction');
  assert.equal(dsaModuleThirteen[26].id,'file:java-data-structures-and-algorithms-binary-trees-13-6-binary-tree-practice-problems');
  assert.equal(dsaModuleFourteen[12].id,'file:java-data-structures-and-algorithms-binary-search-trees-14-1-introduction');
  assert.equal(dsaModuleFourteen[17].id,'file:java-data-structures-and-algorithms-binary-search-trees-14-6-bst-practice-problems');
  assert.equal(dsaModuleFifteen[13].id,'file:java-data-structures-and-algorithms-heap-and-priority-queue-15-1-heap');
  assert.equal(dsaModuleFifteen[17].id,'file:java-data-structures-and-algorithms-heap-and-priority-queue-15-5-heap-practice-problems');
  assert.equal(dsaModuleSixteen[15].id,'file:java-data-structures-and-algorithms-greedy-algorithms-16-1-introduction');
  assert.equal(dsaModuleSixteen[20].id,'file:java-data-structures-and-algorithms-greedy-algorithms-16-6-greedy-practice-problems');
  assert.equal(dsaModuleSeventeen[28].id,'file:java-data-structures-and-algorithms-graphs-17-1-introduction');
  assert.equal(dsaModuleSeventeen[39].id,'file:java-data-structures-and-algorithms-graphs-17-12-graph-practice-problems');
  assert.equal(dsaModuleEighteen[40].id,'file:java-data-structures-and-algorithms-dynamic-programming-18-1-introduction');
  assert.equal(dsaModuleEighteen[51].id,'file:java-data-structures-and-algorithms-dynamic-programming-18-12-longest-increasing-subsequence-lc-300');
  assert.equal(dsaModuleNineteen[14].id,'file:java-data-structures-and-algorithms-bit-manipulation-19-1-bitwise-operators');
  assert.equal(dsaModuleNineteen[19].id,'file:java-data-structures-and-algorithms-bit-manipulation-19-6-generate-subsets-using-bitmasking');
  assert.equal(dsaModuleTwenty[11].id,'file:java-data-structures-and-algorithms-mathematics-and-number-theory-20-1-euclidean-algorithm');
  assert.equal(dsaModuleTwenty[16].id,'file:java-data-structures-and-algorithms-mathematics-and-number-theory-20-6-permutations-and-combinations');
  assert.equal(dsaModuleTwentyOne[11].id,'file:java-data-structures-and-algorithms-matrix-21-1-matrix-traversal');
  assert.equal(dsaModuleTwentyOne[15].id,'file:java-data-structures-and-algorithms-matrix-21-5-matrix-practice-problems');
  assert.equal(dsaModuleTwentyTwo[9].id,'file:java-data-structures-and-algorithms-trie-22-1-introduction');
  assert.equal(dsaModuleTwentyTwo[11].id,'file:java-data-structures-and-algorithms-trie-22-3-trie-practice-problems');
  assert.equal(dsaModuleTwentyThree[12].id,'file:java-data-structures-and-algorithms-advanced-data-structures-23-1-segment-tree');
  assert.equal(dsaModuleTwentyThree[21].id,'file:java-data-structures-and-algorithms-advanced-data-structures-23-10-rolling-hash');
  assert.equal(dsaModuleTwentyThree[22].id,'file:java-data-structures-and-algorithms-advanced-data-structures-dsa-placement-preparation-priority-order');
  assert.equal(dsaModuleTwentyThree[23].id,'file:java-data-structures-and-algorithms-advanced-data-structures-important-dsa-pattern-recognition-cheat-sheet');
  assert.equal(dsaModuleTwentyThree[24].id,'file:java-data-structures-and-algorithms-advanced-data-structures-standard-format-for-every-dsa-coding-lesson');
  assert.equal(metrics.totalModules,61);
  const addedModules7to12 = 11 + 14 + 27 + 15 + 17 + 21;
  const addedDsaPart2Modules = 9 + 27 + 18 + 17 + 17 + 13 + 13 + 126;
  const suppliedLessons = 11 + 27 + 27 + 22 + 14 + 26 + addedModules7to12 + addedDsaPart2Modules;
  assert.equal(metrics.totalPlannedTopics,imported.counts.published+imported.counts.pending+imported.counts.draft+suppliedLessons);
  assert.equal(metrics.publishedTopics,imported.counts.published+imported.counts.pending+11+27+27+22+14+26+addedModules7to12+addedDsaPart2Modules);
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
