'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { supabase } from '@/utils/supabaseClient';

export default function DesktopSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { href: '/', icon: 'style', label: 'Discover' },
    { href: '/messages', icon: 'chat_bubble', label: 'Messages', fill: true },
    { href: '/payments', icon: 'layers', label: 'Stack' },
    { href: '/profile', icon: 'person', label: 'Profile' },
  ];

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  return (
    <aside className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 w-64 bg-surface-container-lowest/80 backdrop-blur-xl border-r border-white/5 z-50 p-6 shadow-[10px_0_30px_rgba(0,0,0,0.5)]">
      {/* Brand Logo */}
      <div className="mb-12">
        <h1 className="text-3xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500 font-sans tracking-tight cursor-pointer hover:opacity-80 transition-opacity">
          DevMatch
        </h1>
        <p className="text-xs font-label-caps text-outline mt-2 tracking-widest">WEB PLATFORM</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href === '/messages' && pathname.startsWith('/messages'));
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive
                  ? 'bg-gradient-to-r from-primary-container/30 to-transparent text-white border border-primary/20 shadow-[inset_4px_0_0_#bd00ff]'
                  : 'text-on-surface-variant hover:bg-white/5 hover:text-white'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[24px] ${isActive ? 'text-primary' : 'group-hover:text-primary-fixed-dim transition-colors'}`}
                style={item.fill && isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                {item.icon}
              </span>
              <span className="font-body-lg font-semibold tracking-wide">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="mt-auto space-y-4 pt-6 border-t border-white/5">
        <button 
          onClick={handleLogout}
          className="flex items-center gap-4 px-4 py-3 w-full rounded-xl transition-all duration-200 text-error hover:bg-error/10 hover:text-error group"
        >
          <span className="material-symbols-outlined text-[24px] group-hover:scale-110 transition-transform">logout</span>
          <span className="font-body-lg font-semibold tracking-wide">Cerrar Sesión</span>
        </button>
      </div>
    </aside>
  );
}
