import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn more about me and my work',
};

export default function AboutPage() {
  return (
    <div className="min-h-full">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">About Me</h1>

            <div className="space-y-6 text-lg text-muted-foreground">
              <p>
                I&apos;m a passionate software engineer focused on building beautiful, scalable web applications. With
                several years of experience in full-stack development, I&apos;ve worked on everything from startups to
                large-scale systems.
              </p>

              <p>
                My expertise spans modern JavaScript frameworks, cloud infrastructure, and software architecture. I&apos;m
                particularly interested in React, TypeScript, and serverless technologies.
              </p>

              <p>
                Beyond code, I enjoy writing about software engineering practices, sharing knowledge with the community,
                and exploring new technologies. This blog is where I document my journey and share what I&apos;ve learned.
              </p>
            </div>

            <div className="mt-12">
              <h2 className="text-2xl font-bold mb-6">Skills & Experience</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold mb-2">Frontend Development</h3>
                  <p className="text-muted-foreground">React, TypeScript, Next.js, TailwindCSS, Vue.js</p>
                </div>
                <div>
                  <h3 className="font-bold mb-2">Backend Development</h3>
                  <p className="text-muted-foreground">Node.js, Firebase, PostgreSQL, Serverless Functions</p>
                </div>
                <div>
                  <h3 className="font-bold mb-2">Tools & Technologies</h3>
                  <p className="text-muted-foreground">Git, Docker, AWS, Vercel, GraphQL, REST APIs</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="rounded-lg border border-border bg-accent/50 p-6 sticky top-24">
              <h3 className="font-bold mb-4">Get in Touch</h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="https://github.com" className="text-primary hover:opacity-80 transition-opacity">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href="https://twitter.com" className="text-primary hover:opacity-80 transition-opacity">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="https://linkedin.com" className="text-primary hover:opacity-80 transition-opacity">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="mailto:hello@example.com" className="text-primary hover:opacity-80 transition-opacity">
                    Email
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
