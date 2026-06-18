import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const WhatsAppButton: React.FC = () => {
  const { isRtl } = useApp();
  
  return (
    <a 
      href="https://wa.me/966500000000" 
      target="_blank" 
      rel="noopener noreferrer"
      className={`fixed bottom-8 ${isRtl ? 'left-8' : 'right-8'} z-50 group flex items-center justify-center`}
      aria-label="Contact on WhatsApp"
    >
      {/* Pulse effect layer */}
      <div className="absolute w-[60px] h-[60px] bg-[#25D366] rounded-full animate-ping opacity-60"></div>
      
      {/* Main button */}
      <div className="relative bg-[#25D366] text-white w-16 h-16 rounded-full flex items-center justify-center shadow-[0_8px_30px_rgba(37,211,102,0.4)] hover:bg-[#1EBE5D] hover:scale-105 transition-all duration-300">
        <MessageCircle className="w-8 h-8" />
      </div>
      
      {/* Tooltip */}
      <div className={`absolute top-1/2 -translate-y-1/2 ${isRtl ? 'left-[calc(100%+16px)]' : 'right-[calc(100%+16px)]'} opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap bg-background text-foreground px-5 py-2.5 rounded-xl shadow-2xl text-sm font-medium border border-border/50 tracking-wide font-sans translate-x-2 group-hover:translate-x-0`}>
        {isRtl ? 'تواصل معنا' : 'Chat with us'}
      </div>
    </a>
  );
};
