import React, { useState, useEffect } from 'react';
import { ShoppingCart } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const checkoutUrl = "https://pay.kiwify.com.br/ciJHiR4";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md py-3 shadow-lg border-b border-slate-100' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className={`font-black tracking-tighter text-2xl ${isScrolled ? 'text-slate-900' : 'text-slate-900'}`}>
            <span className="text-orange-600">.</span>
          </span>
        </div>
        
        <div className={`flex items-center gap-4 transition-all duration-300 ${isScrolled ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}>
          <div className="hidden md:block text-right mr-2">
            <p className="text-[10px] font-black text-slate-400 uppercase leading-none">Oferta Especial</p>
            <p className="text-lg font-black text-blue-700 leading-none">R$ 19,90</p>
          </div>
          <a 
            href={checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-orange-600 text-white px-6 py-3 rounded-full font-black text-sm uppercase tracking-widest hover:bg-orange-700 transition-all flex items-center gap-2 shadow-lg shadow-orange-200"
          >
            <ShoppingCart className="w-4 h-4" /> Comprar Agora
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;