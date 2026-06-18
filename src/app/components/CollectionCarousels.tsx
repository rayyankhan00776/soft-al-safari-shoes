import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n';

const collections = [
  { id: 'c1', label: 'The Heritage Line', labelAr: 'خط التراث', image: 'https://images.unsplash.com/photo-1571829604981-ea159f94e5ad?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80' },
  { id: 'c2', label: 'Modern Executive', labelAr: 'التنفيذي الحديث', image: 'https://images.unsplash.com/photo-1615540732322-4ae8deb97091?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80' },
  { id: 'c3', label: 'Weekend Casuals', labelAr: 'عطلة نهاية الأسبوع', image: 'https://images.unsplash.com/photo-1543656847-684e90112dab?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80' },
  { id: 'c4', label: 'Limited Editions', labelAr: 'إصدارات محدودة', image: 'https://images.unsplash.com/photo-1621785847991-884bae1f95f1?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80' },
  { id: 'c5', label: 'Desert Textures', labelAr: 'نسيج الصحراء', image: 'https://images.unsplash.com/photo-1628483211662-9bcc692c46dc?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80' },
];

export const CollectionCarousels: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { isRtl } = useApp();
  const t = translations[isRtl ? 'ar' : 'en'];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 500;
      let actualDirection = direction;
      
      if (isRtl) actualDirection = direction === 'left' ? 'right' : 'left';

      scrollRef.current.scrollBy({
        left: actualDirection === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="collections" className="py-32 bg-card overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <h2 className="text-4xl md:text-6xl font-serif text-foreground mb-6 tracking-tight">
              {t.home.collectionsTitle}
            </h2>
            <div className="w-24 h-[1px] bg-primary"></div>
          </motion.div>

          <div className="hidden md:flex gap-4">
            <button 
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full border border-border/40 flex items-center justify-center hover:border-primary hover:text-primary transition-colors text-muted-foreground"
            >
              {isRtl ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>
            <button 
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full border border-border/40 flex items-center justify-center hover:border-primary hover:text-primary transition-colors text-muted-foreground"
            >
              {isRtl ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-6 pb-12 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {collections.map((item, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: idx * 0.15, ease: [0.25, 1, 0.5, 1] }}
              key={item.id} 
              onClick={() => navigate(`/product/${item.id}`)}
              className="group snap-start flex flex-col cursor-pointer shrink-0 relative p-2 -m-2"
            >
              <div className="w-[85vw] sm:w-[450px] h-[550px] md:h-[650px] bg-muted/30 relative rounded-[24px] overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(214,185,140,0.3)]">
                <ImageWithFallback
                  src={item.image}
                  alt={isRtl ? item.labelAr : item.label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s] ease-[cubic-bezier(0.25,1,0.5,1)]"
                />
                {/* Elegant overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 flex flex-col justify-end">
                  <span className="text-2xl md:text-3xl font-serif text-white tracking-widest font-light mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]">
                    {isRtl ? item.labelAr : item.label}
                  </span>
                  <div className="flex items-center gap-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] delay-100">
                    <span className="text-white/80 font-medium uppercase tracking-[0.2em] text-xs">
                      {t.actions.explore}
                    </span>
                    <div className="w-12 h-[1px] bg-primary"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
