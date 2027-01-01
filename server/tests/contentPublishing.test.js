import './helpers/testEnv.js';
import test, { before, after, beforeEach, describe } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import mongoose from 'mongoose';
import { createApp } from '../src/app.js';
import {
  connectTestDatabase,
  clearTestDatabase,
  disconnectTestDatabase,
} from './helpers/testDb.js';
import { Owner } from '../src/models/Owner.js';
import { Skill } from '../src/models/Skill.js';
import { Module } from '../src/models/Module.js';
import { Question } from '../src/models/Question.js';
import { StudyState } from '../src/models/StudyState.js';
import { GuestStudyState } from '../src/models/GuestStudyState.js';
import { NoteBoard } from '../src/models/NoteBoard.js';
import { hashPassword } from '../src/services/passwordService.js';
import { resetLoginAttempts, resetSignupAttempts } from '../src/middleware/loginRateLimit.js';
import { getContent, getContentById } from '../src/services/unifiedContentService.js';

const app = createApp();
const ownerCredentials = { username: 'owner', password: 'correct-horse-battery-9' };

let ownerAgent;
let ownerId;

before(async () => {
  await connectTestDatabase();
});

after(async () => {
  await disconnectTestDatabase();
});

beforeEach(async () => {
  await clearTestDatabase();
  resetLoginAttempts();
  resetSignupAttempts();

  const owner = await Owner.create({
    username: ownerCredentials.username,
    passwordHash: await hashPassword(ownerCredentials.password),
    displayName: 'Suman',
  });
  ownerId = owner._id;
  ownerAgent = request.agent(app);
  await ownerAgent.post('/api/auth/login').send(ownerCredentials).expect(200);
});

async function createDraftProject({
  name = 'Java',
  moduleTitle = 'Java Fundamentals',
  questionTitle = 'What is Java?',
  answer = '<p>Java is a compiled language.</p>',
  moduleType = 'qa',
  withQuestion = true,
} = {}) {
  const skillResponse = await ownerAgent.post('/api/skills').send({ name }).expect(201);
  const skill = skillResponse.body.data.skill;

  const moduleResponse = await ownerAgent
    .post('/api/modules')
    .send({ skillId: skill.id, title: moduleTitle, type: moduleType })
    .expect(201);
  const module = moduleResponse.body.data.module;

  let question = null;
  if (withQuestion) {
    const questionResponse = await ownerAgent
      .post('/api/questions')
      .send({ moduleId: module.id, title: questionTitle, answer, tags: ['java'] })
      .expect(201);
    question = questionResponse.body.data.question;
  }

  return { skill, module, question };
}

async function publishAll({ skill, module, question }) {
  await ownerAgent.patch(`/api/skills/${skill.id}`).send({ published: true }).expect(200);
  await ownerAgent.patch(`/api/modules/${module.id}`).send({ published: true }).expect(200);
  if (question) {
    await ownerAgent.patch(`/api/questions/${question.id}`).send({ published: true }).expect(200);
  }
}

async function registerLearner(username = 'learner_one') {
  const credentials = { username, password: 'learner-password-1' };
  await request(app).post('/api/auth/register').send(credentials).expect(201);
  const agent = request.agent(app);
  await agent.post('/api/auth/login').send(credentials).expect(200);
  return agent;
}

async function createGuest() {
  const agent = request.agent(app);
  const response = await agent.post('/api/study/guest/session').expect(200);
  return { agent, guestId: response.body.data.guestId };
}

