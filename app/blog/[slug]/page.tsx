import Image from 'next/image';
import Link from 'next/link';
import { getPostBySlug, getPublishedPosts, calculateReadingTime } from '@/lib/blog';
import { Calendar, Clock, ArrowLeft, Heart, Share2 } from 'lucide-react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import '@/components/editor/editor.css'; // Reuse editor styles for consistent rendering

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: 'Not Found',
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: new Date(post.created_at).toISOString(),
      images: post.cover_image ? [{ url: post.cover_image }] : [],
    },
  };
}

export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const readingTime = calculateReadingTime(post.content);
  const publishDate = new Date(post.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen bg-background pb-20 selection:bg-primary/20">
      <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Navigation */}
        <div className="py-8 flex items-center justify-between">
          <Link href="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group">
            <div className="p-2 rounded-full group-hover:bg-muted transition-colors">
              <ArrowLeft size={20} />
            </div>
            <span className="text-sm font-medium">Back to Articles</span>
          </Link>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
              <Share2 size={20} />
            </button>
          </div>
        </div>

        {/* Hero Section */}
        <header className="mb-12 text-center">
          <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6">
            {post.category || 'Engineering'}
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold mb-8 leading-tight tracking-tight">
            {post.title}
          </h1>
          
          <div className="flex items-center justify-center gap-6 text-muted-foreground text-sm">
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              {publishDate}
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} />
              {readingTime} min read
            </div>
          </div>
        </header>

        {/* Cover Image */}
        {post.cover_image && (
          <div className="relative aspect-[21/9] rounded-[2rem] overflow-hidden mb-16 shadow-2xl border border-border">
            <Image
              src={post.cover_image}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Content Area */}
        <div className="relative">
          {/* Interaction Sidebar (Sticky) */}
          <aside className="hidden xl:block absolute -left-24 top-0 h-full">
            <div className="sticky top-24 flex flex-col items-center gap-6">
              <button className="flex flex-col items-center gap-1 group">
                <div className="p-3 rounded-full border border-border bg-background group-hover:bg-primary group-hover:border-primary transition-all group-hover:text-primary-foreground group-active:scale-90">
                  <Heart size={24} />
                </div>
                <span className="text-xs font-bold text-muted-foreground group-hover:text-foreground">{post.likes || 0}</span>
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <div 
            className="ProseMirror prose prose-lg dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>

        {/* Author & Interaction Footer */}
        <footer className="mt-20 pt-12 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-muted/30 p-8 rounded-[2rem] border border-border">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground font-bold text-2xl shadow-lg shadow-primary/20">
                AE
              </div>
              <div>
                <h4 className="font-bold text-lg">Andrew</h4>
                <p className="text-sm text-muted-foreground">Software Engineer & Tech Blogger</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-background border border-border hover:border-primary/50 transition-all active:scale-95 group">
                <Heart className="group-hover:text-primary fill-transparent group-hover:fill-primary transition-all" size={20} />
                <span className="font-bold">{post.likes || 0} Likes</span>
              </button>
            </div>
          </div>
        </footer>
      </article>
    </div>
  );
}
