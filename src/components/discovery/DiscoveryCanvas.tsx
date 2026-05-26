'use client';

import { useState } from 'react';

const profilesData = [
  {
      name: "Alex, 21",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCH4dig2iTlu6-WVutUWJPjrtc4ZlPDm7HehybV1f477PET3_5JCl7DOdx0Voh3AaMr2VjRAjffUCJsmuKUsUsge8esrqZhLoPOyMM4tjuo1MBLCPRgUXa5W39GSPa0NGU51QXypfluh9-gFfrXl_CWCAV1asna2dllwMPv5OADkSDkUPc3w89NMlKtNOPWhyexW1uqdvK66SXzPw1RbP4UFGswg77vvl2U2cKz_MNTykdD8bzYb9mPl1kcPcQwcz5O80glBz2BvG0",
      stack: ["React", "Node.js", "PostgreSQL", "Rust"],
      distance: "1.2 km away",
      xp: "MID-LEVEL"
  },
  {
      name: "Sarah, 24",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCoPrbLxpYV4viEQ_ktMg_prMSM54_QGDuJGtMgNiJtDhut9c2GHDID5aGl2OcieenSRZM4s9eUFH-85lqsWLejeS2nGo3snZKd0rlAwEFc-hIXEDYSSwnZTDKGWGpGYKTW7iK6IYv9OpC9by_bLLcBaArA9hgD0bLRHSi_e4Jw0CBVieAzT-0RUosWL6o3KjJbRGUYoyAKXbPVqdSyDhSuxOyuEEYp4Qw3960Ezo3kX57he_RAUiPFxkqgsFdWzGbB2fTvP1WR_F8",
      stack: ["Python", "Django", "AWS", "Vue.js"],
      distance: "3.5 km away",
      xp: "SENIOR"
  },
  {
      name: "Jamie, 22",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDwDFrEWbyO0Jn42yDONYgx6C7cUOxu1FTaoh937eZzKVyxOVxVQYplsZJqcz--IlUJ3sfbnm-Vy7Tyb75Uyve_a76Y-WrrldN0c96Uamjb17T-2qRr4sW10KC44Y8uQr0k_18eSwMQXwYgc3ZdvFVO25j5mNs7-0eCeKr8LX-cWE0TOluGw3VHxF-62ARftfo2AyODBUlyKaXXXbR6ZBm6HsVen9HXKZ-S5x4O09VYMWKvbWnArHdjvLQH7aJLFYehvheM88dr1IM",
      stack: ["C++", "Graphics", "WebGL", "Three.js"],
      distance: "0.8 km away",
      xp: "GOD-LEVEL"
  }
];

