'use client';

import { useAuth } from '@/hooks/use-auth';
import Link from 'next/link';

export default function SettingsPage() {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Settings</h1>

      <div className="space-y-6 max-w-2xl">
        {/* Account Section */}
        <div className="rounded-lg border border-border bg-background p-6">
          <h2 className="text-xl font-bold mb-4">Account</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-muted-foreground">Email</label>
              <p className="font-medium">{user?.email}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">User ID</label>
              <p className="font-medium text-xs font-mono text-muted-foreground">{user?.uid}</p>
            </div>
            <div className="pt-4 border-t border-border">
              <button className="text-red-500 hover:opacity-80 transition-opacity text-sm font-medium">
                Change Password
              </button>
            </div>
          </div>
        </div>

        {/* Blog Settings Section */}
        <div className="rounded-lg border border-border bg-background p-6">
          <h2 className="text-xl font-bold mb-4">Blog Settings</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Blog Title</label>
              <input
                type="text"
                defaultValue="Dev Blog"
                className="w-full px-4 py-2 rounded border border-border bg-muted text-foreground"
                disabled
              />
              <p className="text-xs text-muted-foreground mt-1">Configure in environment variables</p>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Blog Description</label>
              <textarea
                defaultValue="A modern personal developer blog with articles, projects, and insights."
                className="w-full px-4 py-2 rounded border border-border bg-muted text-foreground resize-none"
                rows={3}
                disabled
              />
              <p className="text-xs text-muted-foreground mt-1">Configure in environment variables</p>
            </div>
          </div>
        </div>

        {/* API Keys Section */}
        <div className="rounded-lg border border-border bg-background p-6">
          <h2 className="text-xl font-bold mb-4">API Keys</h2>
          <p className="text-muted-foreground text-sm mb-4">
            Manage API keys for integrations like newsletter services.
          </p>
          <div className="rounded border border-dashed border-border p-4 text-center">
            <p className="text-sm text-muted-foreground">No API keys configured</p>
            <button className="text-primary hover:opacity-80 transition-opacity text-sm mt-2">Add API Key</button>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-6">
          <h2 className="text-xl font-bold mb-4 text-red-600 dark:text-red-400">Danger Zone</h2>
          <p className="text-sm text-muted-foreground mb-4">Destructive actions that cannot be undone.</p>
          <button className="px-4 py-2 rounded border border-red-500/20 text-red-600 dark:text-red-400 hover:bg-red-500/10 transition-colors text-sm font-medium">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}
