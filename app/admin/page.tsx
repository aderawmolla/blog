'use client';

import { useAuth } from '@/hooks/use-auth';
import { useAsync } from '@/hooks/use-async';
import { getAllPosts } from '@/lib/blog';
import Link from 'next/link';
import { BookOpen, Plus, TrendingUp } from 'lucide-react';

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const { data: asyncPosts, loading: postsLoading } = useAsync(
    () => (user ? getAllPosts(user.id) : Promise.resolve([])),
    [user?.id]
  );

  const posts = asyncPosts || [];
  
  if (postsLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }
  const publishedPosts = posts.filter((p) => p.published);
  const draftPosts = posts.filter((p) => !p.published);

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here&apos;s an overview of your blog.</p>
        </div>
        <button
          onClick={() => logout()}
          className="px-4 py-2 text-sm font-medium border border-border rounded-lg hover:bg-muted transition-colors"
        >
          Logout
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="rounded-lg border border-border bg-background p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Posts</p>
              <p className="text-3xl font-bold">{posts.length}</p>
            </div>
            <BookOpen size={32} className="text-muted-foreground opacity-20" />
          </div>
        </div>

        <div className="rounded-lg border border-border bg-background p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Published</p>
              <p className="text-3xl font-bold">{publishedPosts.length}</p>
            </div>
            <TrendingUp size={32} className="text-muted-foreground opacity-20" />
          </div>
        </div>

        <div className="rounded-lg border border-border bg-background p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Drafts</p>
              <p className="text-3xl font-bold">{draftPosts.length}</p>
            </div>
            <BookOpen size={32} className="text-muted-foreground opacity-20" />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            href="/admin/posts/new"
            className="rounded-lg border border-border bg-background p-6 hover:border-primary/50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <Plus size={24} className="text-primary" />
              </div>
              <div>
                <h3 className="font-bold">Create New Post</h3>
                <p className="text-sm text-muted-foreground">Start writing your next article</p>
              </div>
            </div>
          </Link>

          <Link
            href="/admin/posts"
            className="rounded-lg border border-border bg-background p-6 hover:border-primary/50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <BookOpen size={24} className="text-primary" />
              </div>
              <div>
                <h3 className="font-bold">Manage Posts</h3>
                <p className="text-sm text-muted-foreground">Edit or delete existing posts</p>
              </div>
            </div>
          </Link>
        </div>
      </div>

      {/* Recent Posts */}
      {posts.length > 0 && (
        <div>
          <h2 className="text-xl font-bold mb-4">Recent Posts</h2>
          <div className="rounded-lg border border-border bg-background overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-border bg-muted/50">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Title</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Date</th>
                    <th className="px-6 py-3 text-right text-sm font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {posts.slice(0, 5).map((post) => (
                    <tr key={post.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium">{post.title}</td>
                      <td className="px-6 py-4 text-sm">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                            post.published
                              ? 'bg-green-500/10 text-green-600 dark:text-green-400'
                              : 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400'
                          }`}
                        >
                          {post.published ? 'Published' : 'Draft'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {new Date(post.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Link
                          href={`/admin/posts/${post.id}/edit`}
                          className="text-primary hover:opacity-80 transition-opacity text-sm"
                        >
                          Edit
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          {posts.length > 5 && (
            <div className="text-center mt-4">
              <Link href="/admin/posts" className="text-primary hover:opacity-80 transition-opacity text-sm">
                View all posts →
              </Link>
            </div>
          )}
        </div>
      )}

      {posts.length === 0 && (
        <div className="text-center py-12">
          <BookOpen size={48} className="mx-auto text-muted-foreground opacity-20 mb-4" />
          <h3 className="font-bold text-lg mb-2">No posts yet</h3>
          <p className="text-muted-foreground mb-6">Get started by creating your first blog post.</p>
          <Link
            href="/admin/posts/new"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2 rounded hover:opacity-90 transition-opacity"
          >
            <Plus size={18} />
            Create your first post
          </Link>
        </div>
      )}
    </div>
  );
}
