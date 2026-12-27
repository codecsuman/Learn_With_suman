import './helpers/testEnv.js';
import test, { before, after, beforeEach, describe } from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { connectTestDatabase, clearTestDatabase, disconnectTestDatabase } from './helpers/testDb.js';
import { Skill } from '../src/models/Skill.js';
import { Module } from '../src/models/Module.js';
import { Question } from '../src/models/Question.js';
import { normalizeKey } from '../src/utils/normalize.js';

const app = createApp();

let skillJava;
let skillJs;
let moduleJava;
let moduleCollections;
let moduleJs;

const search = (query) => request(app).get('/api/search').query(query);

const createQuestion = (moduleId, title, answer, tags = [], order = 0) =>
  Question.create({ moduleId, title, answer, tags, order, published: true });

before(async () => {
  await connectTestDatabase();
});

after(async () => {
  await disconnectTestDatabase();
});

beforeEach(async () => {
  await clearTestDatabase();

  skillJava = await Skill.create({ name: 'Java', order: 0, published: true });
  skillJs = await Skill.create({ name: 'JavaScript', order: 1, published: true });

  moduleJava = await Module.create({
    skillId: skillJava._id,
    title: 'Java Fundamentals',
    order: 0,
    published: true,
  });
  moduleCollections = await Module.create({
    skillId: skillJava._id,
    title: 'Collections',
    order: 1,
    published: true,
  });
  moduleJs = await Module.create({
    skillId: skillJs._id,
    title: 'JS Basics',
    order: 0,
    published: true,
  });

  await createQuestion(
    moduleJava._id,
    'What is Java?',
    '<h2>Java</h2><p>Java is a class-based language.</p>',
    ['basics'],
    0,
  );
  await createQuestion(
    moduleCollections._id,
    'HashMap vs Hashtable',
    '<p>The <code>HashMap</code> class allows one null key. <strong>Hashtable</strong> does not.</p>',
    ['collections', 'map'],
    0,
  );
  await createQuestion(
    moduleJava._id,
    'JVM memory model',
    '<p>Java heap, stack and metaspace. <code>String</code> literals live in the string pool.</p>',
    ['jvm', 'memory'],
    1,
  );
  await createQuestion(
    moduleJs._id,
    'Closures',
    '<p>A closure captures variables from its outer scope.</p>',
    ['functions'],
    0,
  );
  await createQuestion(
    moduleJs._id,
    'JavaScript hoisting',
    '<p>var declarations are hoisted to the top of their scope.</p>',
    ['functions'],
    1,
  );
  await createQuestion(
    moduleCollections._id,
    'Map comparison',
    '<p>HashMap is one implementation of the Map interface.</p>',
    ['collections'],
    1,
  );
});

describe('Search validation', () => {
  test('requires a non-empty q', async () => {
    for (const query of [{}, { q: '' }, { q: '   ' }]) {
      const response = await search(query).expect(400);
      assert.equal(response.body.error.code, 'VALIDATION_ERROR');
      assert.ok(response.body.error.details.fields.q);
    }
  });

  test('rejects a query longer than 200 characters', async () => {
    const response = await search({ q: 'x'.repeat(201) }).expect(400);
    assert.equal(response.body.error.code, 'VALIDATION_ERROR');
  });

  test('rejects repeated q parameters instead of guessing', async () => {
    const response = await request(app).get('/api/search?q=java&q=heap').expect(400);
    assert.equal(response.body.error.code, 'VALIDATION_ERROR');
  });
});

