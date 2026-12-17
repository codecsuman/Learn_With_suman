import { writeFile } from 'node:fs/promises';
import { contentRegistry, sortContent } from '../src/content/contentRegistry.js';
import { buildContentTracker } from '../src/content/contentTracker.js';
await contentRegistry.refresh(true);
if (contentRegistry.errors.length) {
  process.stderr.write(JSON.stringify(contentRegistry.errors,null,2)+'\n');process.exitCode=1;
} else {
  const all=contentRegistry.list({owner:true});
  const children=id=>all.filter(e=>e.parentRef===id).sort(sortContent);
  const course=all.find(e=>e.id==='file:java');
  if(!course) throw new Error('Java course not found.');
  const records=[course];
  const walk=id=>{for(const child of children(id)){records.push(child);walk(child.id);}};walk(course.id);
  const report={...buildContentTracker(records),entities:records,courseUrl:'/courses/file%3Ajava',topicImportStatus:course.outlineStatus};
  if (process.argv.includes('--write-doc')) {
    const lines=['# Java course structure','','Generated from the actual registry using `npm.cmd run content:java-report -- --write-doc`. No learning answers are generated.','','**Sources:** `docs/sources/java-skeleton-request.txt` supplies the six parts and 61 module names. Supplied learning material is archived in `docs/sources/java-learning-material.txt`; its checksum, source-line mapping, statuses and generated paths are in `docs/sources/java-material-import.json`. The bulk import begins midway through Exception Handling. Java Fundamentals was supplied separately later with a 10-topic roadmap and a full Introduction to Java lesson (1 published, 9 pending). Core Java Module 2 Control Flow and Module 3 Basic Java Programming Questions were supplied next with 27 published lessons each, followed by Module 4 Pattern Programming with 22 published lessons, Module 5 Methods with 14 published lessons and Module 6 Object-Oriented Programming with 26 published lessons. Core Java Modules 7–12 were supplied next: Module 7 Strings adds 11 published lessons, and Modules 8–12 add 14, 27, 15, 17 and 21 published supplement lessons alongside their preserved bulk-import files. The duplicated Module 5 copy in that batch was ignored. The separately supplied sources are archived under \`docs/sources/core-java-module-7-strings.md\` through \`docs/sources/core-java-module-12-advanced-java-fundamentals.md\` plus the shared placement/projects appendices; the original bulk-import manifest remains unchanged.','','Course: Java + DSA + Placement Preparation (`file:java`).','','Frontend: `/courses/file%3Ajava`. Owner tracker: `/admin/content`.','',`Parts: ${report.totalParts}. Modules: ${report.totalModules}. Topics: ${report.totalPlannedTopics}. Markdown articles: ${records.filter(e=>e.kind==='article').length}. Pending articles: ${report.pendingTopics}. Published articles: ${report.publishedTopics}.`,'',`Source references: ${report.referenceArticles}. Preparation excludes reference excerpts and recommended practice targets. Pending entries have no separate supplied answer.`, 'The source includes static text copied from interactive widgets; hidden answers, diagrams and widget behavior cannot be recovered from that text.','','| Kind | Status/role | Title | Permanent ID | Relative content path |','| --- | --- | --- | --- | --- |'];
    for(const e of records) lines.push(`| ${e.kind} | ${e.contentStatus ?? 'published'} / ${e.role ?? 'container'} | ${e.title.replaceAll('|', '\\|')} | \`${e.id}\` | \`server/content/${e.sourcePath}\` |`);
    lines.push('','Topic URLs use `/courses/file%3Ajava/articles/<encoded permanent topic ID>`. Pending and draft articles require owner sign-in; published articles are publicly readable. Titles, explicit IDs, grouping and order come from the supplied text. Do not manufacture missing Core Java modules or hidden widget answers.','');
    await writeFile(new URL('../../docs/java-course-structure.md',import.meta.url),lines.join('\n'));
  } else process.stdout.write(JSON.stringify(report,null,2)+'\n');
}
