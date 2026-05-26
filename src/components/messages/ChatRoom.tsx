'use client';

import Link from 'next/link';
import { useState } from 'react';

type Message = {
  id: string;
  text: string;
  sender: 'me' | 'other';
  time: string;
};

const initialMessages: Message[] = [
  { id: '1', text: 'Hey! I saw your profile and loved your recent project on GitHub.', sender: 'other', time: '12:40 PM' },
  { id: '2', text: 'Thanks Julia! Yes, the backend refactor was quite a challenge, but totally worth it. 🚀', sender: 'me', time: '12:44 PM' },
  { id: '3', text: 'That refactor on the backend looks clean! 🚀', sender: 'other', time: '12:45 PM' }
];

export default function ChatRoom() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [callingType, setCallingType] = useState<'audio' | 'video' | null>(null);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    
    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'me',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages([...messages, newMessage]);
    setInputValue('');
  };

  const handleCall = (type: 'audio' | 'video') => {
    setCallingType(type);
  };

  const endCall = () => {
    setCallingType(null);
  };

  return (
    <div className="flex flex-col h-screen max-w-2xl mx-auto md:max-w-4xl w-full">
      {/* Top Bar */}
      <header className="flex items-center justify-between px-md py-4 glass-panel sticky top-0 z-10 border-b border-white/5">
        <div className="flex items-center gap-sm">
          <Link href="/messages" className="p-2 hover:bg-white/10 rounded-full transition-colors flex items-center justify-center">
            <span className="material-symbols-outlined text-on-surface">arrow_back</span>
          </Link>
          <div className="flex items-center gap-xs">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBx3eLlmtNBGTacS4xtrV9f3NZmvh39uANwwezuxK-9bCMO4EZcwvfdwimy9qjJ_puqfvFviS7yOtPncP-iSv5yKLnFoAAYdxrOxpdTCrHxwzcl80UWYEQdOy_WEJxHT-MeFUFw1XSQtO2tjS-MlofMQRwhjfRy8ZzF4WKjQyzNB3vkkm-dViBDlHvnjSKQxTvgHBOdM2q-UgvaCPmPp50kcScoTAWb25OW0r8tGNVgVKth9xZJo6J5xKmy29zuT9MzboXJt8VAp5hB" 
              alt="Julia Script" 
              className="w-10 h-10 rounded-full object-cover vignette-avatar"
            />
            <div>
              <h2 className="font-h2 text-body-lg text-white leading-tight">Julia Script</h2>
              <span className="text-[10px] text-[#CCFF00] font-bold uppercase flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full inline-block"></span> Online
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button onClick={() => handleCall('audio')} className="p-2 hover:bg-white/10 rounded-full transition-colors text-primary flex items-center justify-center active:scale-95">
            <span className="material-symbols-outlined">call</span>
          </button>
          <button onClick={() => handleCall('video')} className="p-2 hover:bg-white/10 rounded-full transition-colors text-primary flex items-center justify-center active:scale-95">
            <span className="material-symbols-outlined">videocam</span>
          </button>
        </div>
      </header>

      {/* Messages Area */}
      <main className="flex-1 overflow-y-auto p-md space-y-md flex flex-col pt-6 pb-24">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
            <div className={`${
              msg.sender === 'me' 
                ? 'bg-primary text-on-primary rounded-tr-sm' 
                : 'bg-surface-container-highest text-on-surface border border-white/5 rounded-tl-sm'
              } max-w-[80%] p-sm rounded-2xl font-body-md`}
            >
              <p>{msg.text}</p>
              <span className={`text-[10px] mt-1 block text-right ${msg.sender === 'me' ? 'text-primary-fixed-dim' : 'text-outline'}`}>
                {msg.time}
              </span>
            </div>
          </div>
        ))}
      </main>

      {/* Input Area */}
      <footer className="fixed bottom-0 left-0 right-0 md:left-64 max-w-2xl md:max-w-4xl mx-auto glass-panel p-sm border-t border-white/5 pb-safe-area-bottom">
        <div className="flex items-center gap-xs bg-surface-container-lowest rounded-full px-sm py-2 focus-within:ring-2 focus-within:ring-primary-container transition-all">
          <button className="p-1.5 hover:bg-white/10 rounded-full text-outline transition-colors flex-shrink-0">
            <span className="material-symbols-outlined text-[20px]">add_circle</span>
          </button>
          
          <input 
            type="text" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..." 
            className="flex-1 bg-transparent border-none text-on-surface placeholder:text-outline focus:outline-none focus:ring-0 font-body-md"
          />
          
          <button onClick={handleSend} className="p-2 bg-gradient-to-r from-primary-container to-violet-600 rounded-full text-white shadow-[0_0_10px_rgba(189,0,255,0.4)] flex-shrink-0 hover:opacity-90 active:scale-95 transition-all">
            <span className="material-symbols-outlined text-[20px] ml-1">send</span>
          </button>
        </div>
      </footer>

      {/* Call Overlay Modal */}
      {callingType && (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md flex flex-col items-center justify-center animate-in fade-in duration-300">
          <div className="flex-1 flex flex-col items-center justify-center space-y-8 w-full max-w-md mx-auto relative">
            
            {/* If video call, simulate a video background */}
            {callingType === 'video' && (
              <div className="absolute inset-0 z-[-1] overflow-hidden rounded-3xl mx-4 my-8 border border-white/10 shadow-2xl">
                 <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop" alt="Video Call Background" className="w-full h-full object-cover opacity-40 grayscale" />
              </div>
            )}

            <div className="text-center space-y-2 mt-20">
              <h2 className="text-3xl font-h1 text-white">Julia Script</h2>
              <p className="text-on-surface-variant font-body-md animate-pulse">
                {callingType === 'video' ? 'Calling video...' : 'Calling audio...'}
              </p>
            </div>

            <div className="relative mt-8">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBx3eLlmtNBGTacS4xtrV9f3NZmvh39uANwwezuxK-9bCMO4EZcwvfdwimy9qjJ_puqfvFviS7yOtPncP-iSv5yKLnFoAAYdxrOxpdTCrHxwzcl80UWYEQdOy_WEJxHT-MeFUFw1XSQtO2tjS-MlofMQRwhjfRy8ZzF4WKjQyzNB3vkkm-dViBDlHvnjSKQxTvgHBOdM2q-UgvaCPmPp50kcScoTAWb25OW0r8tGNVgVKth9xZJo6J5xKmy29zuT9MzboXJt8VAp5hB" 
                alt="Julia Script" 
                className={`rounded-full object-cover border-4 border-primary/30 shadow-[0_0_40px_rgba(189,0,255,0.3)] transition-all duration-500 ${
                  callingType === 'video' 
                    ? 'w-24 h-24 absolute -top-40 right-[-100px] border-2 border-white' 
                    : 'w-40 h-40'
                }`}
              />
              {callingType === 'audio' && (
                <div className="absolute inset-0 rounded-full border border-primary animate-ping opacity-20"></div>
              )}
            </div>

          </div>

          <div className="pb-16 pt-6 flex items-center justify-center gap-8 w-full mt-auto">
            <button className="w-16 h-16 rounded-full glass-card flex items-center justify-center text-on-surface hover:bg-white/10 transition-colors">
              <span className="material-symbols-outlined text-[28px]">{callingType === 'video' ? 'videocam_off' : 'mic_off'}</span>
            </button>
            <button 
              onClick={endCall}
              className="w-20 h-20 rounded-full bg-[#ff5252] flex items-center justify-center text-white shadow-[0_0_20px_rgba(255,82,82,0.4)] hover:scale-105 active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined text-[36px]">call_end</span>
            </button>
            <button className="w-16 h-16 rounded-full glass-card flex items-center justify-center text-on-surface hover:bg-white/10 transition-colors">
              <span className="material-symbols-outlined text-[28px]">{callingType === 'video' ? 'cameraswitch' : 'volume_up'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
