import {
  AlignmentType,
  BorderStyle,
  Document,
  HeadingLevel,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  UnderlineType,
  WidthType,
} from 'docx';
import { htmlToBlocks, runsToText } from './htmlBlocks.js';

const HEADING_LEVELS = [
  HeadingLevel.HEADING_3,
  HeadingLevel.HEADING_3,
  HeadingLevel.HEADING_4,
  HeadingLevel.HEADING_5,
  HeadingLevel.HEADING_6,
  HeadingLevel.HEADING_6,
];

function textRuns(runs, { small = false } = {}) {
  const output = [];
  for (const run of runs) {
    const pieces = String(run.text ?? '').split('\n');
    pieces.forEach((piece, index) => {
      if (index > 0) output.push(new TextRun({ break: 1 }));
      if (!piece) return;
      output.push(
        new TextRun({
          text: piece,
          bold: Boolean(run.bold),
          italics: Boolean(run.italic),
          strike: Boolean(run.strike),
          underline: run.underline ? { type: UnderlineType.SINGLE } : undefined,
          font: run.code ? 'Consolas' : undefined,
          size: run.code ? 18 : small ? 18 : 22,
          color: run.code ? '374151' : small ? '6B7280' : undefined,
        }),
      );
    });
  }
  return output.length ? output : [new TextRun({ text: '' })];
}

function tableFromBlock(block) {
  const rows = block.rows.map(
    (row) =>
      new TableRow({
        children: row.map(
          (cell) =>
            new TableCell({
              children: [
                new Paragraph({
                  children: textRuns(cell, { small: true }),
                  spacing: { after: 0 },
                }),
              ],
            }),
        ),
      }),
  );

  return new Table({
    rows,
    width: { size: 100, type: WidthType.PERCENTAGE },
  });
}

function blockChildren(blocks) {
  const children = [];

  for (const block of blocks) {
    if (block.type === 'heading') {
      children.push(
        new Paragraph({
          heading: HEADING_LEVELS[Math.min(5, Math.max(0, block.level - 1))],
          children: textRuns(block.runs),
          spacing: { before: 240, after: 100 },
        }),
      );
    } else if (block.type === 'paragraph') {
      children.push(new Paragraph({ children: textRuns(block.runs), spacing: { after: 120 } }));
    } else if (block.type === 'quote') {
      children.push(
        new Paragraph({
          children: textRuns(block.runs),
          indent: { left: 480 },
          spacing: { after: 120 },
        }),
      );
    } else if (block.type === 'list') {
      block.items.forEach((item, index) => {
        children.push(
          new Paragraph({
            children: textRuns([
              ...(block.ordered ? [{ text: `${index + 1}. ` }] : []),
              ...item.runs,
            ]),
            bullet: block.ordered ? undefined : { level: Math.min(4, item.level) },
            indent: block.ordered ? { left: 360 + item.level * 360 } : undefined,
            spacing: { after: 40 },
          }),
        );
      });
    } else if (block.type === 'code') {
      for (const line of block.text.split('\n')) {
        children.push(
          new Paragraph({
            children: [
              new TextRun({
                text: line || ' ',
                font: 'Consolas',
                size: 18,
                color: '1F2937',
              }),
            ],
            shading: { fill: 'F3F4F6' },
            spacing: { after: 0 },
            indent: { left: 240, right: 240 },
          }),
        );
      }
      children.push(new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: '' })] }));
    } else if (block.type === 'table') {
      children.push(tableFromBlock(block));
      children.push(new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: '' })] }));
    } else if (block.type === 'image') {
      children.push(
        new Paragraph({
          children: [
            new TextRun({
              text: `[Image omitted from this export${block.alt ? `: ${block.alt}` : ''}]`,
              italics: true,
              color: '6B7280',
            }),
          ],
          spacing: { after: 120 },
        }),
      );
    } else if (block.type === 'rule') {
      children.push(
        new Paragraph({
          border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: 'D1D5DB' } },
          children: [new TextRun({ text: '' })],
          spacing: { after: 160 },
        }),
      );
    }
  }

  return children;
}

export async function renderDocx(content) {
  const children = [
    new Paragraph({
      children: [
        new TextRun({
          text: 'Learn With Suman',
          bold: true,
          color: '2563EB',
          size: 20,
          allCaps: true,
        }),
      ],
      spacing: { after: 80 },
    }),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      children: [new TextRun({ text: content.title })],
      spacing: { after: 80 },
    }),
  ];

  if (content.subtitle) {
    children.push(
      new Paragraph({
        children: [new TextRun({ text: content.subtitle, color: '6B7280' })],
        spacing: { after: 60 },
      }),
    );
  }

  children.push(
    new Paragraph({
      children: [
        new TextRun({
          text: `Exported ${new Date(content.generatedAt).toLocaleString('en-GB')}`,
          color: '9CA3AF',
          size: 18,
        }),
      ],
      spacing: { after: 300 },
    }),
  );

  content.sections.forEach((section, sectionIndex) => {
    if (section.title) {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_2,
          children: [new TextRun({ text: section.title })],
          spacing: { before: sectionIndex === 0 ? 0 : 360, after: 140 },
          pageBreakBefore: sectionIndex > 0,
        }),
      );
    }

    section.questions.forEach((question, questionIndex) => {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_3,
          children: [new TextRun({ text: `${questionIndex + 1}. ${question.title}` })],
          spacing: { before: 260, after: 80 },
          keepNext: true,
        }),
      );

      const meta = [
        question.tags.length ? question.tags.map((tag) => `#${tag}`).join(' ') : '',
        question.updatedAt ? `Updated ${new Date(question.updatedAt).toLocaleDateString('en-GB')}` : '',
      ]
        .filter(Boolean)
        .join('  ·  ');

      if (meta) {
        children.push(
          new Paragraph({
            children: [new TextRun({ text: meta, color: '6B7280', size: 18 })],
            spacing: { after: 120 },
          }),
        );
      }

      const blocks = htmlToBlocks(question.answer);
      if (blocks.length === 0) {
        children.push(
          new Paragraph({
            children: [new TextRun({ text: 'This item has no answer content.', italics: true, color: '6B7280' })],
          }),
        );
      } else {
        children.push(...blockChildren(blocks));
      }
    });
  });

  if (content.sections.every((section) => section.questions.length === 0)) {
    children.push(
      new Paragraph({
        children: [new TextRun({ text: 'No saved items in this export.', italics: true, color: '6B7280' })],
      }),
    );
  }

  const doc = new Document({
    creator: 'Learn With Suman',
    title: content.title,
    description: content.subtitle,
    sections: [
      {
        properties: {
          page: { margin: { top: 900, right: 900, bottom: 900, left: 900 } },
        },
        children,
      },
    ],
  });

  return Packer.toBuffer(doc);
}

export { runsToText };
