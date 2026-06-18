import React, { useEffect } from 'react';
import { Outlet, useLocation, ScrollRestoration } from 'react-router';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { WhatsAppButton } from './components/WhatsAppButton';
import { useApp } from './context/AppContext';
import { motion } from 'motion/react';

export const Root: React.FC = () => {
  const { isRtl } = useApp();
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150); // slight delay to allow the page and animations to mount
    }
  }, [location.hash, location.pathname]);

  return (
    <div className={`min-h-screen flex flex-col bg-background text-foreground transition-colors duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] font-sans`}>
      {/* Noise Texture Overlay */}
      <div className="pointer-events-none fixed inset-0 z-[9999] opacity-[0.015] mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
      
      {/* Subtle Ambient Gradients */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-[120px] animate-[pulse_10s_ease-in-out_infinite]"></div>
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[100px] animate-[pulse_12s_ease-in-out_infinite_1s]"></div>
      </div>

      <Navbar />
      
      <motion.main 
        key={location.pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
        className="flex-1 relative z-10"
      >
        <Outlet />
      </motion.main>
      
      <div className="relative z-10">
        <Footer />
      </div>
      
      <CartDrawer />
      <SearchModal />
      <WhatsAppButton />
      <ScrollRestoration />
    </div>
  );
};
