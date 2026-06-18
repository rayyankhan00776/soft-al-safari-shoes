import React from 'react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n';

export const StoryBanner: React.FC = () => {
  const { isRtl } = useApp();
  const t = translations[isRtl ? 'ar' : 'en'];

  return (
    <section className="relative w-full h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 w-full h-full">
        <motion.div
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="w-full h-full"
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1544816155-12df9643f363?ixlib=rb-4.1.0&auto=format&fit=crop&w=1920&q=80"
            alt="Craftsmanship"
            className="w-full h-full object-cover"
          />
        </motion.div>
        {/* Deep, rich overlay for that premium editorial contrast */}
        <div className="absolute inset-0 bg-[#1A1815]/70 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/60"></div>
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          whileInView={{ opacity: 1, height: 64 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="w-[1px] bg-primary/60 mb-8"
        ></motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-6xl font-serif text-white mb-6 leading-tight tracking-wide"
        >
          {t.story.title}
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="text-white/80 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed"
        >
          {t.story.desc}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12"
        >
          <button className="text-white text-xs uppercase tracking-[0.2em] font-medium hover:text-primary transition-colors border-b border-primary/30 pb-1">
            {t.actions.explore}
          </button>
        </motion.div>
      </div>
    </section>
  );
};