describe('Publishing lifecycle', () => {
  test('new projects, modules and questions start as owner-only drafts', async () => {
    const { skill, module, question } = await createDraftProject();

    assert.equal(skill.published, false);
    assert.equal(module.published, false);
    assert.equal(question.published, false);

    assert.deepEqual((await request(app).get('/api/skills').expect(200)).body.data, []);
    assert.deepEqual(
      (await request(app).get(`/api/modules?skillId=${skill.id}`).expect(200)).body.data,
      [],
    );
    assert.deepEqual(
      (await request(app).get(`/api/questions?moduleId=${module.id}`).expect(200)).body.data,
      [],
    );
    await request(app).get(`/api/skills/${skill.id}`).expect(404);
    await request(app).get(`/api/modules/${module.id}`).expect(404);
    await request(app).get(`/api/modules/${module.id}/content`).expect(404);
    await request(app).get(`/api/questions/${question.id}`).expect(404);

    const ownerSkills = await ownerAgent.get('/api/skills').expect(200);
    assert.equal(ownerSkills.body.data[0].id, skill.id);
    assert.equal(ownerSkills.body.data[0].published, false);

    const ownerModules = await ownerAgent
      .get(`/api/modules?skillId=${skill.id}`)
      .expect(200);
    assert.equal(ownerModules.body.data[0].id, module.id);
    assert.equal(ownerModules.body.data[0].published, false);

    const ownerQuestions = await ownerAgent
      .get(`/api/questions?moduleId=${module.id}`)
      .expect(200);
    assert.equal(ownerQuestions.body.data[0].id, question.id);
    assert.equal(ownerQuestions.body.data[0].published, false);

    await ownerAgent.get(`/api/skills/${skill.id}`).expect(200);
    await ownerAgent.get(`/api/modules/${module.id}`).expect(200);
    await ownerAgent.get(`/api/modules/${module.id}/content`).expect(200);
    await ownerAgent.get(`/api/questions/${question.id}`).expect(200);

    const ownerContent = await ownerAgent.get('/api/content/owner').expect(200);
    assert.equal(
      ownerContent.body.data.find((entry) => entry.id === question.id).published,
      false,
    );
    assert.equal(ownerContent.headers['cache-control'], 'no-store');
    const publicContent = await request(app).get('/api/content').expect(200);
    assert.equal(publicContent.headers['cache-control'], 'public, max-age=0, must-revalidate');
    assert.ok(!publicContent.body.data.some((entry) => entry.id === question.id));
    await assert.rejects(() => getContentById(question.id), /Content not found/);

    const unifiedOwner = await getContent({ owner: true });
    assert.ok(unifiedOwner.some((entry) => entry.id === question.id));
    const unifiedPublic = await getContent();
    assert.ok(!unifiedPublic.some((entry) => entry.id === question.id));
  });

  test('a question is public only when its question, module and project are all published', async () => {
    const { skill, module, question } = await createDraftProject({
      answer: '<p>Needs three chainneedle flags.</p>',
    });

    // Publishing the question and module is not enough while the project is draft.
    await ownerAgent.patch(`/api/questions/${question.id}`).send({ published: true }).expect(200);
    await ownerAgent.patch(`/api/modules/${module.id}`).send({ published: true }).expect(200);

    await request(app).get(`/api/skills/${skill.id}`).expect(404);
    await request(app).get(`/api/modules/${module.id}`).expect(404);
    await request(app).get(`/api/questions/${question.id}`).expect(404);
    assert.equal((await request(app).get('/api/search?q=chainneedle').expect(200)).body.data.total, 0);
    assert.equal(
      (await request(app).get('/api/content?q=chainneedle').expect(200)).body.meta.total,
      0,
    );
    await request(app).get(`/api/content/${question.id}`).expect(404);
    await request(app).get(`/api/exports/question/${question.id}?format=pdf`).expect(404);

    // Publishing the project completes the chain.
    await ownerAgent.patch(`/api/skills/${skill.id}`).send({ published: true }).expect(200);

    const skills = await request(app).get('/api/skills').expect(200);
    assert.equal(skills.body.data[0].id, skill.id);
    assert.equal(skills.body.data[0].moduleCount, 1);
    assert.equal(skills.body.data[0].questionCount, 1);

    const skillRead = await request(app).get(`/api/skills/${skill.id}`).expect(200);
    assert.equal(skillRead.body.data.modules[0].id, module.id);
    assert.equal(skillRead.body.data.modules[0].published, true);

    const moduleRead = await request(app).get(`/api/modules/${module.id}`).expect(200);
    assert.equal(moduleRead.body.data.questions[0].id, question.id);
    assert.equal(moduleRead.body.data.questions[0].published, true);

    const moduleContent = await request(app)
      .get(`/api/modules/${module.id}/content`)
      .expect(200);
    assert.equal(moduleContent.body.data.questions[0].answer, '<p>Needs three chainneedle flags.</p>');

    const questionRead = await request(app).get(`/api/questions/${question.id}`).expect(200);
    assert.equal(questionRead.body.data.question.published, true);
    assert.equal(questionRead.body.data.question.answer, '<p>Needs three chainneedle flags.</p>');

    const search = await request(app).get('/api/search?q=chainneedle').expect(200);
    assert.equal(search.body.data.total, 1);
    assert.equal(search.body.data.results[0].id, question.id);

    const contentSearch = await request(app).get('/api/content?q=chainneedle').expect(200);
    assert.equal(contentSearch.body.meta.total, 1);
    assert.equal(contentSearch.body.data[0].id, question.id);
    assert.equal(contentSearch.body.data[0].published, true);
    assert.equal(contentSearch.headers['cache-control'], 'public, max-age=0, must-revalidate');
    await request(app)
      .get('/api/content?q=chainneedle')
      .set('If-None-Match', contentSearch.headers.etag)
      .expect(304);

    const unifiedEntry = (await getContent()).find((entry) => entry.id === question.id);
    assert.equal(unifiedEntry.published, true);
    assert.equal((await getContentById(question.id)).title, 'What is Java?');

    await request(app).get(`/api/exports/question/${question.id}?format=pdf`).expect(200);

    // Unpublishing the module hides the question again, even though its own flag stays true.
    await ownerAgent.patch(`/api/modules/${module.id}`).send({ published: false }).expect(200);
    await request(app).get(`/api/questions/${question.id}`).expect(404);
    await request(app).get(`/api/modules/${module.id}`).expect(404);
    const skillWithoutModule = await request(app).get(`/api/skills/${skill.id}`).expect(200);
    assert.equal(skillWithoutModule.body.data.skill.moduleCount, 0);
    assert.equal(skillWithoutModule.body.data.skill.questionCount, 0);
    assert.deepEqual(skillWithoutModule.body.data.modules, []);
    assert.equal((await request(app).get('/api/search?q=chainneedle').expect(200)).body.data.total, 0);

    // Republish the module, then unpublish the question itself.
    await ownerAgent.patch(`/api/modules/${module.id}`).send({ published: true }).expect(200);
    await ownerAgent.patch(`/api/questions/${question.id}`).send({ published: false }).expect(200);
    await request(app).get(`/api/questions/${question.id}`).expect(404);
    const moduleWithoutQuestion = await request(app).get(`/api/modules/${module.id}`).expect(200);
    assert.deepEqual(moduleWithoutQuestion.body.data.questions, []);
    const skillWithoutQuestion = await request(app).get(`/api/skills/${skill.id}`).expect(200);
    assert.equal(skillWithoutQuestion.body.data.skill.moduleCount, 1);
    assert.equal(skillWithoutQuestion.body.data.skill.questionCount, 0);
  });

  test('prompt library hides draft prompts and shows them once the whole chain is published', async () => {
    const { skill, module, question } = await createDraftProject({
      moduleTitle: 'Prompt bank',
      moduleType: 'prompt',
      questionTitle: 'Explain {{topic}}',
      answer: '<p>Explain {{topic}} simply.</p>',
    });

    assert.equal((await request(app).get('/api/prompts').expect(200)).body.data.total, 0);
    await publishAll({ skill, module, question });
    const prompts = await request(app).get('/api/prompts').expect(200);
    assert.equal(prompts.body.data.total, 1);
    assert.equal(prompts.body.data.results[0].id, question.id);

    await ownerAgent.patch(`/api/skills/${skill.id}`).send({ published: false }).expect(200);
    assert.equal((await request(app).get('/api/prompts').expect(200)).body.data.total, 0);
  });

  test('published content stays editable and published must be a boolean', async () => {
    const { skill, module, question } = await createDraftProject();
    await publishAll({ skill, module, question });

    const renamedSkill = await ownerAgent
      .patch(`/api/skills/${skill.id}`)
      .send({ name: 'Java SE', description: 'Edited while published' })
      .expect(200);
    assert.equal(renamedSkill.body.data.skill.published, true);
    assert.equal(renamedSkill.body.data.skill.name, 'Java SE');

    const renamedModule = await ownerAgent
      .patch(`/api/modules/${module.id}`)
      .send({ title: 'Changed module', type: 'notes' })
      .expect(200);
    assert.equal(renamedModule.body.data.module.published, true);
    assert.equal(renamedModule.body.data.module.title, 'Changed module');

    const editedQuestion = await ownerAgent
      .patch(`/api/questions/${question.id}`)
      .send({ title: 'Changed question', answer: '<p>Updated answer.</p>', tags: ['edited'] })
      .expect(200);
    assert.equal(editedQuestion.body.data.question.published, true);
    assert.equal(editedQuestion.body.data.question.title, 'Changed question');

    const publicRead = await request(app).get(`/api/questions/${question.id}`).expect(200);
    assert.equal(publicRead.body.data.question.answer, '<p>Updated answer.</p>');
    assert.deepEqual(publicRead.body.data.question.tags, ['edited']);

    for (const path of [`/api/skills/${skill.id}`, `/api/modules/${module.id}`, `/api/questions/${question.id}`]) {
      const bad = await ownerAgent.patch(path).send({ published: 'yes' }).expect(400);
      assert.equal(bad.body.error.code, 'VALIDATION_ERROR');
      assert.ok(bad.body.error.details.fields.published);
    }
  });

  test('legacy documents without a published field are treated as published', async () => {
    const ids = {
      skill: new mongoose.Types.ObjectId(),
      module: new mongoose.Types.ObjectId(),
      question: new mongoose.Types.ObjectId(),
    };
    const now = new Date();

    await Skill.collection.insertOne({
      _id: ids.skill,
      name: 'Legacy Java',
      normalizedName: 'legacy java',
      description: 'Legacy content',
      order: 0,
      createdAt: now,
      updatedAt: now,
    });
    await Module.collection.insertOne({
      _id: ids.module,
      skillId: ids.skill,
      title: 'Legacy Module',
      normalizedTitle: 'legacy module',
      type: 'qa',
      order: 0,
      createdAt: now,
      updatedAt: now,
    });
    await Question.collection.insertOne({
      _id: ids.question,
      moduleId: ids.module,
      title: 'Legacy Question',
      normalizedTitle: 'legacy question',
      answer: '<p>legacyanswer token</p>',
      tags: ['legacy'],
      order: 0,
      createdAt: now,
      updatedAt: now,
    });

    const skills = await request(app).get('/api/skills').expect(200);
    assert.equal(skills.body.data[0].id, String(ids.skill));
    assert.equal(skills.body.data[0].published, true);
    assert.equal(skills.body.data[0].moduleCount, 1);
    assert.equal(skills.body.data[0].questionCount, 1);

    const questionRead = await request(app)
      .get(`/api/questions/${ids.question}`)
      .expect(200);
    assert.equal(questionRead.body.data.question.published, true);
    assert.equal(questionRead.body.data.question.answer, '<p>legacyanswer token</p>');

    const search = await request(app).get('/api/search?q=legacyanswer').expect(200);
    assert.equal(search.body.data.total, 1);

    const unified = await getContent();
    assert.equal(unified.find((entry) => entry.id === String(ids.question)).published, true);
  });
});

