'use server';

import { createAdminClient } from '@/lib/supabase/admin';
import { BlogPost } from '@/lib/blog';
import { revalidatePath } from 'next/cache';

export async function createPostAdmin(post: Omit<BlogPost, 'id' | 'created_at' | 'updated_at'>) {
  const supabase = createAdminClient();
  
  const { data, error } = await supabase
    .from('posts')
    .insert([post])
    .select('id')
    .single();

  if (error) {
    console.error('Admin Create Post Error:', error);
    throw error;
  }

  revalidatePath('/blog');
  revalidatePath('/admin/posts');
  return data.id;
}

export async function updatePostAdmin(id: string, post: Partial<BlogPost>) {
  const supabase = createAdminClient();
  
  const { error } = await supabase
    .from('posts')
    .update(post)
    .eq('id', id);

  if (error) {
    console.error('Admin Update Post Error:', error);
    throw error;
  }

  revalidatePath('/blog');
  revalidatePath(`/blog/${post.slug}`);
  revalidatePath('/admin/posts');
}

export async function uploadImageAdmin(formData: FormData) {
  const supabase = createAdminClient();
  const file = formData.get('file') as File;
  const bucketName = process.env.NEXT_PUBLIC_BUCKET_NAME || 'posts';

  if (!file) throw new Error('No file provided');

  const timestamp = Date.now();
  const filename = `${timestamp}-${file.name}`;
  
  const { data, error } = await supabase.storage
    .from(bucketName)
    .upload(filename, file, {
      cacheControl: '3600',
      upsert: false
    });

  if (error) {
    console.error('Admin Upload Error:', error);
    throw error;
  }

  const { data: { publicUrl } } = supabase.storage
    .from(bucketName)
    .getPublicUrl(filename);

  return publicUrl;
}
