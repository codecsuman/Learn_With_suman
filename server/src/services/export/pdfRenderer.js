import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
import PDFDocument from 'pdfkit';
import { htmlToBlocks, runsToText } from './htmlBlocks.js';

const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const BROWSER_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);

export function findBrowser() {
  return BROWSER_CANDIDATES.find((candidate) => {
    try {
      return fs.existsSync(candidate);
    } catch {
      return false;
    }
  });
}

/** Remote images stay out of exports; a visible note replaces them. */
function offlineImages(html) {
  return String(html ?? '').replace(/<img\b[^>]*>/gi, (tag) => {
    if (/src=["']data:/i.test(tag)) return tag;
    const alt = /alt=["']([^"']*)["']/i.exec(tag)?.[1] ?? '';
    return `<span class="image-note">[Image omitted from this export${alt ? `: ${escapeHtml(alt)}` : ''}]</span>`;
  });
}

export function buildPdfHtml(content) {
  const sections = content.sections
    .map((section) => {
      const heading = section.title ? `<h2 class="section-title">${escapeHtml(section.title)}</h2>` : '';
      const questions = section.questions
        .map(
          (question, index) => `
          <article class="question">
            <h3><span class="qnum">${index + 1}.</span> ${escapeHtml(question.title)}</h3>
            <p class="meta">${[
              question.tags.length ? question.tags.map((tag) => `#${escapeHtml(tag)}`).join(' ') : '',
              question.updatedAt
                ? `Updated ${escapeHtml(new Date(question.updatedAt).toLocaleDateString('en-GB'))}`
                : '',
            ]
              .filter(Boolean)
              .join(' &nbsp;·&nbsp; ')}</p>
            <div class="answer">${offlineImages(question.answer) || '<p class="muted">This item has no answer content.</p>'}</div>
          </article>`,
        )
        .join('');
      return `<section class="section">${heading}${questions || '<p class="muted">No saved items in this section.</p>'}</section>`;
    })
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${escapeHtml(content.title)}</title>
<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  body { margin: 0; color: #111827; font: 12px/1.6 -apple-system, "Segoe UI", Roboto, Arial, sans-serif; }
  .doc { padding: 18mm 16mm 16mm; }
  .eyebrow { margin: 0 0 4px; color: #2563eb; font-size: 10px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
  h1 { margin: 0; font-size: 25px; line-height: 1.25; }
  .subtitle { margin: 5px 0 0; color: #6b7280; font-size: 13px; }
  .generated { margin: 4px 0 0; color: #9ca3af; font-size: 10px; }
  .rule { margin: 14px 0 18px; border: 0; border-top: 2px solid #e5e7eb; }
  .section { margin-top: 10px; }
  .section-title { margin: 0 0 12px; padding-bottom: 6px; border-bottom: 1px solid #d1d5db; color: #1e3a8a; font-size: 19px; }
  .question { break-inside: auto; margin: 0 0 18px; }
  .question + .question { border-top: 1px solid #e5e7eb; padding-top: 16px; }
  .question h3 { margin: 0 0 2px; font-size: 15px; line-height: 1.4; }
  .qnum { color: #2563eb; }
  .meta { margin: 0 0 9px; color: #6b7280; font-size: 9.5px; }
  .answer h1, .answer h2, .answer h3, .answer h4 { margin: 14px 0 6px; line-height: 1.35; }
  .answer h1 { font-size: 17px; } .answer h2 { font-size: 15px; } .answer h3 { font-size: 13.5px; } .answer h4 { font-size: 12.5px; }
  .answer p { margin: 6px 0; }
  .answer ul, .answer ol { margin: 6px 0; padding-left: 20px; }
  .answer li { margin: 2px 0; }
  .answer blockquote { margin: 8px 0; padding: 6px 10px; border-left: 3px solid #bfdbfe; background: #eff6ff; color: #1f2937; }
  .answer pre { margin: 8px 0; padding: 8px 10px; border: 1px solid #e5e7eb; border-radius: 4px; background: #f8fafc; white-space: pre-wrap; word-break: break-word; font: 10px/1.5 Consolas, "Courier New", monospace; }
  .answer code { padding: 1px 3px; border-radius: 3px; background: #f1f5f9; font: 10.5px Consolas, "Courier New", monospace; }
  .answer pre code { padding: 0; background: none; }
  .answer table { width: 100%; margin: 8px 0; border-collapse: collapse; font-size: 10px; }
  .answer th, .answer td { border: 1px solid #d1d5db; padding: 4px 6px; text-align: left; vertical-align: top; }
  .answer th { background: #f3f4f6; }
  .answer img { max-width: 100%; height: auto; }
  .answer a { color: #1d4ed8; text-decoration: underline; word-break: break-word; }
  .image-note { color: #6b7280; font-style: italic; }
  .muted { color: #6b7280; font-style: italic; }
  .question { page-break-inside: auto; }
  .question + .question { page-break-before: auto; }
  .section + .section { page-break-before: always; }
  footer { margin-top: 18px; padding-top: 6px; border-top: 1px solid #e5e7eb; color: #9ca3af; font-size: 9px; }
</style>
</head>
<body>
  <main class="doc">
    <p class="eyebrow">Learn With Suman</p>
    <h1>${escapeHtml(content.title)}</h1>
    ${content.subtitle ? `<p class="subtitle">${escapeHtml(content.subtitle)}</p>` : ''}
    <p class="generated">Exported ${escapeHtml(new Date(content.generatedAt).toLocaleString('en-GB'))}</p>
    <hr class="rule">
    ${sections}
    <footer>Personal LMS export · answers rendered from the sanitised stored content.</footer>
  </main>
</body>
</html>`;
}

async function renderWithBrowser(content) {
  const executablePath = findBrowser();
  if (!executablePath) throw new Error('No local Chromium browser found for PDF export.');

  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu', '--font-render-hinting=none'],
  });

  try {
    const page = await browser.newPage();
    await page.setRequestInterception(true);
    page.on('request', (request) => {
      const url = request.url();
      if (/^(data:|about:|blob:)/i.test(url)) request.continue();
      else request.abort();
    });

    await page.setContent(buildPdfHtml(content), { waitUntil: 'load' });
    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: { top: '0mm', right: '0mm', bottom: '0mm', left: '0mm' },
    });
    return Buffer.from(pdf);
  } finally {
    await browser.close().catch(() => {});
  }
}

