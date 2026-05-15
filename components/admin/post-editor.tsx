'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { createPostAdmin, updatePostAdmin, uploadImageAdmin } from '@/lib/blog-actions';
import { BlogPost } from '@/lib/blog';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { Upload, ArrowLeft, Save, Send, Eye, Image as ImageIcon, Settings } from 'lucide-react';
import Link from 'next/link';
import RichEditor from '@/components/editor/rich-editor';

interface PostEditorProps {
  postId?: string;
}

const CATEGORIES = [
  { name: 'Architecture', slug: 'architecture' },
  { name: 'Code', slug: 'code' },
  { name: 'DevOps', slug: 'devops' },
  { name: 'Frontend', slug: 'frontend' },
  { name: 'Backend', slug: 'backend' },
  { name: 'AI', slug: 'ai' },
  { name: 'General', slug: 'general' },
];

export default function PostEditor({ postId }: PostEditorProps) {
  const router = useRouter();
  const { user } = useAuth();
  const supabase = createClient();
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('General');
  const [coverImage, setCoverImage] = useState<string>('');
  const [published, setPublished] = useState(false);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    if (postId && user) {
      const loadPost = async () => {
        setLoading(true);
        try {
          const { data, error: fetchError } = await supabase
            .from('posts')
            .select('*')
            .eq('id', postId)
            .single();

          if (fetchError) throw fetchError;
          if (data) {
            setTitle(data.title);
            setSlug(data.slug);
            setExcerpt(data.excerpt || '');
            setContent(data.content);
            setCategory(data.category || 'General');
            setCoverImage(data.cover_image || '');
            setPublished(data.published);
          }
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Failed to load post');
        } finally {
          setLoading(false);
        }
      };
      loadPost();
    }
  }, [postId, user, supabase]);

  const generateSlug = (text: string) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTitle = e.target.value;
    setTitle(newTitle);
    if (!slug || slug === generateSlug(title)) {
      setSlug(generateSlug(newTitle));
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const publicUrl = await uploadImageAdmin(formData);
      setCoverImage(publicUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload image');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (publish: boolean) => {
    setError('');
    if (!title.trim()) return setError('Title is required');
    if (!content.trim()) return setError('Content is required');
    if (!slug.trim()) return setError('Slug is required');
    if (!user) return setError('You must be logged in');

    setSaving(true);
    try {
      const postData = {
        title: title.trim(),
        slug: slug.trim(),
        excerpt: excerpt.trim() || title.trim().substring(0, 160),
        content,
        category,
        cover_image: coverImage,
        published: publish,
        user_id: user.id,
      };

      if (postId) {
        await updatePostAdmin(postId, postData);
      } else {
        await createPostAdmin(postData);
      }
      router.push('/admin/posts');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save post');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-muted" />
          <div className="h-4 w-32 bg-muted rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto pb-20">
      {/* Header / Actions */}
      <div className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border mb-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/posts"
            className="p-2 hover:bg-muted rounded-full transition-colors"
          >
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-lg font-semibold truncate max-w-[200px] md:max-w-md">
            {title || 'Untitled Post'}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSettings(!showSettings)}
            className={`p-2 rounded-lg transition-colors ${showSettings ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'}`}
            title="Post Settings"
          >
            <Settings size={20} />
          </button>
          <button
            onClick={() => handleSubmit(false)}
            disabled={saving}
            className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-medium border border-border rounded-lg hover:bg-muted transition-colors disabled:opacity-50"
          >
            <Save size={16} />
            {saving && !published ? 'Saving...' : 'Save Draft'}
          </button>
          <button
            onClick={() => handleSubmit(true)}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            <Send size={16} />
            {saving && published ? 'Publishing...' : published ? 'Update' : 'Publish'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
        <div className="space-y-8">
          {error && (
            <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded-xl text-sm animate-in fade-in zoom-in-95">
              {error}
            </div>
          )}

          {/* Title Input */}
          <input
            type="text"
            value={title}
            onChange={handleTitleChange}
            placeholder="Post Title"
            className="w-full bg-transparent text-4xl md:text-5xl font-bold outline-none placeholder:text-muted-foreground/30 tracking-tight"
          />

          {/* Cover Image Upload Area */}
          <div 
            className={`relative group rounded-3xl overflow-hidden bg-muted aspect-[21/9] border-2 border-dashed transition-all ${coverImage ? 'border-transparent' : 'border-border hover:border-primary/50'}`}
          >
            {coverImage ? (
              <>
                <img src={coverImage} alt="Cover" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <label className="p-3 bg-white text-black rounded-full cursor-pointer hover:scale-110 transition-transform">
                    <ImageIcon size={20} />
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                  <button 
                    onClick={() => setCoverImage('')}
                    className="p-3 bg-destructive text-white rounded-full hover:scale-110 transition-transform"
                  >
                    <ArrowLeft className="rotate-45" size={20} />
                  </button>
                </div>
              </>
            ) : (
              <label className="flex flex-col items-center justify-center w-full h-full cursor-pointer hover:bg-muted/80 transition-colors">
                <Upload className="w-10 h-10 text-muted-foreground mb-4" />
                <span className="text-lg font-medium">Add Cover Image</span>
                <span className="text-sm text-muted-foreground mt-1">Optimal size: 1200x630px</span>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            )}
            {uploading && (
              <div className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                  <span className="text-sm font-medium">Uploading...</span>
                </div>
              </div>
            )}
          </div>

          {/* Rich Text Editor */}
          <RichEditor content={content} onChange={setContent} placeholder="Tell your story as a software engineer..." />
        </div>

        {/* Sidebar Settings */}
        <aside className={`space-y-6 ${showSettings ? 'block' : 'hidden lg:block'}`}>
          <div className="bg-muted/30 border border-border rounded-3xl p-6 space-y-6 sticky top-24">
            <div className="flex items-center gap-2 font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-2">
              <Settings size={14} />
              Metadata
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-muted-foreground">URL Slug</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="url-slug"
                className="w-full bg-background border border-border rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-primary outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-muted-foreground">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-background border border-border rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-primary outline-none transition-all appearance-none cursor-pointer"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.slug} value={cat.name}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-muted-foreground">Excerpt</label>
              <textarea
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Brief summary..."
                rows={4}
                className="w-full bg-background border border-border rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-primary outline-none transition-all resize-none"
              />
            </div>

            <div className="pt-4 border-t border-border">
              <div className="flex items-center justify-between p-3 bg-background rounded-2xl border border-border">
                <span className="text-sm font-medium">Published</span>
                <button
                  onClick={() => setPublished(!published)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${published ? 'bg-primary' : 'bg-muted'}`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${published ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
