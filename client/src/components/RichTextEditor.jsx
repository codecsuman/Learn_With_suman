import { useState } from 'react';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import Table from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableCell from '@tiptap/extension-table-cell';
import TableHeader from '@tiptap/extension-table-header';
import Placeholder from '@tiptap/extension-placeholder';
import { marked } from 'marked';
import {
  Bold,
  Code2,
  Heading2,
  Heading3,
  Image as ImageIcon,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  Quote,
  Redo2,
  RemoveFormatting,
  Strikethrough,
  Table2,
  Underline as UnderlineIcon,
  Undo2,
  X,
} from 'lucide-react';
import Button from './Button.jsx';
import { sanitizeAnswer } from './AnswerRenderer.jsx';

function ToolButton({ label, active = false, disabled = false, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={active || undefined}
      disabled={disabled}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
      className={[
        'grid h-8 w-8 place-items-center rounded-md transition disabled:opacity-40',
        active
          ? 'bg-accent-soft text-accent'
          : 'text-muted hover:bg-surface-2 hover:text-ink',
      ].join(' ')}
    >
      {children}
    </button>
  );
}

function Divider() {
  return <span aria-hidden="true" className="mx-1 h-5 w-px bg-line" />;
}

/**
 * TipTap editor with the toolbar the phase contract asks for.
 * Output is HTML; the server sanitises it again before storing.
 */
