'use client';

import { useState } from 'react';
import { Mail, Github, Twitter, Linkedin } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });

    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-full">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Get in Touch</h1>
            <p className="text-lg text-muted-foreground mb-8">
              Have a question or want to work together? I&apos;d love to hear from you. Feel free to reach out!
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Mail size={24} className="text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold mb-1">Email</h3>
                  <a href="mailto:hello@example.com" className="text-muted-foreground hover:text-primary transition-colors">
                    hello@example.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Github size={24} className="text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold mb-1">GitHub</h3>
                  <a href="https://github.com" className="text-muted-foreground hover:text-primary transition-colors">
                    @username
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Twitter size={24} className="text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold mb-1">Twitter</h3>
                  <a href="https://twitter.com" className="text-muted-foreground hover:text-primary transition-colors">
                    @username
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Linkedin size={24} className="text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold mb-1">LinkedIn</h3>
                  <a href="https://linkedin.com" className="text-muted-foreground hover:text-primary transition-colors">
                    /in/username
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded border border-border bg-background text-foreground placeholder:text-muted-foreground"
                  placeholder="Your name"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded border border-border bg-background text-foreground placeholder:text-muted-foreground"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded border border-border bg-background text-foreground placeholder:text-muted-foreground resize-none"
                  placeholder="Your message..."
                  rows={6}
                  required
                />
              </div>

              {submitted && (
                <div className="p-3 rounded bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400 text-sm">
                  Thanks for reaching out! I&apos;ll get back to you soon.
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground py-2 rounded font-medium hover:opacity-90 transition-opacity"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