describe('Draft visibility for study and note data', () => {
  test('guests and learners cannot study or add notes to unpublished content', async () => {
    const { skill, module, question } = await createDraftProject();
    const guest = await createGuest();
    const learner = await registerLearner();

    for (const agent of [guest.agent, learner]) {
      await agent.get(`/api/study/${question.id}`).expect(404);
      await agent.put(`/api/study/${question.id}/progress`).send({ done: true }).expect(404);
      await agent
        .put('/api/study/progress/bulk')
        .send({ ids: [question.id], done: true })
        .expect(404);
    }

    await learner.put(`/api/study/${question.id}/favorite`).send({ favorite: true }).expect(404);
    await learner.put(`/api/study/${question.id}/note`).send({ note: 'draft note' }).expect(404);
    await learner
      .put(`/api/study/${question.id}/revision`)
      .send({ revisionResult: 'review' })
      .expect(404);
    await learner.put(`/api/study/boards/sticky/${question.id}`).send({ notes: [] }).expect(404);
    await learner
      .put(`/api/study/boards/sticky/${encodeURIComponent(`module:${module.id}`)}`)
      .send({ notes: [] })
      .expect(404);
    await learner
      .put(`/api/study/boards/side/${encodeURIComponent(`skill:${skill.id}`)}`)
      .send({ notes: [] })
      .expect(404);
    await learner
      .get(`/api/study/boards/sticky/${question.id}`)
      .expect(404);

    assert.equal((await learner.get('/api/study/favorites').expect(200)).body.data.total, 0);
    assert.equal((await learner.get('/api/study/revision').expect(200)).body.data.total, 0);
    const progress = await learner.get('/api/study/progress').expect(200);
    assert.deepEqual(progress.body.data.doneQuestionIds, []);

    await publishAll({ skill, module, question });

    await guest.agent.put(`/api/study/${question.id}/progress`).send({ done: true }).expect(200);
    const guestState = await guest.agent.get(`/api/study/${question.id}`).expect(200);
    assert.equal(guestState.body.data.study.done, true);

    await learner.put(`/api/study/${question.id}/favorite`).send({ favorite: true }).expect(200);
    await learner.put(`/api/study/${question.id}/note`).send({ note: 'now visible' }).expect(200);
    await learner
      .put(`/api/study/${question.id}/revision`)
      .send({ revisionResult: 'review' })
      .expect(200);
    await learner
      .put('/api/study/progress/bulk')
      .send({ ids: [question.id], done: true })
      .expect(200);
    await learner
      .put(`/api/study/boards/sticky/${encodeURIComponent(`module:${module.id}`)}`)
      .send({ notes: [] })
      .expect(200);
    await learner
      .put(`/api/study/boards/side/${encodeURIComponent(`skill:${skill.id}`)}`)
      .send({ notes: [] })
      .expect(200);

    const favorites = await learner.get('/api/study/favorites').expect(200);
    assert.equal(favorites.body.data.total, 1);
    assert.equal(favorites.body.data.results[0].id, question.id);
  });
});

