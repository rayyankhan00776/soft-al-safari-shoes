import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export const About: React.FC = () => {
  const { isRtl } = useApp();
  const t = translations[isRtl ? 'ar' : 'en'];

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: [0.25, 1, 0.5, 1] }}
      className="py-32 bg-background relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.25, 1, 0.5, 1] }}
            className="text-xs text-primary font-medium tracking-[0.3em] uppercase mb-6"
          >
            {t.about.subtitle}
          </motion.p>
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
            className="text-4xl sm:text-5xl md:text-7xl font-serif font-light text-foreground mb-8 tracking-widest px-2"
          >
            {t.about.title}
          </motion.h1>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.25, 1, 0.5, 1] }}
            className="w-px h-16 bg-primary/50 mx-auto"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div 
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
            className="space-y-8 text-lg md:text-xl text-foreground/80 leading-relaxed font-light"
          >
            <p className="first-letter:text-5xl first-letter:font-serif first-letter:text-primary first-letter:float-left first-letter:mr-3 first-letter:mt-1">{t.about.p1}</p>
            <p>{t.about.p2}</p>
          </motion.div>
          
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, filter: 'blur(10px)' }}
            whileInView={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.25, 1, 0.5, 1] }}
            className="aspect-[4/5] rounded-[32px] overflow-hidden shadow-[0_20px_60px_-15px_rgba(214,185,140,0.2)] relative"
          >
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1628483211662-9bcc692c46dc?ixlib=rb-4.1.0&auto=format&fit=crop&w=1200&q=80" 
              alt="Craftsmanship" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-[3s] ease-[cubic-bezier(0.25,1,0.5,1)]"
            />
            <div className="absolute inset-0 bg-primary/5 mix-blend-overlay pointer-events-none"></div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};