export default function DiscoveryCanvas() {
  const [currentProfileIndex, setCurrentProfileIndex] = useState(0);
  const [animationClass, setAnimationClass] = useState('');
  const [matchData, setMatchData] = useState<{name: string, img: string} | null>(null);

  const currentProfile = profilesData[currentProfileIndex];

  const handleAction = (type: 'pass' | 'like' | 'super') => {
    if (animationClass) return; // prevent spam
    
    if (type === 'pass') setAnimationClass('animate-swipe-left');
    else if (type === 'like') setAnimationClass('animate-swipe-right');
    else setAnimationClass('animate-swipe-up');

    setTimeout(() => {
      // Si es like o super, mostramos match aleatoriamente o siempre para la demo
      if (type === 'like' || type === 'super') {
        setMatchData({ name: currentProfile.name.split(',')[0], img: currentProfile.img });
      }

      setCurrentProfileIndex((prev) => (prev + 1) % profilesData.length);
      setAnimationClass('opacity-0 scale-90 translate-y-5');
      
      setTimeout(() => {
        setAnimationClass('opacity-100 scale-100 translate-y-0');
      }, 50);
    }, 400);
  };

  return (
    <main className="flex-1 mt-16 mb-24 md:mt-4 md:mb-4 relative px-safe-area flex items-center justify-center overflow-hidden w-full">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-primary-container/20 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-1/4 -right-20 w-64 h-64 bg-secondary-container/20 rounded-full blur-[100px]"></div>

      {/* Match Modal Overlay */}
      {matchData && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="text-center space-y-6 p-8 flex flex-col items-center">
            <h2 className="font-h1 text-4xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary font-bold tracking-tight mb-4">
              It&apos;s a Match!
            </h2>
            <p className="text-on-surface-variant text-lg">You and {matchData.name} have liked each other.</p>
            
            <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto my-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={matchData.img} alt={matchData.name} className="w-full h-full object-cover rounded-full border-4 border-primary shadow-[0_0_30px_rgba(189,0,255,0.5)]" />
              <div className="absolute -bottom-2 -right-2 bg-secondary text-on-secondary p-2 rounded-full">
                <span className="material-symbols-outlined text-[24px]">favorite</span>
              </div>
            </div>

            <div className="flex flex-col gap-4 w-full max-w-xs mt-8">
              <button 
                className="w-full py-3 px-6 bg-gradient-to-r from-primary-container to-violet-600 rounded-full text-white font-bold hover:scale-105 transition-transform shadow-[0_0_20px_rgba(189,0,255,0.4)]"
                onClick={() => setMatchData(null)}
              >
                Send a Message
              </button>
              <button 
                className="w-full py-3 px-6 glass-panel rounded-full text-on-surface font-bold hover:bg-white/5 transition-colors"
                onClick={() => setMatchData(null)}
              >
                Keep Swiping
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Profile Card Stack */}
      <div className="relative w-full max-w-[400px] aspect-[3/4] transition-transform duration-300">
        <div className="absolute inset-x-4 -top-4 bottom-4 glass-card rounded-lg opacity-40 scale-95 translate-y-2"></div>
        {/* Primary Card */}
        <div
          className={`absolute inset-0 glass-card rounded-lg overflow-hidden shadow-2xl flex flex-col transition-all duration-300 ${animationClass}`}
        >
          {/* Profile Image with Vignette */}
          <div className="relative flex-1 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={currentProfile.name} className="w-full h-full object-cover transition-opacity duration-500" src={currentProfile.img} />
            <div className="absolute inset-0 vignette pointer-events-none"></div>

            <div className="absolute top-md right-md flex items-center gap-2 bg-slate-950/60 backdrop-blur-md px-xs py-1 rounded-full border border-white/10 cursor-pointer hover:bg-slate-900/80 transition-colors group">
              <div className="w-2 h-2 rounded-full bg-[#CCFF00] glow-accent animate-pulse"></div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface group-hover:text-primary transition-colors">Live</span>
            </div>

            <div className="absolute bottom-md left-md right-md flex flex-wrap gap-xs">
              {currentProfile.stack.map(tech => (
                <span key={tech} className="bg-primary-container/20 border border-primary-container/30 text-primary-fixed-dim px-3 py-1 rounded-full text-code-snippet font-code-snippet backdrop-blur-md cursor-default hover:bg-primary-container/40 transition-colors">{tech}</span>
              ))}
            </div>
          </div>

          {/* Info Section */}
          <div className="p-md space-y-xs">
            <div className="flex justify-between items-end">
              <div>
                <h2 className="font-h2 text-h2 text-on-surface">{currentProfile.name}</h2>
                <p className="font-body-md text-sm text-on-surface-variant flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">location_on</span>
                  <span>{currentProfile.distance}</span>
                </p>
              </div>
              <div className="text-right">
                <span className="font-label-caps text-label-caps text-purple-400 block mb-1">XP LEVEL</span>
                <span className="bg-secondary-container/30 px-2 py-0.5 rounded border border-secondary/20 font-code-snippet text-xs text-secondary">{currentProfile.xp}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons Overlay */}
          <div className="px-md pb-md flex justify-center gap-lg">
            <button className="w-14 h-14 rounded-full glass-card flex items-center justify-center text-error border-error/20 hover:bg-error/10 transition-all active:scale-90" onClick={() => handleAction('pass')}>
              <span className="material-symbols-outlined text-[32px]">close</span>
            </button>
            <button className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white glow-purple hover:scale-110 transition-all active:scale-95" onClick={() => handleAction('like')}>
              <span className="material-symbols-outlined text-[32px]" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
            </button>
            <button className="w-14 h-14 rounded-full glass-card flex items-center justify-center text-tertiary border-tertiary/20 hover:bg-tertiary/10 transition-all active:scale-90" onClick={() => handleAction('super')}>
              <span className="material-symbols-outlined text-[32px]">star</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