describe('Delete safety', () => {
  test('published questions, modules and projects cannot be deleted directly', async () => {
    const { skill, module, question } = await createDraftProject();
    await publishAll({ skill, module, question });

    for (const [path, code] of [
      [`/api/questions/${question.id}`, 'UNPUBLISH_FIRST'],
      [`/api/modules/${module.id}`, 'UNPUBLISH_FIRST'],
      [`/api/skills/${skill.id}?confirm=DELETE`, 'UNPUBLISH_FIRST'],
    ]) {
      const response = await ownerAgent.delete(path).expect(409);
      assert.equal(response.body.error.code, code);
    }

    assert.equal(await Skill.countDocuments(), 1);
    assert.equal(await Module.countDocuments(), 1);
    assert.equal(await Question.countDocuments(), 1);
  });

  test('project deletion requires typed DELETE, cascades, and purges only owner private state', async () => {
    const target = await createDraftProject();
    await publishAll(target);

    const other = await createDraftProject({
      name: 'Python',
      moduleTitle: 'Other module',
      questionTitle: 'Other question',
    });
    await publishAll(other);

    await StudyState.create({
      ownerId,
      questionId: target.question.id,
      done: true,
      favorite: true,
      note: 'Owner note',
    });
    await NoteBoard.create([
      {
        ownerId,
        kind: 'sticky',
        topicId: target.question.id,
        notes: [{ id: 'q-note', title: 'Question', text: 'Owner question note' }],
      },
      {
        ownerId,
        kind: 'side',
        topicId: `module:${target.module.id}`,
        notes: [{ id: 'm-note', text: 'Owner module note', createdAt: 1 }],
      },
      {
        ownerId,
        kind: 'sticky',
        topicId: `skill:${target.skill.id}`,
        notes: [{ id: 's-note', title: 'Project', text: 'Owner project note' }],
      },
      {
        ownerId,
        kind: 'sticky',
        topicId: other.question.id,
        notes: [{ id: 'other-note', title: 'Other', text: 'Keep this note' }],
      },
    ]);

    const missing = await ownerAgent
      .delete(`/api/skills/${target.skill.id}`)
      .send({})
      .expect(400);
    assert.equal(missing.body.error.code, 'CONFIRM_REQUIRED');

    await ownerAgent.patch(`/api/skills/${target.skill.id}`).send({ published: false }).expect(200);

    const wrong = await ownerAgent
      .delete(`/api/skills/${target.skill.id}`)
      .send({ confirm: 'delete' })
      .expect(400);
    assert.equal(wrong.body.error.code, 'CONFIRM_REQUIRED');

    await ownerAgent
      .delete(`/api/skills/${target.skill.id}?confirm=DELETE`)
      .expect(204);

    assert.equal(await Skill.countDocuments({ _id: target.skill.id }), 0);
    assert.equal(await Module.countDocuments({ _id: target.module.id }), 0);
    assert.equal(await Question.countDocuments({ _id: target.question.id }), 0);
    assert.equal(await StudyState.countDocuments({ questionId: target.question.id }), 0);
    assert.equal(await NoteBoard.countDocuments({ topicId: target.question.id }), 0);
    assert.equal(await NoteBoard.countDocuments({ topicId: `module:${target.module.id}` }), 0);
    assert.equal(await NoteBoard.countDocuments({ topicId: `skill:${target.skill.id}` }), 0);

    assert.equal(await Skill.countDocuments({ _id: other.skill.id }), 1);
    assert.equal(await NoteBoard.countDocuments({ topicId: other.question.id }), 1);
  });

  test('learner marks and notes block deletion while owner rows do not', async () => {
    const skill = (await ownerAgent.post('/api/skills').send({ name: 'Java', published: true }).expect(201))
      .body.data.skill;
    const module = (
      await ownerAgent
        .post('/api/modules')
        .send({ skillId: skill.id, title: 'Collections', published: true })
        .expect(201)
    ).body.data.module;
    const createPublishedQuestion = async (title) =>
      (
        await ownerAgent
          .post('/api/questions')
          .send({
            moduleId: module.id,
            title,
            answer: '<p>Answer.</p>',
            published: true,
          })
          .expect(201)
      ).body.data.question;

    const learner = await registerLearner();
    const ownerNoteQuestion = await createPublishedQuestion('Owner marked');
    await ownerAgent
      .put(`/api/study/${ownerNoteQuestion.id}/favorite`)
      .send({ favorite: true })
      .expect(200);
    await ownerAgent
      .put(`/api/study/${ownerNoteQuestion.id}/note`)
      .send({ note: 'Owner only' })
      .expect(200);
    await ownerAgent
      .patch(`/api/questions/${ownerNoteQuestion.id}`)
      .send({ published: false })
      .expect(200);
    await ownerAgent.delete(`/api/questions/${ownerNoteQuestion.id}`).expect(204);
    assert.equal(await StudyState.countDocuments({ questionId: ownerNoteQuestion.id }), 0);

    // A learner note on a question blocks deletion, and nothing is removed.
    const noted = await createPublishedQuestion('Learner noted');
    await learner.put(`/api/study/${noted.id}/note`).send({ note: 'Learner note' }).expect(200);
    await ownerAgent.patch(`/api/questions/${noted.id}`).send({ published: false }).expect(200);
    const noteBlock = await ownerAgent.delete(`/api/questions/${noted.id}`).expect(409);
    assert.equal(noteBlock.body.error.code, 'HAS_USER_ACTIVITY');
    assert.equal(noteBlock.body.error.details.notes, 1);
    assert.equal(noteBlock.body.error.details.marks, 0);
    assert.equal(await Question.countDocuments({ _id: noted.id }), 1);

    // Learners cannot edit draft content, so the owner republishes while the
    // learner clears the note and switches to a favourite mark.
    await ownerAgent.patch(`/api/questions/${noted.id}`).send({ published: true }).expect(200);
    await learner.put(`/api/study/${noted.id}/note`).send({ note: '' }).expect(200);
    await learner.put(`/api/study/${noted.id}/favorite`).send({ favorite: true }).expect(200);
    await ownerAgent.patch(`/api/questions/${noted.id}`).send({ published: false }).expect(200);
    const markBlock = await ownerAgent.delete(`/api/questions/${noted.id}`).expect(409);
    assert.equal(markBlock.body.error.code, 'HAS_USER_ACTIVITY');
    assert.equal(markBlock.body.error.details.notes, 0);
    assert.equal(markBlock.body.error.details.marks, 1);

    await ownerAgent.patch(`/api/questions/${noted.id}`).send({ published: true }).expect(200);
    await learner.put(`/api/study/${noted.id}/favorite`).send({ favorite: false }).expect(200);
    await learner
      .put(`/api/study/${noted.id}/revision`)
      .send({ revisionResult: 'review' })
      .expect(200);
    await ownerAgent.patch(`/api/questions/${noted.id}`).send({ published: false }).expect(200);
    await ownerAgent.delete(`/api/questions/${noted.id}`).expect(409);
    await ownerAgent.patch(`/api/questions/${noted.id}`).send({ published: true }).expect(200);
    await learner
      .put(`/api/study/${noted.id}/revision`)
      .send({ revisionResult: '' })
      .expect(200);
    await ownerAgent.patch(`/api/questions/${noted.id}`).send({ published: false }).expect(200);
    await ownerAgent.delete(`/api/questions/${noted.id}`).expect(204);
    assert.equal(await StudyState.countDocuments({ questionId: noted.id }), 0);

    // Guest checklist marks also block deletion.
    const guest = await createGuest();
    const guestQuestion = await createPublishedQuestion('Guest marked');
    await guest.agent
      .put(`/api/study/${guestQuestion.id}/progress`)
      .send({ done: true })
      .expect(200);
    await ownerAgent
      .patch(`/api/questions/${guestQuestion.id}`)
      .send({ published: false })
      .expect(200);
    const guestBlock = await ownerAgent.delete(`/api/questions/${guestQuestion.id}`).expect(409);
    assert.equal(guestBlock.body.error.code, 'HAS_USER_ACTIVITY');
    assert.equal(guestBlock.body.error.details.guestMarks, 1);
    assert.equal(await GuestStudyState.countDocuments({ questionId: guestQuestion.id }), 1);

    await ownerAgent
      .patch(`/api/questions/${guestQuestion.id}`)
      .send({ published: true })
      .expect(200);
    await guest.agent
      .put(`/api/study/${guestQuestion.id}/progress`)
      .send({ done: false })
      .expect(200);
    await ownerAgent
      .patch(`/api/questions/${guestQuestion.id}`)
      .send({ published: false })
      .expect(200);
    await ownerAgent.delete(`/api/questions/${guestQuestion.id}`).expect(204);
    assert.equal(await GuestStudyState.countDocuments({ questionId: guestQuestion.id }), 0);
  });

  test('learner note boards block module and project deletion until cleared', async () => {
    const project = await createDraftProject();
    await publishAll(project);
    const learner = await registerLearner();

    const questionBoardPath = `/api/study/boards/sticky/${project.question.id}`;
    const moduleBoardPath = `/api/study/boards/sticky/${encodeURIComponent(
      `module:${project.module.id}`,
    )}`;
    const skillBoardPath = `/api/study/boards/side/${encodeURIComponent(
      `skill:${project.skill.id}`,
    )}`;

    await learner
      .put(questionBoardPath)
      .send({
        notes: [
          {
            id: 'learner-q',
            title: 'Question note',
            text: 'Keep this',
            color: 'default',
            pinned: false,
            updatedAt: null,
          },
        ],
      })
      .expect(200);
    await learner
      .put(moduleBoardPath)
      .send({
        notes: [
          {
            id: 'learner-m',
            title: 'Module note',
            text: 'Keep this',
            color: 'default',
            pinned: false,
            updatedAt: null,
          },
        ],
      })
      .expect(200);
    await learner
      .put(skillBoardPath)
      .send({ notes: [{ id: 'learner-s', text: 'Project note', createdAt: 1 }] })
      .expect(200);

    await ownerAgent.patch(`/api/questions/${project.question.id}`).send({ published: false }).expect(200);
    const questionBlock = await ownerAgent
      .delete(`/api/questions/${project.question.id}`)
      .expect(409);
    assert.equal(questionBlock.body.error.code, 'HAS_USER_ACTIVITY');
    assert.equal(questionBlock.body.error.details.noteBoards, 1);

    // The owner briefly republishes so the learner can clear the board; then
    // unpublishing again allows deletion.
    await ownerAgent.patch(`/api/questions/${project.question.id}`).send({ published: true }).expect(200);
    await learner.put(questionBoardPath).send({ notes: [] }).expect(200);
    await ownerAgent.patch(`/api/questions/${project.question.id}`).send({ published: false }).expect(200);
    await ownerAgent.delete(`/api/questions/${project.question.id}`).expect(204);

    await ownerAgent.patch(`/api/modules/${project.module.id}`).send({ published: false }).expect(200);
    const moduleBlock = await ownerAgent
      .delete(`/api/modules/${project.module.id}`)
      .expect(409);
    assert.equal(moduleBlock.body.error.code, 'HAS_USER_ACTIVITY');
    assert.equal(moduleBlock.body.error.details.noteBoards, 1);

    await ownerAgent.patch(`/api/modules/${project.module.id}`).send({ published: true }).expect(200);
    await learner.put(moduleBoardPath).send({ notes: [] }).expect(200);
    await ownerAgent.patch(`/api/modules/${project.module.id}`).send({ published: false }).expect(200);
    await ownerAgent.delete(`/api/modules/${project.module.id}`).expect(204);

    await ownerAgent.patch(`/api/skills/${project.skill.id}`).send({ published: false }).expect(200);
    const skillBlock = await ownerAgent
      .delete(`/api/skills/${project.skill.id}?confirm=DELETE`)
      .expect(409);
    assert.equal(skillBlock.body.error.code, 'HAS_USER_ACTIVITY');
    assert.equal(skillBlock.body.error.details.noteBoards, 1);
    assert.equal(await Skill.countDocuments({ _id: project.skill.id }), 1);

    await ownerAgent.patch(`/api/skills/${project.skill.id}`).send({ published: true }).expect(200);
    await learner.put(skillBoardPath).send({ notes: [] }).expect(200);
    await ownerAgent.patch(`/api/skills/${project.skill.id}`).send({ published: false }).expect(200);
    await ownerAgent.delete(`/api/skills/${project.skill.id}?confirm=DELETE`).expect(204);
    assert.equal(await Skill.countDocuments({ _id: project.skill.id }), 0);
  });
});