function renderWithPdfKit(content) {
  const doc = new PDFDocument({
    size: 'A4',
    margins: { top: 50, right: 50, bottom: 50, left: 50 },
    info: { Title: content.title, Author: 'Learn With Suman', Subject: content.subtitle ?? '' },
  });

  const chunks = [];
  doc.on('data', (chunk) => chunks.push(chunk));
  const finished = new Promise((resolve, reject) => {
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);
  });

  const ensureSpace = (height = 60) => {
    if (doc.y + height > doc.page.height - doc.page.margins.bottom) doc.addPage();
  };

  doc.font('Helvetica-Bold').fontSize(9).fillColor('#2563eb').text('LEARN WITH SUMAN');
  doc.moveDown(0.25);
  doc.font('Helvetica-Bold').fontSize(20).fillColor('#111827').text(content.title);
  if (content.subtitle) {
    doc.moveDown(0.15);
    doc.font('Helvetica').fontSize(10).fillColor('#6b7280').text(content.subtitle);
  }
  doc.moveDown(0.15);
  doc.font('Helvetica').fontSize(8).fillColor('#9ca3af').text(
    `Exported ${new Date(content.generatedAt).toLocaleString('en-GB')}`,
  );
  doc.moveDown(1);

  for (const section of content.sections) {
    if (section.title) {
      ensureSpace(80);
      doc.font('Helvetica-Bold').fontSize(15).fillColor('#1e3a8a').text(section.title);
      doc.moveDown(0.4);
    }

    section.questions.forEach((question, index) => {
      ensureSpace(100);
      doc.font('Helvetica-Bold').fontSize(12).fillColor('#111827').text(`${index + 1}. ${question.title}`);
      doc.moveDown(0.15);
      const meta = [
        question.tags.length ? question.tags.map((tag) => `#${tag}`).join(' ') : '',
        question.updatedAt ? `Updated ${new Date(question.updatedAt).toLocaleDateString('en-GB')}` : '',
      ]
        .filter(Boolean)
        .join('  ·  ');
      if (meta) {
        doc.font('Helvetica').fontSize(8).fillColor('#6b7280').text(meta);
        doc.moveDown(0.2);
      }

      const blocks = htmlToBlocks(question.answer);
      if (blocks.length === 0) {
        doc.font('Helvetica-Oblique').fontSize(10).fillColor('#6b7280').text('This item has no answer content.');
      }

      for (const block of blocks) {
        if (block.type === 'heading') {
          ensureSpace(50);
          doc.font('Helvetica-Bold').fontSize(11).fillColor('#111827').text(runsToText(block.runs));
          doc.moveDown(0.2);
        } else if (block.type === 'paragraph') {
          doc.font('Helvetica').fontSize(10).fillColor('#1f2937').text(runsToText(block.runs), {
            lineGap: 2,
          });
          doc.moveDown(0.25);
        } else if (block.type === 'quote') {
          doc.font('Helvetica-Oblique').fontSize(10).fillColor('#374151').text(runsToText(block.runs), {
            indent: 12,
          });
          doc.moveDown(0.25);
        } else if (block.type === 'list') {
          block.items.forEach((item, itemIndex) => {
            const bullet = block.ordered ? `${itemIndex + 1}.` : '•';
            doc
              .font('Helvetica')
              .fontSize(10)
              .fillColor('#1f2937')
              .text(`${bullet} ${runsToText(item.runs)}`, { indent: 12 + item.level * 12 });
          });
          doc.moveDown(0.25);
        } else if (block.type === 'code') {
          ensureSpace(50);
          doc.font('Courier').fontSize(8).fillColor('#1f2937').text(block.text, {
            indent: 8,
            lineGap: 1,
          });
          doc.moveDown(0.25);
        } else if (block.type === 'table') {
          for (const row of block.rows) {
            doc
              .font('Helvetica')
              .fontSize(8.5)
              .fillColor('#1f2937')
              .text(row.map((cell) => runsToText(cell)).join('  |  '));
          }
          doc.moveDown(0.25);
        } else if (block.type === 'image') {
          doc
            .font('Helvetica-Oblique')
            .fontSize(9)
            .fillColor('#6b7280')
            .text(`[Image omitted from this export${block.alt ? `: ${block.alt}` : ''}]`);
          doc.moveDown(0.2);
        } else if (block.type === 'rule') {
          doc.moveTo(50, doc.y).lineTo(doc.page.width - 50, doc.y).strokeColor('#d1d5db').stroke();
          doc.moveDown(0.4);
        }
      }

      doc.moveDown(0.5);
      if (index < section.questions.length - 1) {
        ensureSpace(20);
        doc
          .moveTo(50, doc.y)
          .lineTo(doc.page.width - 50, doc.y)
          .strokeColor('#e5e7eb')
          .stroke();
        doc.moveDown(0.7);
      }
    });
  }

  doc.end();
  return finished;
}

export async function renderPdf(content) {
  try {
    return await renderWithBrowser(content);
  } catch {
    return renderWithPdfKit(content);
  }
}
