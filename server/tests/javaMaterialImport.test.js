import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ContentRegistry, parseMetadata } from '../src/content/contentRegistry.js';
import { buildContentTracker } from '../src/content/contentTracker.js';
const root=fileURLToPath(new URL('../../',import.meta.url));
const digest=value=>createHash('sha256').update(value).digest('hex');
const manifest=JSON.parse(await readFile(new URL('../../docs/sources/java-material-import.json',import.meta.url),'utf8'));

test('deduplicated source is retained byte-for-byte and every learning source line is mapped',async()=>{
 const bytes=await readFile(path.join(root,manifest.sourcePath));assert.equal(digest(bytes),manifest.sourceSha256);
 const lines=bytes.toString('utf8').split(/\r?\n/);const covered=new Set();
 for(const entry of manifest.records) if(entry.sourceStartLine){
  assert.equal(digest(lines.slice(entry.sourceStartLine-1,entry.sourceEndLine).join('\n')),entry.sourceTextSha256);
  for(let i=entry.sourceStartLine;i<=entry.sourceEndLine;i++)covered.add(i);
 }
 for(let i=1;i<=manifest.learningSourceEndLine;i++)if(lines[i-1].trim())assert.ok(covered.has(i),`Unmapped source line ${i}`);
 assert.deepEqual(manifest.unmappedLearningLines,[]);
});

test('all imported files retain explicit identity, source provenance, empty pending bodies and exact generated content',async()=>{
 const seen=new Set();
 for(const entry of manifest.records){
  assert.ok(!seen.has(entry.id));seen.add(entry.id);
  const resolved=path.resolve(root,entry.path);assert.ok(resolved.startsWith(path.join(root,'server','content','courses','java')+path.sep));
  const file=await readFile(resolved,'utf8');assert.equal(digest(file),entry.fileSha256);
  const match=/^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(file);assert.ok(match);
  const meta=parseMetadata(match[1]);assert.equal(`file:${meta.id}`,entry.id);assert.equal(meta.contentStatus,entry.contentStatus);
  assert.equal(digest(match[2]),entry.bodySha256);
  if(meta.contentStatus==='pending')assert.equal(match[2],'');
  else {assert.ok(match[2].trim());assert.ok(meta.sourceStartLine && meta.sourceEndLine);}
 }
});