describe('Search results', () => {
  test('finds a title (case-insensitive) and returns skill/module context', async () => {
    const response = await search({ q: 'WHAT IS JAVA' }).expect(200);
    const { data } = response.body;

    assert.equal(data.query, 'WHAT IS JAVA');
    assert.deepEqual(data.terms, ['what', 'is', 'java']);
    assert.ok(data.total >= 1);

    const result = data.results.find((entry) => entry.title === 'What is Java?');
    assert.ok(result);
    assert.equal(result.matchedIn, 'title');
    assert.equal(result.skill.name, 'Java');
    assert.equal(result.module.title, 'Java Fundamentals');
    assert.equal(result.module.type, 'qa');
    assert.ok(result.snippet.includes('Java'));
    assert.equal(result.answer, undefined);
    assert.ok(!result.snippet.includes('<p>'));
  });

  test('finds tags and still returns an answer excerpt', async () => {
    const response = await search({ q: 'collections' }).expect(200);
    const { data } = response.body;

    assert.equal(data.total, 2);
    assert.ok(data.results.every((entry) => entry.matchedIn === 'tags'));
    const hashmaps = data.results.find((entry) => entry.title === 'HashMap vs Hashtable');
    assert.ok(hashmaps.snippet.length > 0);
    assert.ok(hashmaps.snippet.includes('HashMap'));
  });

  test('finds words inside the answer after stripping HTML', async () => {
    const response = await search({ q: 'metaspace' }).expect(200);
    const result = response.body.data.results[0];

    assert.equal(response.body.data.total, 1);
    assert.equal(result.title, 'JVM memory model');
    assert.equal(result.matchedIn, 'answer');
    assert.ok(result.snippet.includes('metaspace'));
  });

  test('does not match HTML tag or attribute names', async () => {
    for (const query of ['strong', 'h2', 'code']) {
      const response = await search({ q: query }).expect(200);
      assert.equal(response.body.data.total, 0, `"${query}" should not match markup`);
    }
  });

  test('requires every term to match', async () => {
    const response = await search({ q: 'java heap' }).expect(200);
    assert.equal(response.body.data.total, 1);
    assert.equal(response.body.data.results[0].title, 'JVM memory model');
  });

  test('ranks title matches above answer-only matches', async () => {
    const response = await search({ q: 'hashmap' }).expect(200);
    const titles = response.body.data.results.map((entry) => entry.title);

    assert.deepEqual(titles.slice(0, 2), ['HashMap vs Hashtable', 'Map comparison']);
  });

  test('returns an honest empty result', async () => {
    const response = await search({ q: 'not-in-this-library' }).expect(200);
    assert.equal(response.body.data.total, 0);
    assert.deepEqual(response.body.data.results, []);
  });

  test('escapes regex characters in the query', async () => {
    await createQuestion(moduleJava._id, 'C++ pointers', '<p>Prefer std::unique_ptr.</p>', ['cpp'], 2);

    const plus = await search({ q: 'c++' }).expect(200);
    assert.equal(plus.body.data.total, 1);
    assert.equal(plus.body.data.results[0].title, 'C++ pointers');

    const parenthesis = await search({ q: '(java' }).expect(200);
    assert.equal(parenthesis.body.data.total, 0);
  });

  test('does not leak the stored answer HTML', async () => {
    const response = await search({ q: 'java' }).expect(200);
    const serialized = JSON.stringify(response.body);

    assert.ok(!serialized.includes('<h2>'));
    assert.ok(!serialized.includes('<code>'));
    assert.ok(!serialized.includes('answer='));
  });

  test('caps the response at 50 results but reports the real total', async () => {
    const docs = Array.from({ length: 55 }, (_, index) => ({
      moduleId: moduleJs._id,
      title: `Needle ${String(index + 1).padStart(2, '0')}`,
      normalizedTitle: normalizeKey(`Needle ${String(index + 1).padStart(2, '0')}`),
      answer: '<p>needle in a haystack</p>',
      tags: ['needle'],
      order: index + 10,
      published: true,
    }));
    await Question.insertMany(docs);

    const response = await search({ q: 'needle' }).expect(200);
    const { data } = response.body;

    assert.equal(data.total, 55);
    assert.equal(data.results.length, 50);
    assert.equal(data.limit, 50);
    assert.equal(data.truncated, true);
  });
});

describe('Search filters', () => {
  test('filters by skill', async () => {
    const response = await search({ q: 'variables', skillId: String(skillJs._id) }).expect(200);

    assert.ok(response.body.data.total >= 1);
    assert.ok(
      response.body.data.results.every((entry) => entry.skill.name === 'JavaScript'),
    );
    assert.equal(response.body.data.filters.skillId, String(skillJs._id));
  });

  test('filters by module', async () => {
    const response = await search({
      q: 'map',
      moduleId: String(moduleCollections._id),
    }).expect(200);

    assert.ok(response.body.data.total >= 1);
    assert.ok(
      response.body.data.results.every((entry) => entry.module.title === 'Collections'),
    );
  });

  test('contradictory skill and module filters return an empty result', async () => {
    const response = await search({
      q: 'map',
      skillId: String(skillJs._id),
      moduleId: String(moduleCollections._id),
    }).expect(200);

    assert.equal(response.body.data.total, 0);
    assert.deepEqual(response.body.data.results, []);
  });

  test('rejects malformed filter ids and 404s unknown ones', async () => {
    const malformed = await search({ q: 'java', skillId: 'nope' }).expect(400);
    assert.equal(malformed.body.error.code, 'INVALID_ID');

    const unknownSkill = await search({
      q: 'java',
      skillId: String(new mongoose.Types.ObjectId()),
    }).expect(404);
    assert.equal(unknownSkill.body.error.code, 'NOT_FOUND');

    const unknownModule = await search({
      q: 'java',
      moduleId: String(new mongoose.Types.ObjectId()),
    }).expect(404);
    assert.equal(unknownModule.body.error.code, 'NOT_FOUND');
  });

  test('works without a session (public read)', async () => {
    const response = await request(app).get('/api/search').query({ q: 'java' }).expect(200);
    assert.ok(response.body.data.total >= 1);
  });
});
