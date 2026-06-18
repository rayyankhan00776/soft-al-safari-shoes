import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setSearchOpen, isRtl } = useApp();
  const t = translations[isRtl ? 'ar' : 'en'];
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isSearchOpen]);

  // Luxurious side pop-out from the left (or right in RTL)
  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: isRtl ? '100%' : '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: isRtl ? '100%' : '-100%' }}
            transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
            className={`fixed top-0 ${isRtl ? 'right-0 rounded-l-[32px]' : 'left-0 rounded-r-[32px]'} h-full w-full max-w-[480px] bg-background z-[70] flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.2)] border-${isRtl ? 'l' : 'r'} border-border/50`}
          >
            <div className="flex-1 flex flex-col px-8 py-10">
              <div className="flex justify-between items-center mb-16">
                <span className="font-serif text-lg text-primary tracking-widest uppercase">
                  {t.actions.search}
                </span>
                <button 
                  onClick={() => setSearchOpen(false)} 
                  className="p-2 -mr-2 rounded-full text-muted-foreground hover:text-foreground transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] hover:rotate-90"
                >
                  <X className="w-6 h-6 stroke-[1.5]" />
                </button>
              </div>

              <div className="relative w-full group">
                <input
                  ref={inputRef}
                  type="text"
                  placeholder={t.actions.typeToSearch}
                  className={`w-full bg-transparent border-b border-border/50 focus:border-primary py-4 text-xl md:text-2xl font-serif text-foreground placeholder:text-muted-foreground outline-none transition-colors ${isRtl ? 'pr-10' : 'pl-10'}`}
                />
                <Search className={`absolute top-1/2 -translate-y-1/2 w-6 h-6 text-muted-foreground group-focus-within:text-primary transition-colors ${isRtl ? 'right-0' : 'left-0'}`} />
              </div>
              
              <div className="mt-12 space-y-6">
                <h4 className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium">
                  {isRtl ? 'اقتراحات فاخرة' : 'Luxurious Suggestions'}
                </h4>
                <ul className="space-y-4">
                  {['Najd Classic Loafer', 'Desert Textures', 'Premium Suede'].map((term, i) => (
                    <li key={i} className="text-foreground/80 hover:text-primary font-serif cursor-pointer transition-colors text-lg font-light tracking-wide">
                      {term}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
