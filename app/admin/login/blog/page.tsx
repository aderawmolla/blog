'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { Shield, Lock, Terminal, Loader2 } from 'lucide-react';
import { validateAdminCredentials } from './actions';

export default function AdminBlogLoginPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Redirect if already logged in
  useEffect(() => {
    if (!authLoading && user) {
      router.push('/admin');
    }
  }, [user, authLoading, router]);

  const [isRegistering, setIsRegistering] = useState(false);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // First, check if credentials match the .env variables
      const { success: isEnvAdmin } = await validateAdminCredentials(email, password);

      if (isRegistering) {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { role: 'admin' } },
        });
        if (signUpError) throw signUpError;
        setError('Check your email to confirm registration (or try logging in if you have email confirmation disabled).');
        setIsRegistering(false);
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (signInError) {
          if (isEnvAdmin && signInError.message.includes('Invalid login credentials')) {
            // If .env matches but Supabase account doesn't exist, try to auto-register
            const { error: autoSignUpError } = await supabase.auth.signUp({
              email,
              password,
              options: { data: { role: 'admin' } },
            });
            if (autoSignUpError) throw autoSignUpError;
            setError('System Initialized for your .env credentials. Check email or try logging in again if confirmation is off.');
          } else {
            throw signInError;
          }
        } else {
          router.push('/admin');
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  if (!isMounted || (user && !authLoading)) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="animate-spin text-white" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white selection:text-black flex flex-col items-center justify-center px-4 overflow-hidden relative">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-white/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-white/5 blur-[120px]" />
      </div>

      <div className="w-full max-w-[400px] space-y-8 relative">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group hover:border-white/20 transition-colors">
            <Terminal className="w-8 h-8 text-white/50 group-hover:text-white transition-colors" />
          </div>
          <div className="text-center space-y-1">
            <h1 className="text-xl font-medium tracking-tight">Access Control</h1>
            <p className="text-sm text-white/40 font-mono">/admin/login/blog</p>
          </div>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          <div className="space-y-4 bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-xl">
            {error && (
              <div className={`px-4 py-3 rounded-2xl border text-xs text-center animate-in fade-in slide-in-from-top-1 ${error.includes('Check your email') ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-red-500/10 border-red-500/20 text-red-400'}`}>
                {error}
              </div>
            )}

            <div className="space-y-2">
              <div className="relative group">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="IDENTIFIER"
                  required
                  className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-5 py-3.5 text-sm outline-none focus:border-white/30 focus:bg-white/[0.05] transition-all placeholder:text-white/20"
                />
              </div>

              <div className="relative group">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="CREDENTIALS"
                  required
                  className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-5 py-3.5 text-sm outline-none focus:border-white/30 focus:bg-white/[0.05] transition-all placeholder:text-white/20"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white text-black h-12 rounded-2xl font-medium text-sm flex items-center justify-center hover:bg-white/90 disabled:opacity-50 transition-all active:scale-[0.98]"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (isRegistering ? 'INITIALIZE ADMIN' : 'AUTHENTICATE')}
            </button>
            
            <button
              type="button"
              onClick={() => setIsRegistering(!isRegistering)}
              className="w-full text-white/40 text-[10px] uppercase tracking-widest hover:text-white transition-colors pt-2"
            >
              {isRegistering ? 'Switch to Login' : 'First time? Initialize System'}
            </button>
          </div>
        </form>

        <div className="flex flex-col items-center space-y-4 opacity-20 hover:opacity-60 transition-opacity">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-mono">
            <Lock className="w-3 h-3" />
            <span>End-to-End Encrypted Session</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 text-[10px] font-mono text-white/20 tracking-widest uppercase">
        © 2026 INTERNAL SYSTEMS • BLOG_v1.0
      </div>
    </div>
  );
}
