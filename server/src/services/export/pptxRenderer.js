import PptxGenJS from 'pptxgenjs';
import { blocksToLines, htmlToBlocks } from './htmlBlocks.js';

const SLIDE_WIDTH = 13.333;
const SLIDE_HEIGHT = 7.5;
const BODY_MAX_CHARS = 1050;
const BODY_MAX_LINES = 14;

function chunkLines(lines) {
  const chunks = [];
  let current = [];
  let chars = 0;

  for (const line of lines) {
    const value = String(line ?? '');
    const nextChars = chars + value.length + 1;
    if (current.length > 0 && (current.length >= BODY_MAX_LINES || nextChars > BODY_MAX_CHARS)) {
      chunks.push(current);
      current = [];
      chars = 0;
    }
    current.push(value);
    chars += value.length + 1;
  }

  if (current.length > 0) chunks.push(current);
  return chunks.length ? chunks : [['']];
}

function questionLines(question) {
  const blocks = htmlToBlocks(question.answer);
  const lines = blocksToLines(blocks);
  if (lines.length === 0) return ['This item has no answer content.'];
  return lines;
}

function addQuestionSlides(pptx, content, question) {
  const lines = questionLines(question);
  const chunks = chunkLines(lines);
  const meta = [
    question.tags.length ? question.tags.map((tag) => `#${tag}`).join(' ') : '',
    content.subtitle,
  ]
    .filter(Boolean)
    .join('  ·  ');

  chunks.forEach((chunk, index) => {
    const slide = pptx.addSlide();
    slide.background = { color: 'FFFFFF' };

    slide.addText(
      index === 0 ? question.title : `${question.title} (continued ${index + 1}/${chunks.length})`,
      {
        x: 0.6,
        y: 0.4,
        w: SLIDE_WIDTH - 1.2,
        h: 0.9,
        fontSize: 24,
        bold: true,
        color: '111827',
        valign: 'top',
      },
    );

    if (meta) {
      slide.addText(meta, {
        x: 0.6,
        y: 1.25,
        w: SLIDE_WIDTH - 1.2,
        h: 0.35,
        fontSize: 10,
        color: '6B7280',
      });
    }

    slide.addText(chunk.join('\n'), {
      x: 0.6,
      y: 1.7,
      w: SLIDE_WIDTH - 1.2,
      h: SLIDE_HEIGHT - 2.35,
      fontSize: 15,
      color: '1F2937',
      valign: 'top',
      breakLine: false,
      fit: 'shrink',
      margin: 4,
    });

    slide.addText('Learn With Suman', {
      x: 0.6,
      y: SLIDE_HEIGHT - 0.45,
      w: 4,
      h: 0.25,
      fontSize: 9,
      color: '9CA3AF',
    });
    slide.addText(`${content.title}  ·  ${index + 1}/${chunks.length}`, {
      x: SLIDE_WIDTH - 5.6,
      y: SLIDE_HEIGHT - 0.45,
      w: 5,
      h: 0.25,
      fontSize: 9,
      color: '9CA3AF',
      align: 'right',
    });
  });
}

export async function renderPptx(content) {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.author = 'Learn With Suman';
  pptx.company = 'Learn With Suman';
  pptx.subject = content.subtitle || content.title;
  pptx.title = content.title;

  const cover = pptx.addSlide();
  cover.background = { color: '0F172A' };
  cover.addText('LEARN WITH SUMAN', {
    x: 0.8,
    y: 1.1,
    w: SLIDE_WIDTH - 1.6,
    h: 0.4,
    fontSize: 12,
    bold: true,
    color: '93C5FD',
    charSpacing: 2,
  });
  cover.addText(content.title, {
    x: 0.8,
    y: 1.7,
    w: SLIDE_WIDTH - 1.6,
    h: 1.8,
    fontSize: 34,
    bold: true,
    color: 'FFFFFF',
    valign: 'top',
  });
  if (content.subtitle) {
    cover.addText(content.subtitle, {
      x: 0.8,
      y: 3.6,
      w: SLIDE_WIDTH - 1.6,
      h: 0.6,
      fontSize: 16,
      color: 'CBD5E1',
    });
  }
  cover.addText(
    `${content.sections.reduce((sum, section) => sum + section.questions.length, 0)} items  ·  Exported ${new Date(
      content.generatedAt,
    ).toLocaleDateString('en-GB')}`,
    {
      x: 0.8,
      y: SLIDE_HEIGHT - 0.9,
      w: SLIDE_WIDTH - 1.6,
      h: 0.3,
      fontSize: 11,
      color: '94A3B8',
    },
  );

  for (const section of content.sections) {
    if (section.title) {
      const divider = pptx.addSlide();
      divider.background = { color: 'EFF6FF' };
      divider.addText(section.title, {
        x: 0.8,
        y: 2.7,
        w: SLIDE_WIDTH - 1.6,
        h: 1.3,
        fontSize: 30,
        bold: true,
        color: '1E3A8A',
        valign: 'middle',
      });
      divider.addText(`${section.questions.length} item${section.questions.length === 1 ? '' : 's'}`, {
        x: 0.8,
        y: 4.05,
        w: SLIDE_WIDTH - 1.6,
        h: 0.4,
        fontSize: 13,
        color: '3B82F6',
      });
    }

    for (const question of section.questions) addQuestionSlides(pptx, content, question);
  }

  if (content.sections.every((section) => section.questions.length === 0)) {
    const empty = pptx.addSlide();
    empty.addText('No saved items in this export.', {
      x: 0.8,
      y: 2.8,
      w: SLIDE_WIDTH - 1.6,
      h: 1,
      fontSize: 24,
      color: '6B7280',
      align: 'center',
    });
  }

  const output = await pptx.write({ outputType: 'nodebuffer' });
  return Buffer.isBuffer(output) ? output : Buffer.from(output);
}
