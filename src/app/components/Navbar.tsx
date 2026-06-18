import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router';
import { Search, Heart, ShoppingBag, Moon, Sun, Globe, Menu, X, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n';
import { motion, AnimatePresence } from 'motion/react';
import { LoginModal } from './LoginModal';

// ==========================================
// Main Component
// ==========================================

export const Navbar: React.FC = () => {
  // --- Context & State ---
  const { isRtl, isDark, toggleTheme, toggleLanguage, setCartOpen, setSearchOpen, setLoginOpen, cart, favorites } = useApp();
  const t = translations[isRtl ? 'ar' : 'en'];
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // ==========================================
  // Lifecycle Effects
  // ==========================================

  // Handle transparent to solid header transition on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  // --- Configuration ---
  const navLinks = [
    { name: t.nav.home, path: '/' },
    { name: t.nav.shops, path: '/#shops' },
    { name: t.nav.collections, path: '/#collections' },
    { name: t.nav.bulkOrder, path: '/bulk-order' },
    { name: t.nav.reviews, path: '/reviews' },
    { name: t.nav.about, path: '/about' },
  ];

  // ==========================================
  // Render
  // ==========================================

  return (
    <>
      <header className={`fixed top-0 z-50 w-full transition-[height,background-color,padding,backdrop-filter] duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${scrolled ? 'bg-background/95 backdrop-blur-xl border-b border-border/30 h-16 shadow-sm' : 'bg-background border-b border-transparent h-20 md:h-24'}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
          
          {/* Left: Logo */}
          <NavLink to="/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 cursor-pointer group z-50 relative">
            <span className="font-serif text-lg md:text-xl lg:text-2xl font-light tracking-[0.15em] text-foreground group-hover:text-primary transition-colors duration-500 whitespace-nowrap">
              {isRtl ? 'سوفت السفاري' : 'Soft Al Safari'}
            </span>
          </NavLink>

          {/* Center: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
            {navLinks.map((link) => {
              return (
                <NavLink key={link.name} to={link.path} className={({ isActive }) => `group relative text-xs transition-colors tracking-[0.2em] uppercase py-2 ${isActive && !link.path.includes('#') ? 'text-primary' : 'text-foreground/80 hover:text-primary'}`}>
                  {({ isActive }) => (
                    <>
                      {link.name}
                      {isActive && !link.path.includes('#') ? (
                        <span className="absolute bottom-0 left-0 w-full h-[1px] bg-primary shadow-[0_0_8px_rgba(214,185,140,0.6)] animate-pulse"></span>
                      ) : (
                        <span className="absolute bottom-0 left-0 w-full h-[1px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left ease-[cubic-bezier(0.25,1,0.5,1)]"></span>
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-4 md:gap-5 lg:gap-6 z-50 relative">
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} onClick={() => setSearchOpen(true)} className="text-foreground/80 hover:text-primary transition-colors" aria-label={t.actions.search}>
              <Search className="w-[18px] h-[18px] md:w-5 md:h-5 stroke-[1.5]" />
            </motion.button>
            
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} onClick={() => setLoginOpen(true)} className="text-foreground/80 hover:text-primary transition-colors" aria-label="Login">
              <User className="w-[18px] h-[18px] md:w-5 md:h-5 stroke-[1.5]" />
            </motion.button>

            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className="hidden sm:block relative text-foreground/80 hover:text-primary transition-colors cursor-pointer">
              <Heart className="w-[18px] h-[18px] md:w-5 md:h-5 stroke-[1.5]" />
              <AnimatePresence>
                {favorites.length > 0 && (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-primary text-primary-foreground text-[8px] flex items-center justify-center font-medium">
                    {favorites.length}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.div>
            
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} onClick={() => setCartOpen(true)} className="text-foreground/80 hover:text-primary transition-colors relative" aria-label="Cart">
              <ShoppingBag className="w-[18px] h-[18px] md:w-5 md:h-5 stroke-[1.5]" />
              <AnimatePresence>
                {cart.length > 0 && (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-primary text-primary-foreground text-[8px] flex items-center justify-center font-medium shadow-[0_0_10px_rgba(214,185,140,0.5)]">
                    {cart.length}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
            
            <div className="hidden lg:block w-[1px] h-4 bg-border/50 mx-1"></div>

            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} onClick={toggleTheme} className="hidden lg:block text-foreground/80 hover:text-primary transition-colors" aria-label="Toggle Theme">
              <AnimatePresence mode="wait">
                {isDark ? (
                  <motion.div key="sun" initial={{ opacity: 0, rotate: -90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 90 }} transition={{ duration: 0.3 }}>
                    <Sun className="w-[18px] h-[18px] stroke-[1.5]" />
                  </motion.div>
                ) : (
                  <motion.div key="moon" initial={{ opacity: 0, rotate: 90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: -90 }} transition={{ duration: 0.3 }}>
                    <Moon className="w-[18px] h-[18px] stroke-[1.5]" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>

            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={toggleLanguage} className="hidden lg:flex items-center gap-1.5 text-foreground/80 hover:text-primary transition-colors text-[10px] font-medium uppercase tracking-widest bg-card/50 border border-border/50 px-2 py-1 rounded-full backdrop-blur-sm" aria-label="Toggle Language">
              <Globe className="w-3 h-3 stroke-[1.5]" />
              <motion.span layout>{isRtl ? 'EN' : 'عربي'}</motion.span>
            </motion.button>

            {/* Mobile Menu Toggle */}
            <motion.button 
              whileHover={{ scale: 1.1 }} 
              whileTap={{ scale: 0.95 }} 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
              className="lg:hidden text-foreground/80 hover:text-primary transition-colors ml-2 rtl:ml-0 rtl:mr-2"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6 stroke-[1.5]" /> : <Menu className="w-6 h-6 stroke-[1.5]" />}
            </motion.button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl flex flex-col pt-24 pb-8 px-6 lg:hidden"
          >
            <nav className="flex flex-col gap-6 mt-8 flex-1">
              {navLinks.map((link, idx) => {
                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + idx * 0.05, duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                  >
                    <NavLink to={link.path} onClick={() => setIsMobileMenuOpen(false)} className={({ isActive }) => `text-2xl font-serif font-light tracking-widest uppercase block transition-colors ${isActive && !link.path.includes('#') ? 'text-primary' : 'text-foreground hover:text-primary'}`}>
                      {link.name}
                    </NavLink>
                  </motion.div>
                );
              })}
            </nav>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
              className="flex items-center gap-6 mt-auto pt-8 border-t border-border/30"
            >
              <button onClick={toggleTheme} className="flex items-center gap-3 text-foreground/80 hover:text-primary transition-colors uppercase tracking-widest text-xs font-medium">
                {isDark ? <Sun className="w-5 h-5 stroke-[1.5]" /> : <Moon className="w-5 h-5 stroke-[1.5]" />}
                {isDark ? (isRtl ? 'وضع النهار' : 'Light Mode') : (isRtl ? 'وضع الليل' : 'Dark Mode')}
              </button>

              <div className="w-[1px] h-6 bg-border/50"></div>

              <button onClick={() => { toggleLanguage(); setIsMobileMenuOpen(false); }} className="flex items-center gap-3 text-foreground/80 hover:text-primary transition-colors uppercase tracking-widest text-xs font-medium">
                <Globe className="w-5 h-5 stroke-[1.5]" />
                {isRtl ? 'English' : 'العربية'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <LoginModal />
    </>
  );
};