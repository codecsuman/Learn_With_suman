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
 const metrics=buildContentTracker(entities);assert.equal(metrics.totalPlannedTopics,732+10+27+27+22+14+26);assert.equal(metrics.publishedTopics,570+1+27+27+22+14+26);assert.equal(metrics.pendingTopics,162+9);assert.equal(metrics.referenceArticles,112);
 assert.equal(entities.filter(e=>e.kind==='article').length,844+10+27+27+22+14+26);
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