export default function RichTextEditor({ initialHtml = '', onChange, disabled = false }) {
  const [markdownOpen, setMarkdownOpen] = useState(false);
  const [markdownText, setMarkdownText] = useState('');
  const [markdownError, setMarkdownError] = useState(null);

  const editor = useEditor({
    editable: !disabled,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3, 4] },
        codeBlock: { HTMLAttributes: { spellcheck: 'false' } },
      }),
      Underline,
      Link.configure({
        openOnClick: false,
        autolink: true,
        HTMLAttributes: { rel: 'noopener noreferrer nofollow', target: '_blank' },
      }),
      Image.configure({ inline: false, allowBase64: true }),
      Table.configure({ resizable: false }),
      TableRow,
      TableHeader,
      TableCell,
      Placeholder.configure({ placeholder: 'Paste or write the answer, or use Paste Markdown…' }),
    ],
    content: initialHtml || '<p></p>',
    editorProps: {
      attributes: {
        class: 'prose-answer tiptap min-h-[280px] px-4 py-3 focus:outline-none',
      },
    },
    onUpdate({ editor: instance }) {
      onChange(instance.getHTML());
    },
  });

  if (!editor) {
    return <div className="h-[340px] animate-pulse rounded-lg border border-line bg-surface-2" />;
  }

  const setLink = () => {
    const previous = editor.getAttributes('link').href ?? '';
    const href = window.prompt('Link URL (https://, mailto: or /path)', previous || 'https://');
    if (href === null) return;
    if (!href.trim()) {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href: href.trim() }).run();
  };

  const addImage = () => {
    const src = window.prompt('Image URL', 'https://');
    if (src && src.trim()) editor.chain().focus().setImage({ src: src.trim() }).run();
  };

  const insertMarkdown = () => {
    if (!markdownText.trim()) {
      setMarkdownError('Paste some Markdown first.');
      return;
    }
    // Sanitise before it reaches the editor schema; the server sanitises again on save.
    const html = sanitizeAnswer(marked.parse(markdownText, { gfm: true, breaks: false }));
    if (!html.trim()) {
      setMarkdownError('That Markdown did not produce any content.');
      return;
    }
    editor.chain().focus().insertContent(html).run();
    setMarkdownOpen(false);
    setMarkdownText('');
    setMarkdownError(null);
  };

  return (
    <div className="rounded-lg border border-line bg-surface">
      <div
        role="toolbar"
        aria-label="Formatting"
        aria-controls="rich-text-editor"
        className="flex flex-wrap items-center gap-0.5 border-b border-line px-2 py-1.5"
      >
        <ToolButton label="Heading 2" active={editor.isActive('heading', { level: 2 })} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>
          <Heading2 size={16} aria-hidden="true" />
        </ToolButton>
        <ToolButton label="Heading 3" active={editor.isActive('heading', { level: 3 })} onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}>
          <Heading3 size={16} aria-hidden="true" />
        </ToolButton>

        <Divider />

        <ToolButton label="Bold" active={editor.isActive('bold')} onClick={() => editor.chain().focus().toggleBold().run()}>
          <Bold size={16} aria-hidden="true" />
        </ToolButton>
        <ToolButton label="Italic" active={editor.isActive('italic')} onClick={() => editor.chain().focus().toggleItalic().run()}>
          <Italic size={16} aria-hidden="true" />
        </ToolButton>
        <ToolButton label="Underline" active={editor.isActive('underline')} onClick={() => editor.chain().focus().toggleUnderline().run()}>
          <UnderlineIcon size={16} aria-hidden="true" />
        </ToolButton>
        <ToolButton label="Strikethrough" active={editor.isActive('strike')} onClick={() => editor.chain().focus().toggleStrike().run()}>
          <Strikethrough size={16} aria-hidden="true" />
        </ToolButton>

        <Divider />

        <ToolButton label="Bullet list" active={editor.isActive('bulletList')} onClick={() => editor.chain().focus().toggleBulletList().run()}>
          <List size={16} aria-hidden="true" />
        </ToolButton>
        <ToolButton label="Numbered list" active={editor.isActive('orderedList')} onClick={() => editor.chain().focus().toggleOrderedList().run()}>
          <ListOrdered size={16} aria-hidden="true" />
        </ToolButton>
        <ToolButton label="Blockquote" active={editor.isActive('blockquote')} onClick={() => editor.chain().focus().toggleBlockquote().run()}>
          <Quote size={16} aria-hidden="true" />
        </ToolButton>
        <ToolButton label="Code block" active={editor.isActive('codeBlock')} onClick={() => editor.chain().focus().toggleCodeBlock().run()}>
          <Code2 size={16} aria-hidden="true" />
        </ToolButton>

        <Divider />

        <ToolButton label="Link" active={editor.isActive('link')} onClick={setLink}>
          <Link2 size={16} aria-hidden="true" />
        </ToolButton>
        <ToolButton label="Image" onClick={addImage}>
          <ImageIcon size={16} aria-hidden="true" />
        </ToolButton>
        <ToolButton label="Insert table" onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}>
          <Table2 size={16} aria-hidden="true" />
        </ToolButton>
        <ToolButton label="Divider" onClick={() => editor.chain().focus().setHorizontalRule().run()}>
          <Minus size={16} aria-hidden="true" />
        </ToolButton>

        <Divider />

        <ToolButton label="Undo" disabled={!editor.can().undo()} onClick={() => editor.chain().focus().undo().run()}>
          <Undo2 size={16} aria-hidden="true" />
        </ToolButton>
        <ToolButton label="Redo" disabled={!editor.can().redo()} onClick={() => editor.chain().focus().redo().run()}>
          <Redo2 size={16} aria-hidden="true" />
        </ToolButton>
        <ToolButton
          label="Clear formatting"
          onClick={() => editor.chain().focus().unsetAllMarks().clearNodes().run()}
        >
          <RemoveFormatting size={16} aria-hidden="true" />
        </ToolButton>

        <span className="ml-auto">
          <Button variant="ghost" size="sm" onClick={() => setMarkdownOpen(true)}>
            Paste Markdown
          </Button>
        </span>
      </div>

      <div id="rich-text-editor" aria-label="Answer editor">
        <EditorContent editor={editor} />
      </div>

      {editor.isActive('table') && (
        <div className="flex flex-wrap gap-1 border-t border-line px-2 py-1.5 text-xs">
          <button type="button" className="rounded px-2 py-1 text-muted hover:bg-surface-2 hover:text-ink" onClick={() => editor.chain().focus().addColumnAfter().run()}>
            Add column
          </button>
          <button type="button" className="rounded px-2 py-1 text-muted hover:bg-surface-2 hover:text-ink" onClick={() => editor.chain().focus().addRowAfter().run()}>
            Add row
          </button>
          <button type="button" className="rounded px-2 py-1 text-muted hover:bg-surface-2 hover:text-ink" onClick={() => editor.chain().focus().deleteRow().run()}>
            Delete row
          </button>
          <button type="button" className="rounded px-2 py-1 text-muted hover:bg-surface-2 hover:text-ink" onClick={() => editor.chain().focus().deleteColumn().run()}>
            Delete column
          </button>
          <button type="button" className="rounded px-2 py-1 text-danger hover:bg-danger/10" onClick={() => editor.chain().focus().deleteTable().run()}>
            Delete table
          </button>
        </div>
      )}

      {markdownOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center px-4">
          <button
            type="button"
            aria-label="Close Markdown dialog"
            className="absolute inset-0 cursor-default bg-slate-950/50"
            onClick={() => setMarkdownOpen(false)}
          />
          <div role="dialog" aria-modal="true" aria-labelledby="markdown-title" className="relative w-full max-w-2xl rounded-card border border-line bg-surface p-5 shadow-lift">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 id="markdown-title" className="text-base font-semibold text-ink">
                  Paste Markdown
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Convert Markdown (headings, lists, tables, fenced code) into formatted content.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMarkdownOpen(false)}
                aria-label="Close Markdown dialog"
                className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-ink"
              >
                <X size={17} aria-hidden="true" />
              </button>
            </div>

            <textarea
              value={markdownText}
              onChange={(event) => {
                setMarkdownText(event.target.value);
                setMarkdownError(null);
              }}
              rows={12}
              autoFocus
              spellCheck={false}
              placeholder={'## Heading\n\n- point one\n\n```java\nclass A {}\n```'}
              className="mt-3 w-full resize-y rounded-lg border border-line bg-bg px-3 py-2 font-mono text-xs text-ink focus:border-accent focus:outline-none"
            />

            {markdownError && (
              <p role="alert" className="mt-2 text-sm text-danger">
                {markdownError}
              </p>
            )}

            <div className="mt-4 flex justify-end gap-2">
              <Button variant="secondary" size="sm" onClick={() => setMarkdownOpen(false)}>
                Cancel
              </Button>
              <Button size="sm" onClick={insertMarkdown}>
                Convert and insert
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