test('all supplied outline occurrences retain their titles, grouping, order and problem numbers',async()=>{
 const registry=new ContentRegistry();await registry.refresh(true);assert.deepEqual(registry.errors,[]);
 const entities=registry.list({owner:true,bodies:true});const map=new Map(entities.map(e=>[e.id,e]));
 const source=(await readFile(path.join(root,manifest.sourcePath),'utf8')).split(/\r?\n/);
 for(const entry of manifest.records.filter(e=>e.outlineSourceLine)){
  assert.ok(source[entry.outlineSourceLine-1].includes(entry.title.replace(/ — LC \d+$/,'')) || source[entry.outlineSourceLine-1].includes(entry.title));
  assert.equal(map.get(entry.id).title,entry.title);
 }
 const twoSum=entities.filter(e=>e.leetcode===1 && e.role!=='reference');assert.ok(twoSum.length>=3);assert.equal(new Set(twoSum.map(e=>e.id)).size,twoSum.length);
 const dp=entities.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-dynamic-programming');
 assert.ok(dp.some(e=>e.topicGroup==='String DP'));assert.ok(dp.some(e=>e.topicGroup==='2D and Grid DP'));
 const array=entities.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-arrays');assert.ok(array.some(e=>e.difficulty==='hard'));assert.ok(array.some(e=>e.difficulty==='easy'));
 // Module 1 adds 10 explicit topics (1 published, 9 pending) on top of the bulk import.
 const moduleOne=entities.filter(e=>e.parentRef==='file:java-core-java-java-fundamentals');
 assert.equal(moduleOne.length,10);assert.equal(moduleOne.filter(e=>e.contentStatus==='published').length,1);assert.equal(moduleOne.filter(e=>e.contentStatus==='pending').length,9);
 const intro=moduleOne.find(e=>e.id==='file:java-core-java-java-fundamentals-introduction-to-java');
 assert.ok(intro);assert.match(intro.answerHtml,/<table>/);assert.match(intro.answerHtml,/<pre><code class="language-java">/);assert.match(intro.plainText,/WORA/);
 // Modules 2 and 3 add 27 published lessons each on top of the bulk import.
 const moduleTwo=entities.filter(e=>e.parentRef==='file:java-core-java-control-flow');
 assert.equal(moduleTwo.length,27);assert.equal(moduleTwo.filter(e=>e.contentStatus==='published').length,27);
 const controlFlow=moduleTwo.find(e=>e.id==='file:java-core-java-control-flow-if-statement');
 assert.ok(controlFlow);assert.match(controlFlow.answerHtml,/<table>/);assert.match(controlFlow.answerHtml,/<pre><code class="language-java">/);assert.match(controlFlow.answerHtml,/language-mermaid/);
 const moduleThree=entities.filter(e=>e.parentRef==='file:java-core-java-basic-java-programming-questions');
 assert.equal(moduleThree.length,27);assert.equal(moduleThree.filter(e=>e.contentStatus==='published').length,27);
 const programming=moduleThree.find(e=>e.id==='file:java-core-java-basic-java-programming-questions-prime-number');
 assert.ok(programming);assert.match(programming.answerHtml,/<pre><code class="language-java">/);assert.match(programming.plainText,/Square root/);
 // Module 4 adds 22 published lessons.
 const moduleFour=entities.filter(e=>e.parentRef==='file:java-core-java-pattern-programming');
 assert.equal(moduleFour.length,22);assert.equal(moduleFour.filter(e=>e.contentStatus==='published').length,22);
 const pyramid=moduleFour.find(e=>e.id==='file:java-core-java-pattern-programming-pyramid-pattern');
 assert.ok(pyramid);assert.match(pyramid.answerHtml,/<table>/);assert.match(pyramid.answerHtml,/<pre><code class="language-java">/);assert.match(pyramid.plainText,/2 \* i - 1/);
 // Module 5 adds 14 published lessons.
 const moduleFive=entities.filter(e=>e.parentRef==='file:java-core-java-methods');
 assert.equal(moduleFive.length,14);assert.equal(moduleFive.filter(e=>e.contentStatus==='published').length,14);
 const declaration=moduleFive.find(e=>e.id==='file:java-core-java-methods-1-method-declaration-and-calling');
 assert.ok(declaration);assert.match(declaration.answerHtml,/<table>/);assert.match(declaration.answerHtml,/<pre><code class="language-java">/);assert.match(declaration.answerHtml,/language-mermaid/);
 // Module 6 adds 26 published lessons.
 const moduleSix=entities.filter(e=>e.parentRef==='file:java-core-java-object-oriented-programming');
 assert.equal(moduleSix.length,26);assert.equal(moduleSix.filter(e=>e.contentStatus==='published').length,26);
 const classesAndObjects=moduleSix.find(e=>e.id==='file:java-core-java-object-oriented-programming-classes-and-objects');
 assert.ok(classesAndObjects);assert.match(classesAndObjects.answerHtml,/<table>/);assert.match(classesAndObjects.answerHtml,/<pre><code class="language-java">/);assert.match(classesAndObjects.answerHtml,/language-mermaid/);assert.match(classesAndObjects.plainText,/displayDetails/);
 // Module 7 adds 11 published lessons.
 const moduleSeven=entities.filter(e=>e.parentRef==='file:java-core-java-strings');
 assert.equal(moduleSeven.length,11);assert.equal(moduleSeven.filter(e=>e.contentStatus==='published').length,11);
 const stringClass=moduleSeven.find(e=>e.id==='file:java-core-java-strings-1-string-class');
 assert.ok(stringClass);assert.match(stringClass.answerHtml,/<pre><code class="language-java">/);assert.match(stringClass.plainText,/String Constant Pool/);
 const stringMethods=moduleSeven.find(e=>e.id==='file:java-core-java-strings-4-string-methods');
 assert.ok(stringMethods);assert.match(stringMethods.answerHtml,/<table>/);assert.match(stringMethods.plainText,/toCharArray/);
 // Modules 8–12 add 14, 27, 15, 17 and 21 published supplement lessons alongside the preserved bulk-import files.
 const moduleEight=entities.filter(e=>e.parentRef==='file:java-core-java-exception-handling');
 assert.equal(moduleEight.length,119+14);assert.equal(moduleEight.filter(e=>e.contentStatus==='published').length,78+14);
 const exceptionIntro=moduleEight.find(e=>e.id==='file:java-core-java-exception-handling-1-introduction-to-exception-handling');
 assert.ok(exceptionIntro);assert.match(exceptionIntro.answerHtml,/<pre><code class="language-java">/);assert.match(exceptionIntro.plainText,/ArithmeticException/);
 const moduleNine=entities.filter(e=>e.parentRef==='file:java-core-java-collections-framework');
 assert.equal(moduleNine.length,25+27);assert.equal(moduleNine.filter(e=>e.contentStatus==='published').length,25+27);
 const generics=moduleNine.find(e=>e.id==='file:java-core-java-collections-framework-20-generics');
 assert.ok(generics);assert.match(generics.answerHtml,/<pre><code class="language-java">/);assert.match(generics.plainText,/ClassCastException/);
 const moduleTen=entities.filter(e=>e.parentRef==='file:java-core-java-modern-java-features');
 assert.equal(moduleTen.length,16+15);assert.equal(moduleTen.filter(e=>e.contentStatus==='published').length,16+15);
 const lambdas=moduleTen.find(e=>e.id==='file:java-core-java-modern-java-features-1-lambda-expressions');
 assert.ok(lambdas);assert.match(lambdas.answerHtml,/<table>/);assert.match(lambdas.answerHtml,/<pre><code class="language-java">/);assert.match(lambdas.plainText,/functional interface/i);
 const moduleEleven=entities.filter(e=>e.parentRef==='file:java-core-java-multithreading-and-concurrency');
 assert.equal(moduleEleven.length,18+17);assert.equal(moduleEleven.filter(e=>e.contentStatus==='published').length,18+17);
 const threads=moduleEleven.find(e=>e.id==='file:java-core-java-multithreading-and-concurrency-1-introduction-to-multithreading');
 assert.ok(threads);assert.match(threads.answerHtml,/<table>/);assert.match(threads.plainText,/independent path of execution/);
 const moduleTwelve=entities.filter(e=>e.parentRef==='file:java-core-java-advanced-java-fundamentals');
 assert.equal(moduleTwelve.length,21+21);assert.equal(moduleTwelve.filter(e=>e.contentStatus==='published').length,21+21);
 const jvm=moduleTwelve.find(e=>e.id==='file:java-core-java-advanced-java-fundamentals-17-jvm-architecture');
 assert.ok(jvm);assert.match(jvm.answerHtml,/language-mermaid/);assert.match(jvm.plainText,/Class loader subsystem/);
 // DSA Part 2 Modules 1-4 append 9, 27, 18 and 17 published supplements after the preserved bulk-import files.
 const dsaModuleOne=entities.filter(e=>e.parentRef==='file:java-data-structures-and-algorithms-algorithm-fundamentals');
 assert.equal(dsaModuleOne.length,16+9);
 for(const [moduleRef,baseOrder,existingCount,newCount,firstId,firstTitle,lastId,lastTitle] of [
  ['file:java-data-structures-and-algorithms-algorithm-fundamentals',903,16,9,'file:java-data-structures-and-algorithms-algorithm-fundamentals-1-1-time-complexity','1.1 Time Complexity','file:java-data-structures-and-algorithms-algorithm-fundamentals-1-9-amortized-complexity','1.9 Amortized Complexity'],
  ['file:java-data-structures-and-algorithms-arrays',27,27,27,'file:java-data-structures-and-algorithms-arrays-2-1-introduction-to-arrays','2.1 Introduction to Arrays','file:java-data-structures-and-algorithms-arrays-26-reverse-pairs-lc-493','26. Reverse Pairs — LC 493'],
  ['file:java-data-structures-and-algorithms-strings',18,18,18,'file:java-data-structures-and-algorithms-strings-3-1-introduction-to-strings','3.1 Introduction to Strings','file:java-data-structures-and-algorithms-strings-17-z-algorithm','17. Z Algorithm'],
  ['file:java-data-structures-and-algorithms-sorting-algorithms',13,13,17,'file:java-data-structures-and-algorithms-sorting-algorithms-4-1-introduction-to-sorting','4.1 Introduction to Sorting','file:java-data-structures-and-algorithms-sorting-algorithms-final-module-completion-checklist','Final Module Completion Checklist'],
  ['file:java-data-structures-and-algorithms-binary-search',16,16,17,'file:java-data-structures-and-algorithms-binary-search-5-1-introduction-to-binary-search','5.1 Introduction to Binary Search','file:java-data-structures-and-algorithms-binary-search-5-16-median-of-two-sorted-arrays-lc-4','5.16 Median of Two Sorted Arrays — LC 4'],
  ['file:java-data-structures-and-algorithms-hashing',14,14,13,'file:java-data-structures-and-algorithms-hashing-6-1-introduction-to-hashing','6.1 Introduction to Hashing','file:java-data-structures-and-algorithms-hashing-6-13-subarray-xor-equal-to-k','6.13 Subarray XOR Equal to K'],
  ['file:java-data-structures-and-algorithms-two-pointers',13,13,13,'file:java-data-structures-and-algorithms-two-pointers-7-1-introduction-to-two-pointers','7.1 Introduction to Two Pointers','file:java-data-structures-and-algorithms-two-pointers-final-learning-checklist','Final learning checklist'],
 ]) {
  const moduleEntities=entities.filter(e=>e.parentRef===moduleRef).sort((a,b)=>a.order-b.order);
  const additions=moduleEntities.filter(e=>e.order>baseOrder);
  assert.equal(moduleEntities.length,existingCount+newCount);
  assert.equal(additions.length,newCount);
  assert.ok(additions.every(e=>e.contentStatus==='published' && e.role==='lesson'));
  assert.deepEqual(additions.map(e=>e.order),additions.map((_,index)=>baseOrder+index+1));
  assert.equal(additions[0].id,firstId);assert.equal(additions[0].title,firstTitle);
  assert.equal(additions[additions.length-1].id,lastId);assert.equal(additions[additions.length-1].title,lastTitle);
 }
 const dsaTime=entities.find(e=>e.id==='file:java-data-structures-and-algorithms-algorithm-fundamentals-1-1-time-complexity');
 assert.ok(dsaTime);assert.match(dsaTime.answerHtml,/<table>/);assert.match(dsaTime.answerHtml,/<pre><code class="language-java">/);assert.match(dsaTime.plainText,/auxiliary space/i);
 const dsaReversePairs=entities.find(e=>e.id==='file:java-data-structures-and-algorithms-arrays-26-reverse-pairs-lc-493');
 assert.ok(dsaReversePairs);assert.match(dsaReversePairs.answerHtml,/<pre><code class="language-java">/);assert.match(dsaReversePairs.plainText,/2L/);
 const dsaZ=entities.find(e=>e.id==='file:java-data-structures-and-algorithms-strings-17-z-algorithm');
 assert.ok(dsaZ);assert.match(dsaZ.plainText,/String searching algorithm comparison/);
 const dsaMerge=entities.find(e=>e.id==='file:java-data-structures-and-algorithms-sorting-algorithms-4-5-merge-sort');
 assert.ok(dsaMerge);assert.match(dsaMerge.answerHtml,/<table>/);assert.match(dsaMerge.plainText,/Divide and conquer/);
 const dsaBinaryAnswer=entities.find(e=>e.id==='file:java-data-structures-and-algorithms-binary-search-binary-search-on-answer');
 assert.ok(dsaBinaryAnswer);assert.match(dsaBinaryAnswer.answerHtml,/<pre><code class="language-java">/);assert.match(dsaBinaryAnswer.plainText,/Minimum valid answer template/i);
 const dsaLongest=entities.find(e=>e.id==='file:java-data-structures-and-algorithms-hashing-6-10-longest-consecutive-sequence-lc-128');
 assert.ok(dsaLongest);assert.match(dsaLongest.answerHtml,/<pre><code class="language-java">/);assert.match(dsaLongest.plainText,/Integer\.MIN_VALUE/);
 const dsaRevision=entities.find(e=>e.id==='file:java-data-structures-and-algorithms-two-pointers-modules-5-7-placement-revision-sheet');
 assert.ok(dsaRevision);assert.match(dsaRevision.answerHtml,/<table>/);assert.match(dsaRevision.plainText,/Trapping Rain Water/);
 const dsaChecklist=entities.find(e=>e.id==='file:java-data-structures-and-algorithms-two-pointers-final-learning-checklist');
 assert.ok(dsaChecklist);assert.match(dsaChecklist.plainText,/Syllabus topics/);
 const addedModules7to12=11+14+27+15+17+21;
 const addedDsaPart2Modules=9+27+18+17+17+13+13;
 const metrics=buildContentTracker(entities);assert.equal(metrics.totalPlannedTopics,732+10+27+27+22+14+26+addedModules7to12+addedDsaPart2Modules);assert.equal(metrics.publishedTopics,570+1+27+27+22+14+26+addedModules7to12+addedDsaPart2Modules);assert.equal(metrics.pendingTopics,162+9);assert.equal(metrics.referenceArticles,112);
 assert.equal(entities.filter(e=>e.kind==='article').length,844+10+27+27+22+14+26+addedModules7to12+addedDsaPart2Modules);
 const partial=entities.filter(e=>e.sourceIncomplete);assert.equal(partial.length,1);assert.equal(partial[0].published,false);
 assert.equal(manifest.missingModules.length,7);
 const practice=entities.filter(e=>e.parentRef==='file:java-core-java-exception-handling' && e.contentStatus==='pending');
 assert.ok(practice.some(e=>e.difficulty==='beginner'));assert.ok(practice.some(e=>e.difficulty==='intermediate'));assert.ok(practice.some(e=>e.difficulty==='advanced'));
});

test('supplied Java examples and comparisons survive sanitized rendering',async()=>{
 const registry=new ContentRegistry();await registry.refresh(true);const data=registry.list({bodies:true});
 const list=data.find(e=>e.parentRef==='file:java-core-java-collections-framework' && e.title==='ArrayList');assert.ok(list);
 assert.match(list.answerHtml,/<pre><code class="language-java">/);assert.match(list.plainText,/ArrayList/);
 assert.ok(data.some(e=>e.answerHtml?.includes('<table>')));
 assert.ok(data.find(e=>e.leetcode===146)?.plainText.includes('LRU'));
});
