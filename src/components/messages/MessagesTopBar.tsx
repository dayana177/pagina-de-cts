export default function MessagesTopBar() {
  return (
    <header className="md:hidden fixed top-0 w-full z-50 bg-violet-950/40 backdrop-blur-md border-b border-white/10 shadow-[0_0_20px_rgba(189,0,255,0.15)] flex justify-between items-center px-6 h-16">
      <div className="flex items-center gap-xs">
        <span className="material-symbols-outlined text-purple-500">terminal</span>
        <h1 className="text-2xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-violet-600">DevMatch</h1>
      </div>
      <div className="active:scale-95 duration-150 cursor-pointer">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="User profile avatar" className="w-8 h-8 rounded-full border border-white/20" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCw1aUvx2F188TnFG56vGEENU8P7u5LCGtndeeqbvX8-XwLLXcenP_Tzil0-n19Ga47MRk7R02h38tfynQ0qkTtwpvdOIh6WhD_Bj0swoxfs9iNDJwYkOiO0Odvmh8ozgvywG_13FAQ5u5VUJyIHnkDMDshK4HaPMhBIcGPNhE0TprOCfUSj3CAW8RZHEUM81LJ-zPB8h_xNEg1FJD13ukLer7dbb5vGtD9A5XLWhPoNTd4-ymWj2419WTwzXz_qT0MHDhZwLcj4p38" />
      </div>
    </header>
  );
}
