'use client';

import { useAuth } from '@/hooks/use-auth';
import { useRouter, usePathname } from 'next/navigation';
import AdminSidebar from '@/components/admin/admin-sidebar';
import { useEffect } from 'react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const isLoginPage = pathname?.startsWith('/admin/login');

  useEffect(() => {
    if (!loading && !user && !isLoginPage) {
      router.push('/admin/login/blog');
    }
  }, [user, loading, router, isLoginPage]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  // If it's the login page, just render the children without the admin sidebar/layout
  if (isLoginPage) {
    return <>{children}</>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 overflow-auto bg-muted/50">
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}
