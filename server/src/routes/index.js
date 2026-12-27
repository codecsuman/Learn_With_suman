import { contentRouter } from './content.js';
import { Router } from 'express';
import { env } from '../config/env.js';
import { healthRouter } from './health.js';
import { skillsRouter } from './skills.js';
import { modulesRouter } from './modules.js';
import { questionsRouter } from './questions.js';
import { searchRouter } from './search.js';
import { promptsRouter } from './prompts.js';
import { exportsRouter } from './exports.js';
import { backupRouter } from './backup.js';
import { studyRouter } from './study.js';
import { importRouter } from './import.js';
import { authRouter } from './auth.js';
import { adminRouter } from './admin.js';
import { accountRouter } from './account.js';

export const apiRouter = Router();

apiRouter.get('/', (_req, res) => {
  res.json({
    data: {
      name: 'Learn With Suman API',
      version: env.version,
      endpoints: [
        'GET /api/health',
        'GET /api/content?q=&limit=&offset=',
        'GET /api/content/changes (SSE push refresh)',
        'GET /api/content/:id',
        'GET /api/content/report (owner only)',
        'GET /api/skills',
        'GET /api/skills/:id',
        'POST /api/skills (owner only)',
        'PATCH /api/skills/:id (owner only)',
        'PATCH /api/skills/reorder (owner only)',
        'DELETE /api/skills/:id (owner only)',
        'GET /api/modules?skillId=',
        'GET /api/modules/:id',
        'GET /api/modules/:id/content',
        'POST /api/modules (owner only)',
        'PATCH /api/modules/:id (owner only)',
        'PATCH /api/modules/reorder (owner only)',
        'DELETE /api/modules/:id (owner only)',
        'GET /api/questions?moduleId=',
        'GET /api/questions/:id',
        'GET /api/search?q=&skillId=&moduleId=&limit=&offset=',
        'GET /api/prompts?q=&tag=',
        'GET /api/exports/:scope/:id?format=pdf|docx|pptx',
        'GET /api/backup/export',
        'POST /api/backup/validate',
        'POST /api/backup/restore',
        'POST /api/study/guest/session',
        'GET /api/study/progress (owner or guest)',
        'PUT /api/study/progress/bulk (owner or guest)',
        'GET /api/study/favorites (owner or registered learner)',
        'GET /api/study/revision (owner or registered learner)',
        'GET /api/study/:questionId (owner, learner or guest)',
        'PUT /api/study/:questionId/progress (owner, learner or guest)',
        'PUT /api/study/:questionId/favorite (owner or registered learner)',
        'PUT /api/study/:questionId/note (owner or registered learner)',
        'PUT /api/study/:questionId/revision (owner or registered learner)',
        'GET /api/study/content/:contentId (owner, learner or guest)',
        'PUT /api/study/content/:contentId/progress (owner, learner or guest)',
        'PUT /api/study/content/:contentId/favorite (owner or registered learner)',
        'PUT /api/study/content/:contentId/note (owner or registered learner)',
        'PUT /api/study/content/:contentId/revision (owner or registered learner)',
        'POST /api/import/preview',
        'POST /api/import/commit',
        'POST /api/questions (owner only)',
        'PATCH /api/questions/:id (owner only)',
        'PATCH /api/questions/reorder (owner only)',
        'DELETE /api/questions/:id (owner only)',
        'POST /api/auth/login',
        'POST /api/auth/register',
        'GET /api/auth/me',
        'POST /api/auth/logout',
        'GET /api/study/boards/:kind/:topicId (owner or registered learner)',
        'PUT /api/study/boards/:kind/:topicId (owner or registered learner)',
        'GET /api/admin/stats (owner only)',
        'GET /api/admin/system (owner only)',
        'GET /api/admin/guests (owner only)',
        'DELETE /api/admin/guests/:guestId/progress (owner only)',
        'GET /api/admin/users (owner only)',
        'GET /api/admin/users/:userId/study (owner only)',
      ],
      writes:
        'Content and admin writes require the owner session. A registered learner may only write their own study data (progress, favourites, notes, revision, note boards); anonymous visitors only keep guest checkbox progress.',
    },
  });
});

apiRouter.use(healthRouter);
apiRouter.use('/auth', authRouter);
apiRouter.use('/account', accountRouter);
apiRouter.use('/admin', adminRouter);
apiRouter.use('/skills', skillsRouter);
apiRouter.use('/modules', modulesRouter);
apiRouter.use('/questions', questionsRouter);
apiRouter.use('/search', searchRouter);
apiRouter.use('/prompts', promptsRouter);
apiRouter.use('/exports', exportsRouter);
apiRouter.use('/backup', backupRouter);
apiRouter.use('/study', studyRouter);
apiRouter.use('/import', importRouter);

apiRouter.use('/content', contentRouter);
