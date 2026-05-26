'use client';

import { useState } from 'react';

type PlanType = 'weekly' | 'monthly' | 'legacy';

export default function PaymentsList() {
  const [selectedPayment, setSelectedPayment] = useState<string>('card');
  const [selectedPlan, setSelectedPlan] = useState<PlanType>('monthly');
  const [isRedirecting, setIsRedirecting] = useState(false);

  const handleCheckout = () => {
    setIsRedirecting(true);
    
    setTimeout(() => {
      setIsRedirecting(false);
      // Redirigir a pasarelas reales (como placeholder de demostración)
      if (selectedPayment === 'paypal') {
        window.open('https://www.paypal.com/signin', '_blank');
      } else if (selectedPayment === 'apple') {
        window.open('https://www.apple.com/apple-pay/', '_blank');
      } else {
        // Simular Stripe / Tarjeta de crédito
        window.open('https://stripe.com/payments/checkout', '_blank');
      }
    }, 1500);
  };

  return (
    <main className="mt-20 px-safe-area max-w-lg mx-auto flex-1 mb-24 md:mt-12 md:mb-12 md:max-w-4xl w-full overflow-y-auto pb-32 relative" style={{ scrollbarWidth: 'none' }}>
      
      {/* Redirecting Overlay */}
      {isRedirecting && (
        <div className="fixed inset-0 z-50 bg-background/90 backdrop-blur-md flex flex-col items-center justify-center animate-in fade-in duration-300">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-6"></div>
          <h2 className="text-2xl font-h1 text-white mb-2">Redirecting...</h2>
          <p className="text-on-surface-variant font-body-md text-center max-w-xs">
            Connecting to a secure payment gateway for {selectedPayment === 'card' ? 'Credit Card' : selectedPayment === 'paypal' ? 'PayPal' : 'Apple Pay'}...
          </p>
        </div>
      )}

      {/* Hero Section */}
      <section className="mb-lg text-center pt-4">
        <h2 className="font-h1 text-h1 text-on-primary-fixed mb-xs">Level Up Your Stack</h2>
        <p className="font-body-md text-on-surface-variant">Unlock premium features to find your perfect pair programmer or partner.</p>
      </section>

      {/* Subscription Plans */}
      <div className="grid grid-cols-1 gap-md mb-lg">
        {/* Weekly Plan */}
        <button 
          onClick={() => setSelectedPlan('weekly')}
          className={`${selectedPlan === 'weekly' ? 'glass-card-active shadow-[0_0_15px_rgba(189,0,255,0.2)]' : 'glass-card'} w-full rounded-lg p-md text-left flex justify-between items-start transition-all hover:bg-white/5 active:scale-[0.98]`}
        >
          <div className="flex flex-col gap-1 w-full">
            <span className="font-label-caps text-label-caps text-primary uppercase">Sprint</span>
            <span className="font-h2 text-h2 text-white">Weekly</span>
            <span className="font-code-snippet text-code-snippet text-violet-300/60 mb-2">$9.99 / week</span>
            <ul className="text-on-surface-variant text-[12px] space-y-1">
              <li className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px] text-[#CCFF00]">check</span> Unlimited Messages</li>
              <li className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px] text-[#CCFF00]">check</span> Basic Filters</li>
            </ul>
          </div>
          <div className={`w-6 h-6 rounded-full border-2 ${selectedPlan === 'weekly' ? 'border-primary' : 'border-outline'} flex items-center justify-center mt-2 flex-shrink-0 transition-colors`}>
            <div className={`w-3 h-3 rounded-full ${selectedPlan === 'weekly' ? 'bg-primary' : 'bg-transparent'} transition-colors`}></div>
          </div>
        </button>

        {/* Monthly Plan (Recommended) */}
        <button 
          onClick={() => setSelectedPlan('monthly')}
          className={`${selectedPlan === 'monthly' ? 'glass-card-active shadow-[0_0_15px_rgba(189,0,255,0.2)]' : 'glass-card'} w-full rounded-lg p-md text-left flex justify-between items-start relative overflow-hidden active:scale-[0.98] transition-all hover:bg-white/5`}
        >
          <div className="absolute top-0 right-0 bg-primary px-4 py-1 rounded-bl-lg">
            <span className="text-[10px] font-bold text-on-primary uppercase tracking-tighter">Most Popular</span>
          </div>
          <div className="flex flex-col gap-1 w-full">
            <span className="font-label-caps text-label-caps text-primary uppercase">Mainstream</span>
            <span className="font-h2 text-h2 text-white">Monthly</span>
            <span className="font-code-snippet text-code-snippet text-on-surface mb-2">Only $24.99 / month</span>
            <ul className="text-white text-[12px] space-y-1">
              <li className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px] text-[#CCFF00]">check</span> Everything in Sprint</li>
              <li className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px] text-[#CCFF00]">check</span> Advanced Tech Stack Matching</li>
              <li className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px] text-[#CCFF00]">check</span> Priority Profile Visibility</li>
            </ul>
          </div>
          <div className={`w-6 h-6 rounded-full border-2 ${selectedPlan === 'monthly' ? 'border-primary' : 'border-outline'} flex items-center justify-center mt-2 flex-shrink-0 transition-colors`}>
            <div className={`w-3 h-3 rounded-full ${selectedPlan === 'monthly' ? 'bg-primary' : 'bg-transparent'} transition-colors`}></div>
          </div>
        </button>

        {/* Lifetime Plan */}
        <button 
          onClick={() => setSelectedPlan('legacy')}
          className={`${selectedPlan === 'legacy' ? 'glass-card-active shadow-[0_0_15px_rgba(189,0,255,0.2)]' : 'glass-card'} w-full rounded-lg p-md text-left flex justify-between items-start transition-all hover:bg-white/5 active:scale-[0.98]`}
        >
          <div className="flex flex-col gap-1 w-full">
            <span className="font-label-caps text-label-caps text-primary uppercase">Legacy</span>
            <span className="font-h2 text-h2 text-white">Lifetime</span>
            <span className="font-code-snippet text-code-snippet text-violet-300/60 mb-2">$199.00 once</span>
            <ul className="text-on-surface-variant text-[12px] space-y-1">
              <li className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px] text-[#CCFF00]">check</span> Forever Access</li>
              <li className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px] text-[#CCFF00]">check</span> VIP Support</li>
            </ul>
          </div>
          <div className={`w-6 h-6 rounded-full border-2 ${selectedPlan === 'legacy' ? 'border-primary' : 'border-outline'} flex items-center justify-center mt-2 flex-shrink-0 transition-colors`}>
            <div className={`w-3 h-3 rounded-full ${selectedPlan === 'legacy' ? 'bg-primary' : 'bg-transparent'} transition-colors`}></div>
          </div>
        </button>
      </div>

      {/* Payment Terminal */}
      <section className="mb-xl">
        <h3 className="font-label-caps text-label-caps text-outline mb-md uppercase tracking-widest px-1">Payment Terminal</h3>
        <div className="glass-card rounded-lg p-sm flex flex-col gap-sm">
          {/* Payment Method Cards */}
          <div className="flex gap-xs overflow-x-auto pb-xs" style={{ scrollbarWidth: 'none' }}>
            <div 
              onClick={() => setSelectedPayment('card')}
              className={`min-w-[100px] aspect-[3/2] rounded-md flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${selectedPayment === 'card' ? 'bg-primary-container/20 border-2 border-primary shadow-[0_0_15px_rgba(189,0,255,0.2)]' : 'bg-white/5 border border-white/10 hover:bg-white/10'}`}
            >
              <span className={`material-symbols-outlined ${selectedPayment === 'card' ? 'text-primary' : 'text-on-surface'}`}>credit_card</span>
              <span className={`text-[10px] font-bold uppercase tracking-tighter ${selectedPayment === 'card' ? 'text-primary' : ''}`}>Card</span>
            </div>
            <div 
              onClick={() => setSelectedPayment('paypal')}
              className={`min-w-[100px] aspect-[3/2] rounded-md flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${selectedPayment === 'paypal' ? 'bg-primary-container/20 border-2 border-primary shadow-[0_0_15px_rgba(189,0,255,0.2)]' : 'bg-white/5 border border-white/10 hover:bg-white/10'}`}
            >
              <span className={`material-symbols-outlined ${selectedPayment === 'paypal' ? 'text-primary' : 'text-on-surface'}`}>account_balance_wallet</span>
              <span className={`text-[10px] font-bold uppercase tracking-tighter ${selectedPayment === 'paypal' ? 'text-primary' : ''}`}>PayPal</span>
            </div>
            <div 
              onClick={() => setSelectedPayment('apple')}
              className={`min-w-[100px] aspect-[3/2] rounded-md flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${selectedPayment === 'apple' ? 'bg-primary-container/20 border-2 border-primary shadow-[0_0_15px_rgba(189,0,255,0.2)]' : 'bg-white/5 border border-white/10 hover:bg-white/10'}`}
            >
              <span className={`material-symbols-outlined text-xl ${selectedPayment === 'apple' ? 'text-primary' : 'text-on-surface'}`}>apple</span>
              <span className={`text-[10px] font-bold uppercase tracking-tighter ${selectedPayment === 'apple' ? 'text-primary' : ''}`}>Apple Pay</span>
            </div>
          </div>

          {/* Checkout Button */}
          <button onClick={handleCheckout} className="w-full h-14 bg-gradient-to-r from-primary-container to-violet-600 rounded-lg flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(189,0,255,0.4)] active:scale-95 duration-150 mt-xs hover:opacity-90">
            <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
            <span className="font-h2 text-body-lg text-white font-bold">Initialize Checkout</span>
          </button>
          <p className="text-[11px] text-center text-outline-variant px-md">Secure SSL encrypted terminal. Subscription auto-renews unless cancelled.</p>
        </div>
      </section>
    </main>
  );
}
