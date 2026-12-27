import { badRequest } from '../utils/httpError.js';
import { loadExportContent } from '../services/export/contentLoader.js';
import { renderDocx } from '../services/export/docxRenderer.js';
import { renderPdf } from '../services/export/pdfRenderer.js';
import { renderPptx } from '../services/export/pptxRenderer.js';

export const EXPORT_FORMATS = ['pdf', 'docx', 'pptx'];

const FORMAT_META = {
  pdf: {
    mime: 'application/pdf',
    extension: 'pdf',
    render: renderPdf,
  },
  docx: {
    mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    extension: 'docx',
    render: renderDocx,
  },
  pptx: {
    mime: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    extension: 'pptx',
    render: renderPptx,
  },
};

function slug(value) {
  return String(value ?? '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

function filenameFor(scope, content, extension) {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const title = slug(content.title) || slug(content.subtitle) || scope;
  return `learn-with-suman-${scope}-${title}-${date}.${extension}`;
}

/** GET /api/exports/:scope/:id?format=pdf|docx|pptx — public, read only. */
export async function exportContent(req, res) {
  const scope = String(req.params.scope ?? '').toLowerCase();
  const format = String(req.query.format ?? '').toLowerCase();

  if (!FORMAT_META[format]) {
    throw badRequest(
      'UNSUPPORTED_FORMAT',
      `Format must be one of: ${EXPORT_FORMATS.join(', ')}.`,
    );
  }

  const content = await loadExportContent(scope, req.params.id, { owner: Boolean(req.owner) });
  const meta = FORMAT_META[format];
  const buffer = await meta.render(content);

  if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
    throw new Error(`The ${format.toUpperCase()} renderer returned an empty file.`);
  }

  res.setHeader('Content-Type', meta.mime);
  res.setHeader('Content-Disposition', `attachment; filename="${filenameFor(scope, content, meta.extension)}"`);
  res.setHeader('Content-Length', String(buffer.length));
  res.setHeader('Cache-Control', 'no-store');
  res.send(buffer);
}
