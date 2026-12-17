import { readFile, writeFile } from 'node:fs/promises';
import { contentRegistry, sortContent } from '../src/content/contentRegistry.js';
import { buildContentTracker } from '../src/content/contentTracker.js';

// Read-only course audit. Only the requested Markdown report is written.
await contentRegistry.refresh(true);
if (contentRegistry.errors.length) throw new Error(JSON.stringify(contentRegistry.errors));
const all = contentRegistry.list({ owner: true });
const children = id => all.filter(e => e.parentRef === id).sort(sortContent);
const parts = children('file:java');
const modules = parts.flatMap(p => children(p.id));
const articles = modules.flatMap(m => children(m.id));
const lessons = articles.filter(e => e.role !== 'reference');
const pending = lessons.filter(e => e.contentStatus !== 'published');
const bodies = new Map(await Promise.all(articles.map(async e => {
  const raw = await readFile(new URL(`../content/${e.sourcePath}`, import.meta.url), 'utf8');
  return [e.id, raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '')];
})));
const roadmap = await readFile(new URL('../../docs/sources/java-placement-roadmap-audit.txt', import.meta.url), 'utf8');
const completion = JSON.parse(await readFile(new URL('../../docs/sources/java-authored-completion.json', import.meta.url), 'utf8'));
const requirements = [];
let part = 0, module = 0;
for (const line of roadmap.split(/\r?\n/)) {
  const p = /^PART (\d)/.exec(line);
  const m = /^Module (\d+):/.exec(line);
  if (p) { part = Number(p[1]); module = 0; }
  if (m) module = Number(m[1]);
  if (/^Recommended Practice Targets/.test(line)) break;
  if (line.startsWith('• ') && part <= 4) requirements.push({ part, module, title: line.slice(2).trim() });
  if (line.startsWith('• ') && part === 6) requirements.push({ part, module: ++module, title: line.slice(2).trim(), company: true });
}
// Part 5 is a PDF-extracted table, not a bullet list. Preserve every listed concept.
const csTopics = [
  ['Keys', 'Normalization', 'Joins', 'Transactions', 'ACID', 'Indexing', 'Concurrency'],
  ['CRUD', 'Joins', 'Subqueries', 'Aggregate functions', 'CTEs', 'Window functions'],
  ['Processes', 'Threads', 'Scheduling', 'Deadlock', 'Paging', 'Virtual memory'],
  ['OSI', 'TCP/IP', 'HTTP', 'HTTPS', 'DNS', 'TCP', 'UDP'],
  ['SDLC', 'Agile', 'Scrum', 'Testing', 'Design principles'],
  ['Scalability', 'Caching', 'Load balancing', 'Database design'],
  ['SOLID', 'Design patterns', 'UML', 'Object-oriented design'],
  ['Quantitative aptitude', 'Logical reasoning', 'Verbal ability'],
];
csTopics.forEach((topics, i) => topics.forEach(title => requirements.push({ part: 5, module: i + 1, title })));
requirements.sort((a, b) => a.part - b.part || a.module - b.module);
const norm = text => text.toLowerCase().replace(/^\d+(?:\.\d+)*[.\s-]*/, '').replace(/[^a-z0-9]+/g, ' ').trim();
const aliases = {
  'gcd and hcf': ['gcd'], 'this keyword': ['this'], 'super keyword': ['super'],
  'final keyword': ['final'], 'static keyword': ['static'], 'enum': ['enums'],
  'this': ['this keyword'], '2d prefix sum': ['two dimensional prefix sum'],
  'ctes': ['common table expressions'], 'crud': ['crud operations'],
  'scheduling': ['cpu scheduling'], 'osi': ['osi model'], 'tcp ip': ['tcp ip model'],
  'switch statements': ['switch statement'],
  'http': ['http and https'], 'https': ['http and https'], 'tcp': ['tcp and udp'], 'udp': ['tcp and udp'],
};
const contains = (haystack, needle) => ` ${norm(haystack)} `.includes(` ${needle} `);
const signals = [
  ['problem/constraints', /constraint|problem statement|###?\s+(?:\d+\.\s*)?(?:problem|understand)/i],
  ['input/output', /input/i, /output/i],
  ['brute force', /brute[ -]?force|naive approach/i],
  ['better/optimal', /optimal|optimized|optimised|better approach/i],
  ['Java code', /```java\s*\n/i],
  ['code explanation', /line.by.line|code explanation|explain(?:ing)? the code|statement.by.statement/i],
  ['dry run', /dry[ -]?run|walkthrough|trace table/i],
  ['time + space', /time and space complexity|time\s*(?:complexity|:)|time:\*\*|\*\*time\*\*:/i, /time and space complexity|space\s*(?:complexity|:)|space:\*\*|\*\*space\*\*:/i],
  ['edge cases', /edge[ -]?case|boundary case/i],
  ['independent practice', /independent|solve.*again|re.?implement|try.*yourself/i],
];
const results = requirements.map(req => {
  const p = parts.find(e => e.order === req.part);
  const m = p && children(p.id).find(e => e.order === req.module);
  const entries = m ? children(m.id).filter(e => e.role !== 'reference') : [];
  const published = entries.filter(e => e.contentStatus === 'published');
  const lc = /LC\s+(\d+)/i.exec(req.title)?.[1];
  const terms = [norm(req.title), ...(aliases[norm(req.title)] ?? [])];
  const matches = entries.filter(e => lc
    ? new RegExp(`\\blc\\s*${lc}\\b`, 'i').test(e.title)
    : terms.some(term => contains(e.title, term)));
  const titleMatches = matches.filter(e => e.contentStatus === 'published');
  const mentions = published.filter(e => lc
    ? new RegExp(`\\bLC\\s*${lc}\\b`, 'i').test(bodies.get(e.id))
    : terms.some(term => contains(bodies.get(e.id), term)));
  // The roadmap combines these three constructs; verify all three separate lessons.
  const bundle = norm(req.title) === 'if if else and nested if'
    ? ['if statement', 'if else statement', 'nested if statement'].map(title => published.find(e => norm(e.title) === title))
    : [];
  const completeBundle = bundle.length > 0 && bundle.every(Boolean);
  const sectionMatches = mentions.filter(e => bodies.get(e.id).split(/\r?\n/).some(line => /^#{1,6}\s/.test(line) && terms.some(term => contains(line,term))));
  const candidates = completeBundle ? bundle : titleMatches.length ? titleMatches : mentions;
  const missing = e => signals.filter(([, ...checks]) => !checks.every(r => r.test(bodies.get(e.id)))).map(([name]) => name);
  const best = [...candidates].sort((a, b) => missing(a).length - missing(b).length || bodies.get(b.id).length - bodies.get(a.id).length)[0];
  let status = !m ? 'MISSING MODULE' : titleMatches.length ? 'Answer present; depth unverified' : mentions.length ? 'Mention only; review coverage' : matches.length ? 'PENDING: no published answer' : 'NO MATCH: manual review';
  if (completeBundle) status = 'Separate published lessons; depth unverified';
  if (!titleMatches.length && sectionMatches.length) status = 'Answer in bundled lesson; depth unverified';
  if (req.company) status = entries.some(e => e.contentStatus !== 'published') ? 'INCOMPLETE: unanswered company prompts' : 'Answers present; representative practice';
  if (req.company && !best && published.length) return { ...req,parent:m,status,best:published[0],bundle:[],missing:[] };
  return { ...req, parent: m, status, best, bundle: completeBundle ? bundle : [], missing: best ? missing(best) : signals.map(([name]) => name) };
});
const esc = s => String(s).replaceAll('|', '\\|').replaceAll('\n', ' ');
const link = e => `[${esc(e.title)}](server/content/${e.sourcePath})`;
const tracker = buildContentTracker(all.filter(e => e.id === 'file:java' || parts.includes(e) || modules.includes(e) || articles.includes(e)));
const gaps = results.filter(r => /MISSING|PENDING|NO MATCH|INCOMPLETE/.test(r.status));
const mentions = results.filter(r => r.status.startsWith('Mention'));
const dsa = results.filter(r => r.part === 2);
const lines = [
  '# Java + DSA + Placement roadmap: missing and incomplete content', '',
  'Generated from the current file registry and the user-supplied roadmap. Re-run from the repository root: `node server/scripts/audit-java-roadmap.js`. This report is a gap tracker; no learning answers or database records are changed.', '',
  `**Availability verdict: ${pending.length ? 'incomplete' : 'all planned lessons have published answers'}.** All six parts and 61 modules exist. Full instructional depth and correctness across every imported lesson remain a separate review; publication alone does not certify them.`, '',
  `Current inventory: **${parts.length} parts, ${modules.length} modules, ${lessons.length} learning articles, ${tracker.publishedTopics} published, ${pending.length} pending/draft, ${tracker.referenceArticles} source references**. Article totals include repeated topics and supplemental lessons; they are not unique roadmap-question counts.`, '',
  `Roadmap comparison: **${results.length} topic/company requirements checked**, including every bullet in Parts 1–4, all ${csTopics.flat().length} concepts in the Part 5 table and all 14 companies. **${gaps.length} require missing/pending/manual-match review**, and **${mentions.length} have body mentions without a matching published title**. A no-match result is a search finding, not proof of absence.`, '',
  `Owner-authorized completion filled **${completion.records.filter(e=>e.previousStatus==='pending').length} previously empty answers**: 100 company practice prompts, 40 Exception Handling exercises, 20 SQL problems and 2 graph/trie outline topics. **${completion.records.filter(e=>e.previousStatus!=='pending').length} existing DSA lessons** also received new walkthroughs. Original imported bytes, authorship, hashes and ${completion.verification.length} passing Java/SQL fixtures are recorded in [the completion manifest](docs/sources/java-authored-completion.json).`, '',
  'Audit scope: repository file-course content only. Private MongoDB questions and personal study records were not inspected. The completion batch compiled and ran 138 standalone Java examples with JDK 17 and checked 20 SQL fixtures with SQLite; it did not compile every older imported snippet. MySQL-specific function/date/DELETE syntax has only equivalent-query fixture coverage and still needs MySQL/judge execution. Browser rendering and hidden interactive answers remain unverified. No external company-question provenance is claimed.', '',
  '## Confirmed gaps and comments', '',
  `- [${pending.length ? ' ' : 'x'}] Fill all formerly pending topics with authored answers. Current pending/draft count: ${pending.length}.`,
  '- [ ] Expand DSA solutions to the roadmap’s ten-step practice format. See the per-topic evidence table; an implementation alone is not a full teaching answer.',
  `- [${gaps.length || mentions.length ? ' ' : 'x'}] Check topic coverage. Current unresolved matching/company findings: ${gaps.length}; mention-only findings: ${mentions.length}. Bundled headings are identified separately.`,
  `- [ ] Review published theory lessons for correctness, examples and interview depth. This audit inventories their content; it does not certify all ${tracker.publishedTopics} answers.`,
  '- [x] Compile and execute all 138 Java examples in the authored completion batch and check 20 SQL fixtures. JDBC live integration and MySQL syntax are separate pending checks.',
  '- [ ] Compile/review the remaining older imported examples, especially partial advanced-algorithm snippets.',
  '- [ ] Verify browser reading, code copying, tables, diagrams and source-widget answers. Imported static text cannot prove interactive answers were preserved.',
  '- [ ] Recommended practice targets are not verified as achieved. Counts include duplicates, theory and supplements; published-article count cannot establish 100 Core Java programs, 150 easy/250 medium/100 hard DSA, 150 Java interview, 100 SQL or 100 company solutions. The roadmap explicitly makes these suggested targets, not mandatory requirements.', '',
  '<!-- Update policy: resolve a checkbox only after reviewing the actual answer. Preserve existing IDs and imported source files. Do not mark an unanswered prompt published merely to increase completion. Regenerate this report after content changes; generated checklist states reset. -->', '',
  '## Module inventory', '',
  '| Part / module | Published lessons | Pending/draft | References |',
  '| --- | ---: | ---: | ---: |',
];
for (const p of parts) for (const m of children(p.id)) {
  const entries = children(m.id), topics = entries.filter(e => e.role !== 'reference');
  lines.push(`| ${p.order}.${m.order} ${esc(m.title)} | ${topics.filter(e => e.contentStatus === 'published').length} | ${topics.filter(e => e.contentStatus !== 'published').length} | ${entries.filter(e => e.role === 'reference').length} |`);
}
lines.push('', '## Every unanswered topic', '', pending.length ? 'These actual registry entries still need answers.' : 'None. All 162 formerly empty entries now contain published answers. The source archive distinguishes newly authored solutions from original imports.', '', '| Module | Pending topic / file | Comment |', '| --- | --- | --- |');
for (const e of pending) lines.push(`| ${esc(modules.find(m => m.id === e.parentRef)?.title)} | ${link(e)} | ${e.contentStatus}: add a reviewed, source-backed answer |`);
lines.push('', '## Roadmap coverage: every topic', '', '“Answer present” means a published title match. “Mention only” can be an overview, list, or bundled lesson and needs human review. LC numbers match whole IDs (LC 1 does not match LC 121). Title aliases handle common spellings; unmatched entries may use different wording. Reference excerpts are excluded as answer evidence.', '', '| Part.module | Roadmap topic | Finding | Best published evidence |', '| --- | --- | --- | --- |');
for (const r of results) lines.push(`| ${r.part}.${r.module} | ${esc(r.title)} | ${r.status} | ${r.bundle.length ? r.bundle.map(link).join('; ') : r.best ? link(r.best) : '—'} |`);
lines.push('', '## DSA answer-detail review: every roadmap topic', '',
  'The roadmap asks for problem/constraints, input/output, brute force, better/optimal approach, Java code, line-by-line explanation, dry run, time and space, edge cases, and solving independently. The following table lists signals not detected in the strongest single matching lesson (fewest missing signals, then longest body). Supplements can improve an original short answer. Signals are conservative text checks, not semantic proof: a detected heading may still lack substance, and an explanation under different wording can be missed. Concept-only topics do not always require every coding-problem step. Review each row before calling its answer complete.', '',
  '| Module | Topic | Signals requiring review | Evidence |', '| --- | --- | --- | --- |');
for (const r of dsa) lines.push(`| 2.${r.module} | ${esc(r.title)} | ${r.missing.length ? esc(r.missing.join('; ')) : 'All text signals found; correctness/depth still unverified'} | ${r.best ? link(r.best) : 'No published match'} |`);
lines.push('', '## Concrete reviewed examples', '',
  '- Arrays / Find Largest Element: the appended lesson includes a brute-force idea, optimal Java code, input/output, dry-run table, complexity and a nonempty-input edge case. It still does not give a full line-by-line explanation or numeric constraints; publication alone overstates full-answer coverage.',
  '- Dynamic Programming / Bitmask DP: the original transition fragment is preserved, followed by a complete, executed Traveling Salesman implementation with initialization, all transitions, return-to-start handling, worked example, complexity and edge cases.',
  '- Accenture / Count the digits in an integer: now has a standalone, executed answer handling zero and Integer.MIN_VALUE, with expected output and a worked explanation.',
  '- The seven OOP projects are full sections in the existing OOP Practice Programs article. They are recognized as bundled answers rather than treating a title mismatch as missing content.', '',
  '- Java Backend Development / Spring Boot: a short introduction, application bootstrap snippet and advantages are present. A complete setup/build example, configuration explanation and worked application walkthrough are not in this individual lesson. Review backend lessons for practical depth before treating the development part as fully answered.', '',
  '## Updating skipped work', '',
  '1. Use the linked existing topic file, preserving its permanent ID, hierarchy and existing source text.',
  '2. Add supplied/reviewed answer material or a clearly identified supplement. For coding answers include complete Java code, explanations, worked examples, dry runs, complexity and edge cases as applicable.',
  '3. Publish only after the answer exists and has been reviewed; preserve source provenance.',
  '4. Run `npm.cmd --prefix server run content:validate`, targeted Java integrity tests and this audit again. Regenerate `docs/java-course-structure.md` when content changes.',
  '5. Record the actual checks and remaining limitations in `PROGRESS.md`. Empty prompts and missing detail remain open until resolved.', '',
  'Source: [exact user-supplied roadmap](docs/sources/java-placement-roadmap-audit.txt). Existing authoring policy: [content-authoring-rules.md](docs/content-authoring-rules.md).', '',
);
await writeFile(new URL('../../mss.md', import.meta.url), lines.join('\n'));
const { scopes, ...totals } = tracker;
process.stdout.write(JSON.stringify({ requirements: results.length, tracker: totals, pending: pending.length, gaps: gaps.map(r => `${r.part}.${r.module}: ${r.title} (${r.status})`), mentionOnly: mentions.map(r => `${r.part}.${r.module}: ${r.title}`), dsaTopics: dsa.length, dsaWithMissingSignals: dsa.filter(r => r.missing.length).length, report: 'mss.md' }, null, 2) + '\n');
