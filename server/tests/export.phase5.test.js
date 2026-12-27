import './helpers/testEnv.js';
import test, { before, after, beforeEach, describe } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import AdmZip from 'adm-zip';
import { createApp } from '../src/app.js';
import { connectTestDatabase, clearTestDatabase, disconnectTestDatabase } from './helpers/testDb.js';
import { Skill } from '../src/models/Skill.js';
import { Module } from '../src/models/Module.js';
import { Question } from '../src/models/Question.js';
import { loadExportContent } from '../src/services/export/contentLoader.js';

const app = createApp();

const binaryParser = (res, callback) => {
  const chunks = [];
  res.on('data', (chunk) => chunks.push(chunk));
  res.on('end', () => callback(null, Buffer.concat(chunks)));
};

const getFile = (path) => request(app).get(path).buffer(true).parse(binaryParser);

let skill;
let module;
let first;
let second;

const longAnswer = [
  '<h2>HashMap internals</h2>',
  '<p>The <code>HashMap</code> class allows one null key and stores entries in buckets.</p>',
  '<table><thead><tr><th>Operation</th><th>Average</th></tr></thead>',
  '<tbody><tr><td>get</td><td>O(1)</td></tr><tr><td>put</td><td>O(1)</td></tr></tbody></table>',
  '<pre><code class="language-java">Map&lt;String, Integer&gt; map = new HashMap&lt;&gt;();\nmap.put("a", 1);</code></pre>',
  ...Array.from({ length: 55 }, (_, index) => `<p>Continuation line ${index + 1}: more detail about resizing and collisions.</p>`),
].join('');

before(async () => {
  await connectTestDatabase();
});

after(async () => {
  await disconnectTestDatabase();
});

beforeEach(async () => {
  await clearTestDatabase();
  skill = await Skill.create({ name: 'Java', order: 0, published: true });
  module = await Module.create({ skillId: skill._id, title: 'Collections', type: 'qa', order: 0, published: true });
  first = await Question.create({
    moduleId: module._id,
    title: 'HashMap vs Hashtable',
    answer: longAnswer,
    tags: ['collections', 'map'],
    order: 0,
    published: true,
  });
  second = await Question.create({
    moduleId: module._id,
    title: 'ArrayList growth',
    answer: '<p>ArrayList grows by 50% when full.</p>',
    tags: ['collections'],
    order: 1,
    published: true,
  });
});

describe('Export content loader', () => {
  test('loads question, module and skill in stored order', async () => {
    const question = await loadExportContent('question', String(first._id));
    assert.equal(question.title, 'HashMap vs Hashtable');
    assert.equal(question.sections[0].questions.length, 1);
    assert.equal(question.subtitle, 'Java — Collections');

    const mod = await loadExportContent('module', String(module._id));
    assert.deepEqual(
      mod.sections[0].questions.map((entry) => entry.title),
      ['HashMap vs Hashtable', 'ArrayList growth'],
    );

    const loadedSkill = await loadExportContent('skill', String(skill._id));
    assert.equal(loadedSkill.sections.length, 1);
    assert.equal(loadedSkill.sections[0].questions.length, 2);
    assert.equal(loadedSkill.subtitle, '1 module');
  });

  test('rejects unknown scopes, malformed ids and missing records', async () => {
    await assert.rejects(() => loadExportContent('owner', String(first._id)), /Scope must be one of/);
    await assert.rejects(() => loadExportContent('question', 'nope'), /not a valid id/);
    await assert.rejects(
      () => loadExportContent('question', '000000000000000000000000'),
      /does not exist/,
    );
  });
});

