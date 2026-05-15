import type { Metadata } from 'next';
import { ExternalLink, Github } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Check out my work and side projects',
};

const projects = [
  {
    title: 'Project One',
    description: 'A modern web application built with Next.js and Firebase showcasing best practices.',
    tech: ['Next.js', 'TypeScript', 'Firebase', 'TailwindCSS'],
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    title: 'Project Two',
    description: 'Real-time collaboration tool with WebSocket support and multiplayer capabilities.',
    tech: ['React', 'Node.js', 'WebSockets', 'PostgreSQL'],
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    title: 'Project Three',
    description: 'CLI tool for automating common development tasks and improving productivity.',
    tech: ['TypeScript', 'Node.js', 'Commander'],
    github: 'https://github.com',
    demo: null,
  },
];

export default function ProjectsPage() {
  return (
    <div className="min-h-full">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Projects</h1>
          <p className="text-lg text-muted-foreground">
            A selection of projects I&apos;ve built showcasing my skills and interests.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div key={index} className="rounded-lg border border-border bg-background p-6 hover:border-primary/50 transition-colors">
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-muted-foreground mb-4">{project.description}</p>

              <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="inline-block text-xs bg-accent text-accent-foreground px-2 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <a
                  href={project.github}
                  className="inline-flex items-center gap-2 text-primary hover:opacity-80 transition-opacity text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={16} />
                  Code
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    className="inline-flex items-center gap-2 text-primary hover:opacity-80 transition-opacity text-sm"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={16} />
                    Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 rounded-lg border border-border bg-accent/50 text-center">
          <h2 className="text-2xl font-bold mb-3">More projects coming soon</h2>
          <p className="text-muted-foreground">
            I&apos;m constantly working on new projects. Check back soon for updates!
          </p>
        </div>
      </div>
    </div>
  );
}
