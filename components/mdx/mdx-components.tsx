import { ReactNode } from 'react';
import SyntaxHighlighter from 'react-syntax-highlighter';
import { atomOneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import Image from 'next/image';

interface CodeProps {
  children: string;
  className?: string;
}

interface HeadingProps {
  children: ReactNode;
  id?: string;
}

const MDXComponents = {
  // Headings
  h1: ({ children, ...props }: HeadingProps) => (
    <h1 className="text-3xl sm:text-4xl font-bold mt-8 mb-4" {...props}>
      {children}
    </h1>
  ),
  h2: ({ children, ...props }: HeadingProps) => (
    <h2 className="text-2xl sm:text-3xl font-bold mt-8 mb-4" {...props}>
      {children}
    </h2>
  ),
  h3: ({ children, ...props }: HeadingProps) => (
    <h3 className="text-xl sm:text-2xl font-bold mt-6 mb-3" {...props}>
      {children}
    </h3>
  ),
  h4: ({ children, ...props }: HeadingProps) => (
    <h4 className="text-lg sm:text-xl font-bold mt-4 mb-2" {...props}>
      {children}
    </h4>
  ),

  // Paragraph
  p: ({ children }: { children: ReactNode }) => (
    <p className="my-4 leading-relaxed text-base">{children}</p>
  ),

  // Lists
  ul: ({ children }: { children: ReactNode }) => (
    <ul className="list-disc list-inside my-4 space-y-2">{children}</ul>
  ),
  ol: ({ children }: { children: ReactNode }) => (
    <ol className="list-decimal list-inside my-4 space-y-2">{children}</ol>
  ),
  li: ({ children }: { children: ReactNode }) => (
    <li className="ml-2">{children}</li>
  ),

  // Blockquote
  blockquote: ({ children }: { children: ReactNode }) => (
    <blockquote className="border-l-4 border-primary pl-4 my-4 italic text-muted-foreground">
      {children}
    </blockquote>
  ),

  // Links
  a: ({ children, href, ...props }: { children: ReactNode; href?: string }) => (
    <a
      href={href}
      className="text-primary hover:opacity-80 transition-opacity underline"
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      {...props}
    >
      {children}
    </a>
  ),

  // Code Block
  code: ({ children, className }: CodeProps) => {
    const language = className?.replace(/language-/, '') || 'javascript';

    // Inline code
    if (!className) {
      return (
        <code className="bg-accent text-accent-foreground px-1.5 py-0.5 rounded text-sm font-mono">
          {children}
        </code>
      );
    }

    // Code block
    return (
      <div className="my-6 rounded-lg overflow-hidden bg-accent">
        <SyntaxHighlighter
          language={language}
          style={atomOneDark}
          className="!bg-accent !m-0 !p-4 text-sm"
          wrapLines={true}
        >
          {String(children).trim()}
        </SyntaxHighlighter>
      </div>
    );
  },

  // Pre (code wrapper)
  pre: ({ children }: { children: ReactNode }) => <>{children}</>,

  // Horizontal rule
  hr: () => <hr className="my-8 border-border" />,

  // Table
  table: ({ children }: { children: ReactNode }) => (
    <div className="my-6 overflow-x-auto">
      <table className="w-full border-collapse border border-border">{children}</table>
    </div>
  ),
  thead: ({ children }: { children: ReactNode }) => (
    <thead className="bg-accent">{children}</thead>
  ),
  tbody: ({ children }: { children: ReactNode }) => <tbody>{children}</tbody>,
  tr: ({ children }: { children: ReactNode }) => (
    <tr className="border-b border-border">{children}</tr>
  ),
  td: ({ children }: { children: ReactNode }) => (
    <td className="px-4 py-2 border border-border">{children}</td>
  ),
  th: ({ children }: { children: ReactNode }) => (
    <th className="px-4 py-2 border border-border text-left font-semibold">{children}</th>
  ),

  // Image
  img: ({ src, alt }: { src?: string; alt?: string }) => (
    <div className="relative w-full h-96 my-6 rounded-lg overflow-hidden bg-muted">
      {src && (
        <Image
          src={src}
          alt={alt || 'Image'}
          fill
          className="object-cover"
        />
      )}
    </div>
  ),
};

export default MDXComponents;
