import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n';

export const BulkOrderCTA: React.FC = () => {
  const { isRtl } = useApp();
  const t = translations[isRtl ? 'ar' : 'en'];
  const navigate = useNavigate();

  return (
    <section id="bulkOrder" className="relative py-32 bg-card overflow-hidden">
      {/* Abstract luxurious background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--color-primary)_0%,transparent_70%)] opacity-[0.03]"></div>

      <div className="max-w-4xl mx-auto px-4 relative z-10 text-center flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
          className="w-16 h-16 rounded-full bg-background border border-primary/20 flex items-center justify-center mb-8 shadow-[0_10px_30px_-10px_rgba(214,185,140,0.3)]"
        >
          <Briefcase className="w-6 h-6 text-primary stroke-[1.5]" />
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
          className="text-3xl sm:text-4xl md:text-5xl font-serif font-light text-foreground tracking-widest uppercase mb-6 text-center"
        >
          {isRtl ? 'طلبات الشركات والجملة' : 'Corporate & Bulk'}
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3, ease: [0.25, 1, 0.5, 1] }}
          className="text-base sm:text-lg text-muted-foreground font-light max-w-2xl leading-relaxed mb-10 text-center px-2"
        >
          {isRtl 
            ? 'ارتقِ بصورة علامتك التجارية مع الأحذية المصنوعة يدوياً والمصممة للتميز. استكشف برامجنا الحصرية للشركات والهدايا الخاصة.'
            : 'Elevate your brand\'s image with handcrafted footwear designed for distinction. Explore our exclusive corporate programs and bespoke gifting.'}
        </motion.p>

        <motion.button 
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            navigate('/bulk-order');
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.25, 1, 0.5, 1] }}
          className="group flex items-center gap-3 px-8 py-4 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground border border-primary/20 rounded-full transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] tracking-[0.2em] text-xs uppercase shadow-[0_0_20px_rgba(214,185,140,0)] hover:shadow-[0_10px_30px_rgba(214,185,140,0.3)]"
        >
          <span>{isRtl ? 'تواصل مع فريق المبيعات' : 'Contact Sales Team'}</span>
          <ChevronRight className={`w-4 h-4 transition-transform duration-500 group-hover:translate-x-1 ${isRtl ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
        </motion.button>
      </div>
    </section>
  );
};
