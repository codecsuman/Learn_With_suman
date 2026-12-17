/**
 * Idempotent local demo data for Phase 1.
 *
 * Rules:
 *  - Only inserts when the record is missing. Never overwrites an existing answer.
 *  - Never deletes anything.
 *  - Refuses to run when NODE_ENV=production.
 *
 * Usage: npm --prefix server run seed:sample
 */
import { env } from '../src/config/env.js';
import { connectToDatabase, disconnectFromDatabase } from '../src/config/db.js';
import { Skill } from '../src/models/Skill.js';
import { Module } from '../src/models/Module.js';
import { Question } from '../src/models/Question.js';
import { normalizeKey } from '../src/utils/normalize.js';
import { logger } from '../src/utils/logger.js';

const SAMPLE_ANSWER = `<h2>What is Java?</h2>
<p>Java is a programming language. A JVM runs compiled Java bytecode.</p>
<ul>
  <li>Write a source file.</li>
  <li>Compile it and run the class.</li>
</ul>
<table>
  <thead>
    <tr><th>Term</th><th>Meaning</th></tr>
  </thead>
  <tbody>
    <tr><td>JVM</td><td>Java Virtual Machine</td></tr>
  </tbody>
</table>
<pre><code class="language-java">if (a &lt; b) {
    System.out.println("Java &amp; DSA");
}</code></pre>`;

async function ensureSkill() {
  const normalizedName = normalizeKey('Java');
  const existing = await Skill.findOne({ normalizedName }).lean();
  if (existing) return { doc: existing, created: false };

  const doc = await Skill.create({
    name: 'Java',
    description: 'Core Java, JVM internals and interview answers.',
    order: 1,
  });
  return { doc: doc.toObject(), created: true };
}

async function ensureModule(skillId) {
  const normalizedTitle = normalizeKey('Java Fundamentals');
  const existing = await Module.findOne({ skillId, normalizedTitle }).lean();
  if (existing) return { doc: existing, created: false };

  const doc = await Module.create({
    skillId,
    title: 'Java Fundamentals',
    type: 'qa',
    order: 1,
  });
  return { doc: doc.toObject(), created: true };
}

async function ensureQuestion(moduleId) {
  const normalizedTitle = normalizeKey('What is Java?');
  const existing = await Question.findOne({ moduleId, normalizedTitle }).lean();
  if (existing) return { doc: existing, created: false };

  const doc = await Question.create({
    moduleId,
    title: 'What is Java?',
    answer: SAMPLE_ANSWER,
    tags: ['java', 'basics'],
    order: 1,
  });
  return { doc: doc.toObject(), created: true };
}

async function main() {
  if (env.nodeEnv === 'production') {
    logger.error('Refusing to seed sample data in production.');
    process.exit(1);
  }

  await connectToDatabase(env.mongoUri);
  logger.info('Connected. Inserting sample data only where it is missing.');

  const skill = await ensureSkill();
  const module = await ensureModule(skill.doc._id);
  const question = await ensureQuestion(module.doc._id);

  const report = {
    skill: { name: skill.doc.name, created: skill.created },
    module: { title: module.doc.title, created: module.created },
    question: { title: question.doc.title, created: question.created },
  };

  logger.info(`Sample data ready: ${JSON.stringify(report)}`);
  console.log('\nOpen http://127.0.0.1:5173 and follow: Home -> Java -> Java Fundamentals -> What is Java?');
  console.log(`Skill id:    ${skill.doc._id}`);
  console.log(`Module id:   ${module.doc._id}`);
  console.log(`Question id: ${question.doc._id}\n`);

  await disconnectFromDatabase();
}

main().catch(async (error) => {
  logger.error('Seed failed', error.message);
  await disconnectFromDatabase().catch(() => {});
  process.exit(1);
});