describe('Export endpoint', () => {
  test('produces all nine scope/format combinations as real files', async () => {
    const targets = [
      ['question', String(first._id)],
      ['module', String(module._id)],
      ['skill', String(skill._id)],
    ];
    const formats = {
      pdf: 'application/pdf',
      docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    };

    for (const [scope, id] of targets) {
      for (const [format, mime] of Object.entries(formats)) {
        const response = await getFile(`/api/exports/${scope}/${id}?format=${format}`).expect(200);
        assert.equal(response.headers['content-type'], mime, `${scope}.${format} content type`);
        assert.match(response.headers['content-disposition'], new RegExp(`\\.${format}"$`));
        assert.match(
          response.headers['content-disposition'],
          /^attachment; filename="learn-with-suman-[a-z0-9-]+\.(pdf|docx|pptx)"$/,
        );
        assert.ok(Buffer.isBuffer(response.body));
        assert.ok(response.body.length > 500, `${scope}.${format} is not empty`);

        if (format === 'pdf') assert.equal(response.body.subarray(0, 5).toString(), '%PDF-');
        else assert.equal(response.body.subarray(0, 2).toString(), 'PK');
      }
    }
  });

  test('DOCX includes headings, table text, code and both questions in order', async () => {
    const response = await getFile(`/api/exports/module/${module._id}?format=docx`).expect(200);
    const xml = new AdmZip(response.body).readAsText('word/document.xml');

    assert.ok(xml.includes('HashMap vs Hashtable'));
    assert.ok(xml.includes('ArrayList growth'));
    assert.ok(xml.indexOf('HashMap vs Hashtable') < xml.indexOf('ArrayList growth'));
    assert.ok(xml.includes('HashMap'));
    assert.ok(xml.includes('O(1)'));
    assert.ok(xml.includes('map.put'));
  });

  test('PPTX starts with a cover, has a question slide and labelled continuations', async () => {
    const response = await getFile(`/api/exports/question/${first._id}?format=pptx`).expect(200);
    const zip = new AdmZip(response.body);
    const slideNames = zip
      .getEntries()
      .map((entry) => entry.entryName)
      .filter((name) => /^ppt\/slides\/slide\d+\.xml$/.test(name))
      .sort();

    assert.ok(slideNames.length >= 3, 'long answer must continue onto more slides');
    const allSlides = slideNames.map((name) => zip.readAsText(name)).join('\n');
    assert.ok(allSlides.includes('HashMap vs Hashtable'));
    assert.ok(allSlides.includes('continued'));
  });

  test('rejects unsupported formats and scopes with stable codes', async () => {
    const format = await request(app).get(`/api/exports/question/${first._id}?format=doc`).expect(400);
    assert.equal(format.body.error.code, 'UNSUPPORTED_FORMAT');

    const missing = await request(app).get(`/api/exports/question/${first._id}`).expect(400);
    assert.equal(missing.body.error.code, 'UNSUPPORTED_FORMAT');

    const scope = await request(app).get(`/api/exports/owner/${first._id}?format=pdf`).expect(400);
    assert.equal(scope.body.error.code, 'UNSUPPORTED_SCOPE');
  });

  test('404s missing records and 400s malformed ids', async () => {
    const missing = await request(app)
      .get(`/api/exports/question/000000000000000000000000?format=pdf`)
      .expect(404);
    assert.equal(missing.body.error.code, 'NOT_FOUND');

    const malformed = await request(app).get(`/api/exports/module/nope?format=docx`).expect(400);
    assert.equal(malformed.body.error.code, 'INVALID_ID');
  });

  test('exports are public reads (no owner session)', async () => {
    const response = await getFile(`/api/exports/skill/${skill._id}?format=pdf`).expect(200);
    assert.equal(response.body.subarray(0, 5).toString(), '%PDF-');
  });

  test('an empty module still yields a valid DOCX', async () => {
    const empty = await Module.create({ skillId: skill._id, title: 'Empty', order: 5, published: true });
    const response = await getFile(`/api/exports/module/${empty._id}?format=docx`).expect(200);
    const xml = new AdmZip(response.body).readAsText('word/document.xml');
    assert.ok(xml.includes('No saved items'));
  });
});
