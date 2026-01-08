import React, { useState, useEffect } from 'react';
import { ArrowRight, Clock, Star, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ minutes: 14, seconds: 59 });
  const checkoutUrl = "https://pay.kiwify.com.br/ciJHiR4";

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handlePurchaseClick = () => {
    if ((window as any).fbq) {
      (window as any).fbq('track', 'InitiateCheckout');
    }
  };

  return (
    <section className="relative pt-24 pb-16 md:pt-36 md:pb-28 overflow-hidden bg-white">
      {/* Banner Urgência Superior */}
      <div className="fixed top-0 left-0 right-0 w-full bg-orange-600 text-white py-2 text-center z-[150] shadow-lg">
        <div className="flex items-center justify-center gap-2 md:gap-4 px-4">
          <Zap className="w-4 h-4 text-yellow-300 animate-pulse fill-current" />
          <span className="font-black text-[9px] md:text-xs uppercase tracking-widest">
            OFERTA DE R$ 19,90 EXPIIRA EM: 
            <span className="ml-2 font-mono bg-white/20 px-2 py-0.5 rounded">
              {String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
            </span>
          </span>
        </div>
      </div>

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-50/50 via-transparent to-transparent -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 text-center relative z-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 bg-slate-100 border border-slate-200 text-slate-600 rounded-full font-black text-[10px] uppercase tracking-widest">
          <Star className="w-3 h-3 text-orange-500 fill-current" /> GUIA MAIS VENDIDO DE 2024
        </div>
        
        <h1 className="text-5xl md:text-8xl font-black text-slate-950 leading-[0.9] mb-8 tracking-tighter italic">
          CHEGA DE FILHOS <br className="hidden md:block" />
          <span className="text-orange-600 drop-shadow-sm">ESCRAVOS DA TELA.</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto mb-12 font-medium leading-relaxed">
          Tire o celular da mão deles com <span className="text-slate-900 font-bold">250+ brincadeiras práticas</span> que estimulam a criatividade e a conexão real em família.
        </p>

        <div className="flex flex-col items-center gap-4 mb-16">
          <a 
            href={checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handlePurchaseClick}
            className="btn-dynamic animate-breathe relative inline-flex items-center justify-center px-12 py-7 text-2xl md:text-3xl font-black text-white bg-orange-600 rounded-2xl shadow-[0_20px_50px_rgba(234,88,12,0.3)] transition-all hover:bg-orange-700 hover:scale-105 active:scale-95 cursor-pointer"
          >
            QUERO O ACESSO POR R$ 19,90
            <ArrowRight className="ml-3 w-8 h-8" />
          </a>
          <div className="flex items-center gap-6 mt-2 opacity-60 grayscale scale-75 md:scale-90">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-5" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-8" />
            <img src="https://logospng.org/download/pix/logo-pix-256.png" alt="Pix" className="h-7" />
          </div>
        </div>

        <div className="relative mx-auto max-w-4xl mt-4 group">
          <div className="absolute inset-0 bg-blue-500/10 blur-[100px] rounded-full scale-110 -z-10"></div>
          <img 
            src="https://i.ibb.co/fdWFy1D9/8a789a6b-b349-4fab-9bc6-907e40aa3073.png" 
            alt="Preview do Guia" 
            className="w-full max-w-2xl mx-auto drop-shadow-[0_45px_65px_rgba(0,0,0,0.12)] transform group-hover:-translate-y-2 transition-transform duration-700"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;