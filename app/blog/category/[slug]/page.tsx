import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getPublishedPosts } from '@/lib/blog';
import BlogCard from '@/components/blog/blog-card';

const CATEGORIES: Record<string, { name: string; description: string }> = {
  database: {
    name: 'Database',
    description: 'Articles about databases, SQL, and data management',
  },
  git: {
    name: 'Git',
    description: 'Version control and Git workflows',
  },
  devops: {
    name: 'DevOps',
    description: 'DevOps, CI/CD, and infrastructure',
  },
  frontend: {
    name: 'Frontend',
    description: 'Frontend development and web UI',
  },
  backend: {
    name: 'Backend',
    description: 'Backend development and APIs',
  },
  general: {
    name: 'General',
    description: 'General programming topics',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = CATEGORIES[slug];

  return {
    title: `${category?.name || 'Category'} - Dev Blog`,
    description: category?.description || 'Browse blog posts by category',
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = CATEGORIES[slug];

  if (!category) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Category not found</h1>
        <Link href="/" className="text-primary hover:underline mt-4 inline-block">
          Back to home
        </Link>
      </div>
    );
  }

  const allPosts = await getPublishedPosts();
  const posts = allPosts.filter((post) => post.category === category.name);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="px-4 py-8 md:py-12 border-b border-border">
        <div className="max-w-5xl mx-auto space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft size={16} /> Back to home
          </Link>
          <div>
            <h1 className="text-4xl md:text-5xl font-bold">{category.name}</h1>
            <p className="text-lg text-muted-foreground mt-2">{category.description}</p>
            <p className="text-sm text-muted-foreground mt-4">{posts.length} articles</p>
          </div>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="px-4">
        <div className="max-w-5xl mx-auto">
          {posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No posts in this category yet.</p>
              <Link href="/" className="text-primary hover:underline">
                Back to home
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
