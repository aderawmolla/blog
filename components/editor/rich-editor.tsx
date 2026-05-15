'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight';
import Image from '@tiptap/extension-image';
import Placeholder from '@tiptap/extension-placeholder';
import { common, createLowlight } from 'lowlight';
import js from 'highlight.js/lib/languages/javascript';
import ts from 'highlight.js/lib/languages/typescript';
import python from 'highlight.js/lib/languages/python';
import rust from 'highlight.js/lib/languages/rust';
import go from 'highlight.js/lib/languages/go';
import css from 'highlight.js/lib/languages/css';
import html from 'highlight.js/lib/languages/xml';
import { uploadImageAdmin } from '@/lib/blog-actions';
import {
  Bold,
  Italic,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Code,
  Quote,
  Link as LinkIcon,
  Image as ImageIcon,
  Undo,
  Redo,
} from 'lucide-react';
import './editor.css';

const lowlight = createLowlight(common);
lowlight.register('javascript', js);
lowlight.register('typescript', ts);
lowlight.register('python', python);
lowlight.register('rust', rust);
lowlight.register('go', go);
lowlight.register('css', css);
lowlight.register('html', html);
lowlight.register('tsx', ts);
lowlight.register('jsx', js);

interface RichEditorProps {
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
}

export default function RichEditor({
  content,
  onChange,
  placeholder = 'Write something amazing...',
}: RichEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        codeBlock: false,
        history: true,
      }),
      CodeBlockLowlight.configure({
        lowlight,
        defaultLanguage: 'javascript',
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-primary underline cursor-pointer',
        },
      }),
      Image.configure({
        allowBase64: true,
        HTMLAttributes: {
          class: 'rounded-xl border border-border my-4 shadow-lg max-w-full h-auto',
        },
      }),
      Placeholder.configure({
        placeholder,
      }),
    ],
    content,
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'prose prose-sm dark:prose-invert focus:outline-none min-h-[400px] max-w-none',
      },
    },
  });

  if (!editor) {
    return null;
  }

  const toggleLink = () => {
    const url = window.prompt('Enter URL:');
    if (url) {
      editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
    }
  };

  const addImage = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = async () => {
      if (input.files?.length) {
        const file = input.files[0];
        const formData = new FormData();
        formData.append('file', file);
        try {
          const url = await uploadImageAdmin(formData);
          editor.chain().focus().setImage({ src: url }).run();
        } catch (error) {
          console.error('Upload failed:', error);
          alert('Failed to upload image');
        }
      }
    };
    input.click();
  };

  return (
    <div className="border border-border rounded-2xl overflow-hidden bg-background shadow-sm">
      {/* Toolbar */}
      <div className="flex flex-wrap gap-1 p-2 bg-muted/50 border-b border-border backdrop-blur-sm sticky top-0 z-10">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`p-2 rounded-lg hover:bg-background transition-all ${
            editor.isActive('bold') ? 'bg-background shadow-sm ring-1 ring-border' : ''
          }`}
          title="Bold"
        >
          <Bold size={18} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`p-2 rounded-lg hover:bg-background transition-all ${
            editor.isActive('italic') ? 'bg-background shadow-sm ring-1 ring-border' : ''
          }`}
          title="Italic"
        >
          <Italic size={18} />
        </button>

        <div className="w-px h-6 bg-border mx-1 self-center" />

        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={`p-2 rounded-lg hover:bg-background transition-all ${
            editor.isActive('heading', { level: 2 }) ? 'bg-background shadow-sm ring-1 ring-border' : ''
          }`}
          title="Heading 2"
        >
          <Heading2 size={18} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          className={`p-2 rounded-lg hover:bg-background transition-all ${
            editor.isActive('heading', { level: 3 }) ? 'bg-background shadow-sm ring-1 ring-border' : ''
          }`}
          title="Heading 3"
        >
          <Heading3 size={18} />
        </button>

        <div className="w-px h-6 bg-border mx-1 self-center" />

        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`p-2 rounded-lg hover:bg-background transition-all ${
            editor.isActive('bulletList') ? 'bg-background shadow-sm ring-1 ring-border' : ''
          }`}
          title="Bullet List"
        >
          <List size={18} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`p-2 rounded-lg hover:bg-background transition-all ${
            editor.isActive('orderedList') ? 'bg-background shadow-sm ring-1 ring-border' : ''
          }`}
          title="Ordered List"
        >
          <ListOrdered size={18} />
        </button>

        <div className="w-px h-6 bg-border mx-1 self-center" />

        <button
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          className={`p-2 rounded-lg hover:bg-background transition-all ${
            editor.isActive('codeBlock') ? 'bg-background shadow-sm ring-1 ring-border' : ''
          }`}
          title="Code Block"
        >
          <Code size={18} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={`p-2 rounded-lg hover:bg-background transition-all ${
            editor.isActive('blockquote') ? 'bg-background shadow-sm ring-1 ring-border' : ''
          }`}
          title="Blockquote"
        >
          <Quote size={18} />
        </button>

        <button
          onClick={toggleLink}
          className={`p-2 rounded-lg hover:bg-background transition-all ${
            editor.isActive('link') ? 'bg-background shadow-sm ring-1 ring-border' : ''
          }`}
          title="Add Link"
        >
          <LinkIcon size={18} />
        </button>

        <button
          onClick={addImage}
          className="p-2 rounded-lg hover:bg-background transition-all"
          title="Add Image"
        >
          <ImageIcon size={18} />
        </button>

        <div className="ml-auto flex gap-1">
          <button
            onClick={() => editor.chain().focus().undo().run()}
            disabled={!editor.can().undo()}
            className="p-2 rounded-lg hover:bg-background transition-all disabled:opacity-30"
            title="Undo"
          >
            <Undo size={18} />
          </button>
          <button
            onClick={() => editor.chain().focus().redo().run()}
            disabled={!editor.can().redo()}
            className="p-2 rounded-lg hover:bg-background transition-all disabled:opacity-30"
            title="Redo"
          >
            <Redo size={18} />
          </button>
        </div>
      </div>

      {/* Editor content area */}
      <div className="p-6">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
