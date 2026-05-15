import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getPublishedPosts } from '@/lib/blog';
import BlogCard from '@/components/blog/blog-card';

export const metadata: Metadata = {
  title: 'Dev Blog',
  description: 'Articles about web development, DevOps, databases, and more',
};

const CATEGORIES = [
  { name: 'Database', slug: 'database', icon: '🗄️' },
  { name: 'Git', slug: 'git', icon: '🌳' },
  { name: 'DevOps', slug: 'devops', icon: '⚙️' },
  { name: 'Frontend', slug: 'frontend', icon: '🎨' },
  { name: 'Backend', slug: 'backend', icon: '🔧' },
  { name: 'General', slug: 'general', icon: '📝' },
];

export default async function HomePage() {
  const allPosts = await getPublishedPosts();

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-balance">
            Development Blog
          </h1>
          <p className="text-lg text-muted-foreground">
            Insights, tutorials, and best practices on web development, DevOps, databases, and more.
          </p>
        </div>
      </section>

      {/* Category Grid */}
      <section className="px-4 space-y-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {CATEGORIES.map((category) => {
              const count = allPosts.filter(
                (post) => post.category === category.name
              ).length;
              return (
                <Link
                  key={category.slug}
                  href={`/blog/category/${category.slug}`}
                  className="group p-6 rounded-lg border border-border hover:border-primary/50 hover:bg-muted transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">{count} posts</p>
                    </div>
                    <span className="text-2xl">{category.icon}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest Posts */}
      {allPosts.length > 0 && (
        <section className="px-4 space-y-8">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Latest Articles</h2>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm text-primary hover:gap-3 transition-all"
              >
                View all <ArrowRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allPosts.slice(0, 6).map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Empty State */}
      {allPosts.length === 0 && (
        <section className="px-4 py-16 text-center">
          <p className="text-muted-foreground">No blog posts yet. Check back soon!</p>
        </section>
      )}
    </div>
  );
}
