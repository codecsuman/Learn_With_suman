import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { requireOwner } from '../middleware/requireOwner.js';
import { contentRegistry } from '../content/contentRegistry.js';
import { buildContentTracker } from '../content/contentTracker.js';
import { getContent, getContentById } from '../services/unifiedContentService.js';
export const contentRouter = Router();
contentRouter.get('/', asyncHandler(async (req,res) => {
  let data = await getContent();
  const q = String(req.query.q ?? '').trim().toLowerCase();
  if (q) data = data.filter(e => `${e.title} ${e.description} ${(e.tags ?? []).join(' ')}`.toLowerCase().includes(q));
  res.json({ data });
}));
contentRouter.get('/report', requireOwner, asyncHandler(async (_req,res) => {
  await contentRegistry.refresh(true);
  const entities = contentRegistry.list({ owner: true });
  res.json({ data: { entities, errors: contentRegistry.errors, tracker: buildContentTracker(entities) } });
}));
contentRouter.get('/owner', requireOwner, asyncHandler(async (_req,res) => {
  res.json({ data: await getContent({ owner: true }) });
}));
contentRouter.get('/owner/:id', requireOwner, asyncHandler(async (req,res) => {
  res.json({ data: await getContentById(req.params.id, { owner: true }) });
}));
contentRouter.get('/:id', asyncHandler(async (req,res) => res.json({ data: await getContentById(req.params.id) })));
