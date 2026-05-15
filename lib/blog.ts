import { createClient } from '@/lib/supabase/client';
import matter from 'gray-matter';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  cover_image?: string;
  category: string;
  published: boolean;
  created_at: string;
  updated_at: string;
  user_id: string;
  likes: number;
}

export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export async function getPublishedPosts(category?: string): Promise<BlogPost[]> {
  try {
    const supabase = createClient();
    let query = supabase
      .from('posts')
      .select('*')
      .eq('published', true);

    if (category && category !== 'all') {
      query = query.eq('category', category);
    }

    const { data, error } = await query.order('created_at', { ascending: false });

    if (error) throw error;
    return (data || []) as BlogPost[];
  } catch (error) {
    console.error('Error fetching published posts:', error);
    return [];
  }
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null; // No rows found
      throw error;
    }
    return (data as BlogPost) || null;
  } catch (error) {
    console.error('Error fetching post:', error);
    return null;
  }
}

export async function getAllPosts(userId: string): Promise<BlogPost[]> {
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return (data || []) as BlogPost[];
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
}

export async function createPost(
  post: Omit<BlogPost, 'id' | 'created_at' | 'updated_at'>
): Promise<string> {
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('posts')
      .insert([post])
      .select('id')
      .single();

    if (error) throw error;
    return data.id;
  } catch (error) {
    console.error('Error creating post:', error);
    throw error;
  }
}

export async function updatePost(
  id: string,
  post: Partial<BlogPost>
): Promise<void> {
  try {
    const supabase = createClient();
    const { error } = await supabase
      .from('posts')
      .update(post)
      .eq('id', id);

    if (error) throw error;
  } catch (error) {
    console.error('Error updating post:', error);
    throw error;
  }
}

export async function deletePost(id: string): Promise<void> {
  try {
    const supabase = createClient();
    const { error } = await supabase.from('posts').delete().eq('id', id);

    if (error) throw error;
  } catch (error) {
    console.error('Error deleting post:', error);
    throw error;
  }
}

export function parseMarkdown(content: string) {
  const { data, content: markdown } = matter(content);
  return { frontmatter: data, content: markdown };
}
