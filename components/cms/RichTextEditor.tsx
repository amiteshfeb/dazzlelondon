'use client';

import Link from '@tiptap/extension-link';
import Underline from '@tiptap/extension-underline';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { useEffect } from 'react';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  mode?: 'paragraph' | 'list';
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function toInitialHtml(value: string, mode: 'paragraph' | 'list'): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (/<[a-z][\s\S]*>/i.test(trimmed)) return trimmed;
  if (mode === 'list') {
    const items = trimmed
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => `<li>${escapeHtml(line)}</li>`)
      .join('');
    return items ? `<ul>${items}</ul>` : '';
  }
  return trimmed
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p>${escapeHtml(p).replace(/\n/g, '<br/>')}</p>`)
    .join('');
}

function htmlToPlainOutput(html: string, mode: 'paragraph' | 'list'): string {
  if (typeof document === 'undefined') return html;
  const div = document.createElement('div');
  div.innerHTML = html;
  const blocks = Array.from(div.querySelectorAll('p, li, h2, h3, h4, h5, h6'));
  if (blocks.length > 0) {
    return blocks
      .map((el) => (el.textContent || '').trim())
      .filter(Boolean)
      .join(mode === 'list' ? '\n' : '\n\n');
  }
  return (div.innerText || div.textContent || '').trim();
}

export function RichTextEditor({
  value,
  onChange,
  mode = 'paragraph',
}: RichTextEditorProps) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [2, 3, 4, 5, 6],
        },
      }),
      Underline,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          rel: 'noopener noreferrer',
          target: '_blank',
        },
      }),
    ],
    content: toInitialHtml(value, mode),
    editorProps: {
      attributes: {
        class: 'cms-rte-body',
      },
    },
    onUpdate: ({ editor: activeEditor }) => {
      onChange(htmlToPlainOutput(activeEditor.getHTML(), mode));
    },
  });

  useEffect(() => {
    if (!editor) return;
    const current = htmlToPlainOutput(editor.getHTML(), mode);
    if (value.trim() !== current.trim()) {
      editor.commands.setContent(toInitialHtml(value, mode), { emitUpdate: false });
    }
  }, [editor, value, mode]);

  if (!editor) {
    return (
      <div className="cms-rte">
        <div className="cms-rte-body" />
      </div>
    );
  }

  function handleSetLink() {
    if (!editor) return;
    const previousUrl = editor.getAttributes('link').href as string | undefined;
    const url = window.prompt('Enter URL', previousUrl || 'https://');
    if (url === null) return;
    if (url.trim() === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }
    editor
      .chain()
      .focus()
      .extendMarkRange('link')
      .setLink({ href: url.trim() })
      .run();
  }

  const activeHeading =
    ([2, 3, 4, 5, 6] as const).find((lvl) =>
      editor.isActive('heading', { level: lvl })
    ) ?? 0;

  return (
    <div className="cms-rte">
      <div className="cms-rte-toolbar" role="toolbar" aria-label="Rich text toolbar">
        <select
          className="cms-rte-select"
          aria-label="Text style"
          value={activeHeading}
          onChange={(e) => {
            const lvl = Number(e.target.value);
            if (lvl === 0) {
              editor.chain().focus().setParagraph().run();
            } else {
              editor
                .chain()
                .focus()
                .toggleHeading({ level: lvl as 2 | 3 | 4 | 5 | 6 })
                .run();
            }
          }}
        >
          <option value={0}>Paragraph</option>
          <option value={2}>Heading 2</option>
          <option value={3}>Heading 3</option>
          <option value={4}>Heading 4</option>
          <option value={5}>Heading 5</option>
          <option value={6}>Heading 6</option>
        </select>

        <span className="cms-rte-sep" aria-hidden="true" />

        <button
          type="button"
          className={editor.isActive('bold') ? 'cms-rte-btn active' : 'cms-rte-btn'}
          onClick={() => editor.chain().focus().toggleBold().run()}
          title="Bold"
        >
          <strong>B</strong>
        </button>
        <button
          type="button"
          className={editor.isActive('italic') ? 'cms-rte-btn active' : 'cms-rte-btn'}
          onClick={() => editor.chain().focus().toggleItalic().run()}
          title="Italic"
        >
          <em>I</em>
        </button>
        <button
          type="button"
          className={editor.isActive('underline') ? 'cms-rte-btn active' : 'cms-rte-btn'}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          title="Underline"
        >
          <u>U</u>
        </button>
        <button
          type="button"
          className={editor.isActive('strike') ? 'cms-rte-btn active' : 'cms-rte-btn'}
          onClick={() => editor.chain().focus().toggleStrike().run()}
          title="Strikethrough"
        >
          <s>S</s>
        </button>

        <span className="cms-rte-sep" aria-hidden="true" />

        <button
          type="button"
          className={editor.isActive('bulletList') ? 'cms-rte-btn active' : 'cms-rte-btn'}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          title="Bullet list"
        >
          • List
        </button>
        <button
          type="button"
          className={editor.isActive('orderedList') ? 'cms-rte-btn active' : 'cms-rte-btn'}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          title="Numbered list"
        >
          1. List
        </button>
        <button
          type="button"
          className={editor.isActive('blockquote') ? 'cms-rte-btn active' : 'cms-rte-btn'}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          title="Blockquote"
        >
          &ldquo;&rdquo; Quote
        </button>
        <button
          type="button"
          className={editor.isActive('link') ? 'cms-rte-btn active' : 'cms-rte-btn'}
          onClick={handleSetLink}
          title="Insert link"
        >
          Link
        </button>

        <span className="cms-rte-sep" aria-hidden="true" />

        <button
          type="button"
          className="cms-rte-btn"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
          title="Undo"
        >
          ↩
        </button>
        <button
          type="button"
          className="cms-rte-btn"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
          title="Redo"
        >
          ↪
        </button>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
