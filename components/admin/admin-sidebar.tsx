'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, BookOpen, Settings, LogOut } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';

export default function AdminSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const links = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/posts', label: 'Posts', icon: BookOpen },
    { href: '/admin/settings', label: 'Settings', icon: Settings },
  ];

  const isActive = (href: string) => {
    return pathname === href || (href !== '/admin' && pathname.startsWith(href));
  };

  return (
    <aside className="w-64 border-r border-border bg-background sticky top-0 h-screen flex flex-col">
      <div className="p-6 border-b border-border">
        <h1 className="text-xl font-bold">DevBlog Admin</h1>
        <p className="text-xs text-muted-foreground mt-1">Dashboard</p>
      </div>

      <nav className="flex-1 p-6 space-y-2">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
              isActive(href)
                ? 'bg-primary text-primary-foreground'
                : 'text-foreground hover:bg-accent'
            }`}
          >
            <Icon size={20} />
            {label}
          </Link>
        ))}
      </nav>

      <div className="p-6 border-t border-border space-y-4">
        <div className="text-sm">
          <p className="text-xs text-muted-foreground">Logged in as</p>
          <p className="font-medium truncate">{user?.email}</p>
        </div>
        <button
          onClick={() => logout()}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded border border-border hover:bg-accent transition-colors text-sm"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}
