'use client';

import Link from 'next/link';
export default function MessagesList() {
  const threads = [
    {
      id: 1,
      name: "Julia Script",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBx3eLlmtNBGTacS4xtrV9f3NZmvh39uANwwezuxK-9bCMO4EZcwvfdwimy9qjJ_puqfvFviS7yOtPncP-iSv5yKLnFoAAYdxrOxpdTCrHxwzcl80UWYEQdOy_WEJxHT-MeFUFw1XSQtO2tjS-MlofMQRwhjfRy8ZzF4WKjQyzNB3vkkm-dViBDlHvnjSKQxTvgHBOdM2q-UgvaCPmPp50kcScoTAWb25OW0r8tGNVgVKth9xZJo6J5xKmy29zuT9MzboXJt8VAp5hB",
      time: "12:45 PM",
      message: "That refactor on the backend looks clean! 🚀",
      isOnline: true,
      unread: true,
    },
    {
      id: 2,
      name: "Alex Docker",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAG62NPSN3b3Pd0lGkE_JVeACDENDg_-HQsjrySTpImW5IpVWLizM9KvQ_N0Olr6csKvM9zXwdGBiQnLoKS3yD0gPMj1e4B1p6q98bBxfIz_m674HV1LHPa02Zo9Tk82WKGiN9h10PJzWjglFbgA3YYY06BCCo7iO81-Uz-jzSvLuOuOaxfdmXwfOQ2JdC7CTbwiSLOoxAkmYcKzTeKlauBkiaTl-IAzuAM_9R541Z8IvCtiSZLbs4DSmqD3AW4LWmgoHUmBAVYIuxX",
      time: "Yesterday",
      message: "Did you see the new Kubernetes release?",
      isOnline: false,
      unread: false,
    },
    {
      id: 3,
      name: "Python Pro",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCxBlsVSj_wmKbBVpfnPCeQZmZKE0H0gFmEEF7lfeMmfo7hh4t2MUCyMLJ3ZDhtC7s2DGCJVElc-W6r5worqJT6F9V8UKZUNT5Uv8V_tEdo5_SE5tvEgxfuIyRZ3vnLD5fmD6VrE1U-A8ZuxRrxHKsv9p4P_9l30gkXCwbJuJAdTszg1QyCJJTXa01HOCHbBbU3kFLEURz4jnZt9cS9jqTobhokwiU7Qa8oNU6GnmA4BNmpFYOUpKsvDkstxrAosd7byQ_AfSvTOuV",
      time: "Mon",
      message: "The PR is approved. Let's merge it.",
      isOnline: true,
      unread: true,
    },
    {
      id: 4,
      name: "Rust King",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMTJpU6XZzpcoBk_hmUBihhHFjiPtv6H5erxSAr_vvzdFDi76wltxYZCYxiBxOBYIcvg_jwpySLBedad9NUmjUksThrMe4mD3so3r_gcUmSlZAEwfS2nNIXCYAxORPk1fzYGqYtQIRoeX2VugSbkc17qqj-XcyiO4OpcnkZy8Tf1X0sl_YaT152FhL8rpLAOtQjPrJecqxTInT3lt8yvrX2dzUz93wMsTHzMoYJFkx1lh94NSuxEpQnEAmPLwNx1_AnT-S0caMJW4l",
      time: "Oct 24",
      message: "Safety first! The ownership model is key.",
      isOnline: false,
      unread: false,
    }
  ];

  return (
    <main className="pt-24 pb-32 px-safe-area max-w-2xl mx-auto flex-1 w-full md:pt-12 md:pb-12 md:max-w-4xl">
      {/* Page Title */}
      <section className="mb-lg">
        <h2 className="font-h1 text-h1 text-on-background mb-base">Messages</h2>
        <p className="font-body-md text-on-surface-variant">Connect with your future collaborators.</p>
      </section>

      {/* Search Bar */}
      <div className="mb-lg">
        <div className="glass-panel rounded-full flex items-center px-md py-xs focus-within:ring-2 focus-within:ring-primary-container transition-all">
          <span className="material-symbols-outlined text-outline mr-xs">search</span>
          <input className="bg-transparent border-none focus:ring-0 text-on-background placeholder:text-outline w-full font-body-md" placeholder="Search developers..." type="text" />
        </div>
      </div>

      {/* Chat List */}
      <div className="space-y-base">
        {threads.map((thread) => (
          <Link key={thread.id} href={`/messages/${thread.id}`} className="glass-panel p-md rounded-lg flex items-center gap-md hover:bg-white/5 transition-colors cursor-pointer group active:scale-[0.98] duration-150 w-full text-left">
            <div className="relative flex-shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={thread.name} className="w-14 h-14 rounded-full vignette-avatar" src={thread.img} />
              {thread.isOnline && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#CCFF00] rounded-full glow-accent border-2 border-background"></div>
              )}
            </div>

            <div className="flex-grow min-w-0">
              <div className="flex justify-between items-center mb-base">
                <h3 className="font-h2 text-body-lg text-white truncate">{thread.name}</h3>
                <span className="font-label-caps text-outline">{thread.time}</span>
              </div>
              <p className={`${thread.unread ? 'text-on-surface-variant' : 'text-outline'} truncate font-body-md`}>{thread.message}</p>
            </div>

            {thread.unread && (
              <div className="w-2 h-2 bg-primary rounded-full shadow-[0_0_8px_rgba(236,178,255,0.6)]"></div>
            )}
          </Link>
        ))}
      </div>
    </main>
  );
}
