import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n';

export const HeroBanner: React.FC = () => {
  const { isRtl } = useApp();
  const t = translations[isRtl ? 'ar' : 'en'];
  const ref = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section ref={ref} className="relative w-full h-[80vh] md:h-[90vh] lg:h-[95vh] min-h-[500px] md:min-h-[700px] flex items-center justify-center overflow-hidden bg-background mt-20 md:mt-24">
      {/* Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0 w-full h-[120%] -top-[10%] z-0">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: [0.25, 1, 0.5, 1] }}
          className="w-full h-full"
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1620064916958-605375619af8?ixlib=rb-4.1.0&auto=format&fit=crop&w=1920&q=80"
            alt="Desert luxury men fashion"
            className="w-full h-full object-cover object-[center_top] sm:object-[center_20%] md:object-[center_30%]"
          />
        </motion.div>
        <div className={`absolute inset-0 bg-gradient-to-${isRtl ? 'l' : 'r'} from-background/95 via-background/60 md:via-background/40 to-transparent md:to-black/10`}></div>
        <div className="absolute inset-0 bg-black/5 md:bg-black/10 mix-blend-overlay"></div>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-start flex flex-col items-start md:mt-8">
        <div className="max-w-2xl">
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.5, ease: [0.25, 1, 0.5, 1] }}
            className="text-primary font-medium tracking-[0.3em] uppercase text-xs mb-8 pl-1"
          >
            {isRtl ? 'دار الأحذية الفاخرة' : 'Maison De Chaussures'}
          </motion.p>
          <motion.h1 
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-light text-foreground leading-[1.1] tracking-tight mb-6 md:mb-8 whitespace-pre-line"
          >
            {t.home.heroTitle}
          </motion.h1>
          <motion.p 
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.4, ease: [0.25, 1, 0.5, 1] }}
            className="text-base sm:text-lg md:text-xl text-foreground/70 mb-8 md:mb-12 max-w-md font-light leading-relaxed"
          >
            {t.home.heroDesc}
          </motion.p>
          <motion.div 
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.6, ease: [0.25, 1, 0.5, 1] }}
            className="flex flex-wrap items-center gap-4 sm:gap-8"
          >
            <motion.button 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="relative px-8 py-4 sm:px-10 sm:py-4 bg-foreground text-background font-medium hover:bg-primary transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] tracking-[0.2em] text-[10px] sm:text-xs uppercase shadow-[0_0_20px_rgba(214,185,140,0)] hover:shadow-[0_0_30px_rgba(214,185,140,0.4)] rounded-full w-full sm:w-auto text-center"
            >
              {t.actions.explore}
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
