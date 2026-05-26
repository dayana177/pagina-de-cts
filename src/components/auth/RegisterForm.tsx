'use client';

import { useState } from 'react';
import { supabase } from '@/utils/supabaseClient';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
        }
      }
    });

    if (error) {
      setError(error.message);
    } else {
      router.push('/');
    }
    setLoading(false);
  };

  return (
    <main className="pt-24 px-safe-area mx-auto min-h-screen flex flex-col justify-center pb-32" style={{ width: "100%", maxWidth: "384px", minWidth: "320px" }}>
      <section className="mb-lg text-center w-full">
        <h2 className="font-h1 text-h1 text-white mb-xs">Join DevMatch</h2>
        <p className="font-body-md text-on-surface-variant">Create an account to start networking.</p>
      </section>

      <div className="glass-panel rounded-lg p-md w-full">
        <form onSubmit={handleRegister} className="flex flex-col gap-sm">
          {error && <div className="text-error text-[12px] text-center bg-error/10 border border-error/20 p-2 rounded">{error}</div>}
          
          <div className="flex flex-col gap-1">
            <label className="font-label-caps text-[10px] text-outline uppercase tracking-widest pl-1">Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-container transition-all"
              placeholder="Alex Developer"
              required 
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="font-label-caps text-[10px] text-outline uppercase tracking-widest pl-1">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-container transition-all"
              placeholder="developer@example.com"
              required 
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="font-label-caps text-[10px] text-outline uppercase tracking-widest pl-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-container transition-all"
              placeholder="••••••••"
              required 
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full h-12 bg-gradient-to-r from-primary-container to-violet-600 rounded-lg flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(189,0,255,0.4)] active:scale-95 duration-150 mt-xs font-bold text-white disabled:opacity-50"
          >
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <div className="mt-md text-center">
          <p className="text-[12px] text-outline">Already have an account? <Link href="/login" className="text-primary hover:underline font-bold">Log In</Link></p>
        </div>
      </div>
    </main>
  );
}
