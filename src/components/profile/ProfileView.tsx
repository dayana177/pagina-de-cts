'use client';

import { useState } from 'react';
import { supabase } from '@/utils/supabaseClient';
import { useRouter } from 'next/navigation';

export default function ProfileView() {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("Dara");
  const [age, setAge] = useState("22");
  const [role, setRole] = useState("Full-Stack Student");
  const [bio, setBio] = useState("Building scalable architectures by day, exploring reactive UI patterns by night. Looking for a collaborator to ship a fintech side project or just grab a coffee and talk about distributed systems.");

  const handleSave = () => {
    setIsEditing(false);
    // Here we would normally save to backend
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  return (
    <main className="pt-24 px-safe-area space-y-md max-w-2xl mx-auto pb-32 md:pt-12 md:pb-12 md:max-w-4xl w-full">
      {/* Profile Hero Section */}
      <section className="glass-panel rounded-lg overflow-hidden relative">
        <div className="h-48 w-full relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="w-full h-full object-cover opacity-60" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZGeQWLAqfAxE0d55yKbJ4xOMOk2onLtxSOtL5bl8AzsfyOkqkzoJnlE5X4Zo2qqLFzvCl4hiw-F_aJaQwvR73Mn4aXpuUkeAcc9fdjWK-czyoaiPk80Nao9Zk6Y1V86auEDm4XVI6Qu3p9X6jdIemkazxK4rPdTuu2C8fwL_LGqkTl1AGcF2OO_e4zgigSvpla6yRogKJKnn2LtKeUYDV1vwXPLnU-oQsr0yb8izoIhLNV7FEgEzTAmY2yVziopAUSEQgONcd1XQ" alt="Abstract digital network" />
          <div className="absolute top-4 right-4 z-20">
            <button onClick={handleLogout} className="p-2 bg-error/20 hover:bg-error/40 rounded-full transition-colors flex items-center justify-center border border-error/50 group" title="Cerrar sesión">
              <span className="material-symbols-outlined text-error text-[20px] group-hover:scale-110 transition-transform">logout</span>
            </button>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
        </div>
        <div className="px-md pb-md -mt-16 relative z-10 flex flex-col items-center">
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="w-32 h-32 rounded-full border-4 border-surface shadow-xl object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoPrbLxpYV4viEQ_ktMg_prMSM54_QGDuJGtMgNiJtDhut9c2GHDID5aGl2OcieenSRZM4s9eUFH-85lqsWLejeS2nGo3snZKd0rlAwEFc-hIXEDYSSwnZTDKGWGpGYKTW7iK6IYv9OpC9by_bLLcBaArA9hgD0bLRHSi_e4Jw0CBVieAzT-0RUosWL6o3KjJbRGUYoyAKXbPVqdSyDhSuxOyuEEYp4Qw3960Ezo3kX57he_RAUiPFxkqgsFdWzGbB2fTvP1WR_F8" alt="Portrait" />
            <div className="absolute bottom-2 right-2 w-5 h-5 bg-[#CCFF00] rounded-full border-2 border-surface blur-[1px]"></div>
          </div>
          <div className="text-center mt-sm w-full px-8">
            {isEditing ? (
              <div className="flex flex-col gap-2 items-center w-full">
                <div className="flex gap-2 justify-center w-full max-w-[200px]">
                  <input type="text" value={name} onChange={e => setName(e.target.value)} className="bg-white/10 border border-white/20 rounded p-1 text-on-surface text-center font-h1 text-h2 w-full focus:outline-none focus:border-primary" />
                  <input type="text" value={age} onChange={e => setAge(e.target.value)} className="bg-white/10 border border-white/20 rounded p-1 text-on-surface text-center font-h1 text-h2 w-16 focus:outline-none focus:border-primary" />
                </div>
                <input type="text" value={role} onChange={e => setRole(e.target.value)} className="bg-white/10 border border-white/20 rounded p-1 text-primary text-center font-body-lg w-full max-w-[200px] focus:outline-none focus:border-primary" />
              </div>
            ) : (
              <>
                <h2 className="font-h1 text-h1 text-on-surface">{name}, {age}</h2>
                <p className="font-body-lg text-primary">{role}</p>
              </>
            )}
          </div>
          <div className="flex gap-md mt-lg w-full">
            {isEditing ? (
              <button onClick={handleSave} className="flex-1 py-3 bg-[#CCFF00] rounded-full font-label-caps text-label-caps text-black shadow-[0_0_15px_rgba(204,255,0,0.3)] hover:opacity-90 active:scale-95 transition-all uppercase font-bold">
                  GUARDAR CAMBIOS
              </button>
            ) : (
              <button onClick={() => setIsEditing(true)} className="flex-1 py-3 bg-gradient-to-r from-primary-container to-secondary-container rounded-full font-label-caps text-label-caps text-on-primary-container shadow-[0_0_15px_rgba(189,0,255,0.3)] hover:opacity-90 active:scale-95 transition-all uppercase">
                  EDITAR PERFIL
              </button>
            )}
            <button onClick={() => isEditing ? setIsEditing(false) : null} className="p-3 glass-panel rounded-full hover:bg-white/10 transition-colors">
              <span className="material-symbols-outlined text-on-surface">{isEditing ? 'close' : 'settings'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="glass-panel rounded-lg p-md">
        <h3 className="font-label-caps text-label-caps text-outline mb-sm uppercase">BIO</h3>
        {isEditing ? (
          <textarea 
            value={bio} 
            onChange={e => setBio(e.target.value)} 
            className="w-full bg-white/10 border border-white/20 rounded p-2 text-on-surface-variant font-body-md leading-relaxed min-h-[100px] focus:outline-none focus:border-primary resize-y"
          />
        ) : (
          <p className="font-body-md text-on-surface-variant leading-relaxed">
              {bio}
          </p>
        )}
      </section>

      {/* Tech Stack Section */}
      <section className="glass-panel rounded-lg p-md">
        <h3 className="font-label-caps text-label-caps text-outline mb-md uppercase">TECH STACK</h3>
        <div className="flex flex-wrap gap-xs">
          {["Python", "Django", "AWS", "React", "PostgreSQL"].map((tech) => (
            <span key={tech} className="px-sm py-xs bg-primary-container/10 border border-primary-container/20 rounded-full font-code-snippet text-code-snippet text-primary-fixed-dim">
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* GitHub Stats Section */}
      <section className="glass-panel rounded-lg p-md">
        <div className="flex justify-between items-center mb-md">
          <h3 className="font-label-caps text-label-caps text-outline uppercase">GITHUB STATS</h3>
          <span className="font-code-snippet text-code-snippet text-secondary">@daracodes</span>
        </div>
        <div className="bg-surface-container-lowest/50 p-sm rounded-md border border-white/5">
          <div className="flex flex-wrap gap-[4px] justify-center">
            {/* Mock Contribution Graph - Simplified for component */}
            <div className="grid grid-cols-12 gap-[4px]">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="space-y-[4px]">
                  {[...Array(7)].map((_, j) => (
                    <div key={j} className={`github-graph-dot ${Math.random() > 0.5 ? 'bg-primary-container/40' : 'bg-surface-container'}`}></div>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="mt-sm flex justify-between font-label-caps text-[10px] text-outline px-sm uppercase">
            <span>JAN</span>
            <span>FEB</span>
            <span>MAR</span>
          </div>
        </div>
        <div className="mt-md grid grid-cols-2 gap-sm">
          <div className="bg-white/5 p-sm rounded-lg border border-white/5">
            <p className="text-[10px] text-outline font-label-caps uppercase">STREAK</p>
            <p className="text-h2 font-h2 text-on-surface">14 Days</p>
          </div>
          <div className="bg-white/5 p-sm rounded-lg border border-white/5">
            <p className="text-[10px] text-outline font-label-caps uppercase">COMMITS</p>
            <p className="text-h2 font-h2 text-on-surface">1,248</p>
          </div>
        </div>
      </section>
    </main>
  );
}
