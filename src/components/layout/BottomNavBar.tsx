'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function BottomNavBar() {
  const pathname = usePathname();

  const navItems = [
    { href: '/', icon: 'style', label: 'Discover' },
    { href: '/messages', icon: 'chat_bubble', label: 'Messages', fill: true },
    { href: '/payments', icon: 'layers', label: 'Stack' },
    { href: '/profile', icon: 'person', label: 'Profile' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 bg-violet-950/60 backdrop-blur-xl rounded-t-3xl border-t border-white/10 shadow-[0_-8px_32px_rgba(0,0,0,0.5)] flex justify-around items-end pb-safe pt-2 px-4 pb-6">
      {navItems.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center justify-center pt-2 pb-1 px-4 transition-all duration-200 ${
              isActive
                ? 'text-white bg-gradient-to-b from-purple-500/20 to-transparent rounded-t-xl active:translate-y-1'
                : 'text-violet-400/50 hover:text-purple-300 active:translate-y-1'
            }`}
          >
            <span
              className="material-symbols-outlined"
              style={item.fill && isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
            >
              {item.icon}
            </span>
            <span className="text-[10px] uppercase font-bold tracking-widest mt-1">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