describe('Backup publish flags', () => {
  test('backup exports and restores published flags and accepts legacy backups without them', async () => {
    const { skill, module, question } = await createDraftProject();
    await ownerAgent.patch(`/api/skills/${skill.id}`).send({ published: true }).expect(200);

    const exported = await ownerAgent.get('/api/backup/export').expect(200);
    const backup = exported.body;
    assert.equal(backup.data.skills[0].published, true);
    assert.equal(backup.data.modules[0].published, false);
    assert.equal(backup.data.questions[0].published, false);

    const legacy = structuredClone(backup);
    delete legacy.data.skills[0].published;
    delete legacy.data.modules[0].published;
    delete legacy.data.questions[0].published;
    const validation = await ownerAgent.post('/api/backup/validate').send({ backup: legacy }).expect(200);
    assert.equal(validation.body.data.valid, true);

    const restored = await ownerAgent
      .post('/api/backup/restore')
      .send({ backup, confirm: 'REPLACE' })
      .expect(200);
    assert.equal(restored.body.data.restored.questions, 1);

    const restoredSkill = await Skill.findById(skill.id).lean();
    const restoredModule = await Module.findOne({ _id: module.id }).lean();
    const restoredQuestion = await Question.findById(question.id).lean();
    assert.equal(restoredSkill.published, true);
    assert.equal(restoredModule.published, false);
    assert.equal(restoredQuestion.published, false);

    const legacyRestore = await ownerAgent
      .post('/api/backup/restore')
      .send({ backup: legacy, confirm: 'REPLACE' })
      .expect(200);
    assert.equal(legacyRestore.body.data.restored.skills, 1);
    assert.equal((await Skill.findById(skill.id).lean()).published, true);
    assert.equal((await Module.findById(module.id).lean()).published, true);
    assert.equal((await Question.findById(question.id).lean()).published, true);
  });
});
