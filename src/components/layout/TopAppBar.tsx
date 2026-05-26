export default function TopAppBar() {
  return (
    <header className="md:hidden fixed top-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-slate-950/40 backdrop-blur-xl border-b border-white/10 shadow-[0_0_15px_rgba(189,0,255,0.15)]">
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-purple-500 cursor-pointer hover:opacity-70 transition-opacity">filter_list</span>
      </div>
      <h1 className="text-xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500 font-sans tracking-tight">DevMatch</h1>
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-purple-500 cursor-pointer hover:opacity-70 transition-opacity">notifications</span>
      </div>
    </header>
  );
}
