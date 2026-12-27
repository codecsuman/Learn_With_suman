// Local, disposable browser-test environment. Never reads the real database URI.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

// Build explicitly for this server: a normal development build may target port 5000.
const build = spawnSync(process.execPath, [
  fileURLToPath(new URL('../../client/node_modules/vite/bin/vite.js', import.meta.url)), 'build',
], {
  cwd: fileURLToPath(new URL('../../client/', import.meta.url)),
  env: { ...process.env, NODE_ENV: 'production', VITE_API_URL: '/api' },
  stdio: 'inherit',
});
if (build.error || build.status !== 0) throw build.error ?? new Error(`Browser test build failed (${build.status})`);

process.env.NODE_ENV = 'test';
process.env.MONGODB_URI = 'mongodb://127.0.0.1:27017/lms_browser_test';
process.env.JWT_SECRET = 'browser-tests-only-session-secret-00000000001';
process.env.COOKIE_SECURE = 'false';
process.env.ALLOWED_ORIGINS = 'http://127.0.0.1:4175';

const { default: express } = await import('express');
const { default: mongoose } = await import('mongoose');
const { default: bcrypt } = await import('bcryptjs');
const { createApp } = await import('../src/app.js');
const { Owner } = await import('../src/models/Owner.js');
const { User } = await import('../src/models/User.js');
const { Skill } = await import('../src/models/Skill.js');
const { Module } = await import('../src/models/Module.js');
const { Question } = await import('../src/models/Question.js');
const { contentRegistry } = await import('../src/content/contentRegistry.js');

await mongoose.connect(process.env.MONGODB_URI);
if (mongoose.connection.name !== 'lms_browser_test' || mongoose.connection.host !== '127.0.0.1') throw new Error('Unsafe browser test database');
for (const collection of await mongoose.connection.db.collections()) await collection.deleteMany({});
const username = 'browser-owner';
const password = 'isolated-browser-test-password';
await Owner.create({ username, displayName: 'Browser Test Owner', passwordHash: await bcrypt.hash(password, 12) });
// A reusable color-settings account avoids exhausting the signup limiter in a full suite.
const colorLearner = 'browser-colors-learner';
await User.create({ username: colorLearner, displayName: 'Color Settings Student', passwordHash: await bcrypt.hash(password, 12) });
const skill = await Skill.create({ name: 'Browser Java', description: 'Isolated responsive regression fixtures', order: 0, published: true });
const modules = {};
const questions = {};
const code = 'class Example {\n    // ' + 'a long programming line '.repeat(20) + '\n    int value = 42;\n}\n';
for (const type of ['qa', 'notes', 'cheatsheet', 'roadmap', 'prompt']) {
  const module = await Module.create({ skillId: skill._id, title: `Browser ${type}`, type, order: Object.keys(modules).length, published: true });
  modules[type] = String(module._id);
  const question = await Question.create({ moduleId: module._id, title: `Browser ${type} example`, tags: ['java', 'browser'], answer: `<h2>Java example</h2><p>A lesson used only in browser tests.</p><pre><code class="language-java">${code}</code></pre><table><thead><tr>${Array.from({length:12},(_,i)=>`<th>Column ${i}</th>`).join('')}</tr></thead><tbody><tr>${Array.from({length:12},()=>'<td>Wide table content</td>').join('')}</tr></tbody></table><table><thead><tr><th>Topic</th><th>Importance</th></tr></thead><tbody><tr><td>Example topic</td><td>⭐⭐⭐⭐⭐</td></tr></tbody></table>`, order: 0, published: true });
  questions[type] = String(question._id);
}
await contentRegistry.refresh();
const contentItems = contentRegistry.list();
const contentById = new Map(contentItems.map(entity => [entity.id, entity]));
const article = contentItems.find(e => e.kind === 'article' && e.role !== 'reference');
let articleParent = contentById.get(article?.parentRef);
while (articleParent && articleParent.kind !== 'skill') articleParent = contentById.get(articleParent.parentRef);
// A published lesson that contains Markdown tables (including importance star ratings).
const tableArticle = contentItems.find(e => e.kind === 'article' && e.title === 'Introduction to Java') ?? article;
let tableArticleParent = contentById.get(tableArticle?.parentRef);
while (tableArticleParent && tableArticleParent.kind !== 'skill') tableArticleParent = contentById.get(tableArticleParent.parentRef);
const api = createApp();
const web = express();
web.get('/__test/fixtures', (_req, res) => res.json({ username, password, colorLearner, skill: String(skill._id), modules, questions, article: article.id, course: articleParent?.id, tableArticle: tableArticle.id, tableCourse: tableArticleParent?.id, code }));
web.use((req, res, next) => req.path.startsWith('/api') ? api(req, res, next) : next());
const dist = fileURLToPath(new URL('../../client/dist/', import.meta.url));
web.use(express.static(dist));
web.get('*', (_req, res) => res.sendFile(`${dist}/index.html`));
const server = web.listen(4175, '127.0.0.1');
const stop = () => server.close(async () => { await mongoose.disconnect(); process.exit(0); });
process.on('SIGTERM', stop);
process.on('SIGINT', stop);
