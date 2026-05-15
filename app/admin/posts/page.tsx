'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { getAllPosts, deletePost } from '@/lib/blog';
import Link from 'next/link';
import { Plus, Trash2, Edit2, Eye, EyeOff } from 'lucide-react';

export default function PostsPage() {
  const { user, loading: authLoading } = useAuth();
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && user) {
      const loadPosts = async () => {
        setLoading(true);
        const data = await getAllPosts(user.id);
        setPosts(data);
        setLoading(false);
      };
      loadPosts();
    }
  }, [user?.id, authLoading]);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this post?')) return;

    setDeleting(id);
    try {
      await deletePost(id);
      setPosts(posts.filter(p => p.id !== id));
      setDeleting(null);
    } catch (error) {
      console.error('Error deleting post:', error);
      setDeleting(null);
    }
  };

  const publishedPosts = posts.filter((p) => p.published);
  const draftPosts = posts.filter((p) => !p.published);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Posts</h1>
          <p className="text-muted-foreground">Manage your blog posts</p>
        </div>
        <Link
          href="/admin/posts/new"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2 rounded hover:opacity-90 transition-opacity"
        >
          <Plus size={18} />
          New Post
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Loading posts...</p>
        </div>
      ) : posts.length === 0 ? (
        <div className="rounded-lg border border-border bg-background p-12 text-center">
          <h3 className="font-bold text-lg mb-2">No posts yet</h3>
          <p className="text-muted-foreground mb-6">Create your first post to get started.</p>
          <Link
            href="/admin/posts/new"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2 rounded hover:opacity-90 transition-opacity"
          >
            <Plus size={18} />
            Create Post
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {publishedPosts.length > 0 && (
            <div>
              <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
                <Eye size={20} />
                Published ({publishedPosts.length})
              </h2>
              <div className="rounded-lg border border-border bg-background overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="border-b border-border bg-muted/50">
                      <tr>
                        <th className="px-6 py-3 text-left text-sm font-semibold">Title</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold">Slug</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold">Date</th>
                        <th className="px-6 py-3 text-right text-sm font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {publishedPosts.map((post) => (
                        <tr key={post.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                          <td className="px-6 py-4 text-sm font-medium">{post.title}</td>
                          <td className="px-6 py-4 text-sm text-muted-foreground">{post.slug}</td>
                          <td className="px-6 py-4 text-sm text-muted-foreground">
                            {new Date(post.created_at).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 text-right space-x-2">
                            <Link
                              href={`/admin/posts/${post.id}/edit`}
                              className="inline-flex items-center gap-1 text-primary hover:opacity-80 transition-opacity text-sm"
                            >
                              <Edit2 size={14} />
                              Edit
                            </Link>
                            <button
                              onClick={() => handleDelete(post.id)}
                              disabled={deleting === post.id}
                              className="inline-flex items-center gap-1 text-red-500 hover:opacity-80 transition-opacity text-sm disabled:opacity-50"
                            >
                              <Trash2 size={14} />
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {draftPosts.length > 0 && (
            <div>
              <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
                <EyeOff size={20} />
                Drafts ({draftPosts.length})
              </h2>
              <div className="rounded-lg border border-border bg-background overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="border-b border-border bg-muted/50">
                      <tr>
                        <th className="px-6 py-3 text-left text-sm font-semibold">Title</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold">Slug</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold">Date</th>
                        <th className="px-6 py-3 text-right text-sm font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {draftPosts.map((post) => (
                        <tr key={post.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                          <td className="px-6 py-4 text-sm font-medium">{post.title}</td>
                          <td className="px-6 py-4 text-sm text-muted-foreground">{post.slug}</td>
                          <td className="px-6 py-4 text-sm text-muted-foreground">
                            {new Date(post.created_at).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 text-right space-x-2">
                            <Link
                              href={`/admin/posts/${post.id}/edit`}
                              className="inline-flex items-center gap-1 text-primary hover:opacity-80 transition-opacity text-sm"
                            >
                              <Edit2 size={14} />
                              Edit
                            </Link>
                            <button
                              onClick={() => handleDelete(post.id)}
                              disabled={deleting === post.id}
                              className="inline-flex items-center gap-1 text-red-500 hover:opacity-80 transition-opacity text-sm disabled:opacity-50"
                            >
                              <Trash2 size={14} />
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
