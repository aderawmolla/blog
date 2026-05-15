import Link from 'next/link';
import Image from 'next/image';
import { BlogPost, calculateReadingTime } from '@/lib/blog';
import { Calendar, Clock } from 'lucide-react';

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  const readingTime = calculateReadingTime(post.content);
  const publishDate = new Date(post.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="group rounded-[1.5rem] border border-border overflow-hidden hover:border-primary/50 bg-card transition-all h-full flex flex-col hover:shadow-xl hover:-translate-y-1 relative">
      {/* Cover Image Link */}
      <Link href={`/blog/${post.slug}`} className="block relative h-48 sm:h-56 overflow-hidden bg-muted">
        {post.cover_image && (
          <Image
            src={post.cover_image}
            alt={post.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </Link>

      <div className="p-6 flex-1 flex flex-col">
        {/* Category Link - Not Nested! */}
        <div className="mb-4">
          <Link
            href={`/blog/category/${post.category.toLowerCase()}`}
            className="inline-block text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary px-3 py-1 rounded-full hover:bg-primary hover:text-primary-foreground transition-all"
          >
            {post.category}
          </Link>
        </div>

        {/* Title Link */}
        <Link href={`/blog/${post.slug}`} className="block mb-3">
          <h3 className="font-bold text-xl leading-tight group-hover:text-primary transition-colors line-clamp-2">
            {post.title}
          </h3>
        </Link>

        <p className="text-sm text-muted-foreground mb-6 line-clamp-3 flex-1 leading-relaxed">
          {post.excerpt}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-border/50 text-[11px] font-medium text-muted-foreground uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <Calendar size={14} className="opacity-50" />
            {publishDate}
          </div>
          <div className="flex items-center gap-2">
            <Clock size={14} className="opacity-50" />
            {readingTime} min read
          </div>
        </div>
      </div>
      
      {/* Invisible Overlay Link for the whole card (except inner links) */}
      {/* Note: This is a better way to make the card clickable without nesting <a> tags */}
      <Link href={`/blog/${post.slug}`} className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <span className="sr-only">{post.title}</span>
      </Link>
    </div>
  );
}
