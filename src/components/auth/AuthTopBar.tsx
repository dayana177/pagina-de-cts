import Link from 'next/link';

export default function AuthTopBar() {
  return (
    <header className="fixed top-0 w-full z-50 flex justify-center items-center px-6 h-16 bg-violet-950/40 backdrop-blur-md border-b border-white/10 shadow-[0_0_20px_rgba(189,0,255,0.15)]">
      <Link href="/" className="flex items-center gap-xs hover:opacity-80 transition-opacity">
        <span className="material-symbols-outlined text-purple-500">terminal</span>
        <h1 className="text-2xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-violet-600">DevMatch</h1>
      </Link>
    </header>
  );
}
