import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { Heart, ShoppingBag, ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n';

const products = [
  {
    id: 'f1',
    name: 'Najd Classic Loafer',
    nameAr: 'حذا�� نجد الكلاسيكي',
    metadata: 'Handcrafted Leather',
    metadataAr: 'جلد مصنوع يدوياً',
    price: 1250,
    image: 'https://images.unsplash.com/photo-1641893843833-a006778dc00b?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'f2',
    name: 'Oasis Oxford',
    nameAr: 'أكسفورد الواحة',
    metadata: 'Premium Suede',
    metadataAr: 'شامواه فاخر',
    price: 1400,
    image: 'https://images.unsplash.com/photo-1668069226492-508742b03147?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'f3',
    name: 'Riyadh Moccasin',
    nameAr: 'موكاسان الرياض',
    metadata: 'Full Grain Leather',
    metadataAr: 'جلد طبيعي كامل',
    price: 950,
    image: 'https://images.unsplash.com/photo-1760616172899-0681b97a2de3?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'f4',
    name: 'Dune Desert Boot',
    nameAr: 'بوت الكثبان الصحراوي',
    metadata: 'Textured Camel Leather',
    metadataAr: 'جلد جمل مزخرف',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1616147147027-60d49d3582c4?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'f5',
    name: 'Jeddah Slip-on',
    nameAr: 'حذاء جدة المفتوح',
    metadata: 'Lightweight Comfort',
    metadataAr: 'خفيف ومريح',
    price: 850,
    image: 'https://images.unsplash.com/photo-1641893843833-a006778dc00b?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80',
  }
];

export const FeaturedProducts: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { isRtl, addToCart, toggleFavorite, favorites } = useApp();
  const t = translations[isRtl ? 'ar' : 'en'];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      let actualDirection = direction;
      
      if (isRtl) actualDirection = direction === 'left' ? 'right' : 'left';

      scrollRef.current.scrollBy({
        left: actualDirection === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-4 tracking-tight">
            {t.home.featuredTitle}
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl font-light">
            {t.home.featuredDesc}
          </p>
        </motion.div>
        <div className="hidden md:flex gap-4">
          <button 
            onClick={() => scroll('left')}
            className="w-12 h-12 rounded-full border border-border/40 flex items-center justify-center hover:border-primary hover:text-primary transition-colors text-muted-foreground"
            aria-label="Scroll left"
          >
            {isRtl ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </button>
          <button 
            onClick={() => scroll('right')}
            className="w-12 h-12 rounded-full border border-border/40 flex items-center justify-center hover:border-primary hover:text-primary transition-colors text-muted-foreground"
            aria-label="Scroll right"
          >
            {isRtl ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-8 pb-12 pt-4 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {products.map((product, idx) => {
            const isFav = favorites.includes(product.id);
            return (
                <motion.div 
                  initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: idx * 0.15, ease: [0.25, 1, 0.5, 1] }}
                  key={product.id} 
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="group min-w-[280px] max-w-[280px] md:min-w-[340px] md:max-w-[340px] snap-start flex flex-col cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(214,185,140,0.2)] rounded-2xl p-2 -m-2"
                >
                  <div className="relative aspect-[3/4] overflow-hidden mb-6 bg-muted/30 rounded-2xl">
                    <ImageWithFallback
                      src={product.image}
                      alt={isRtl ? product.nameAr : product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,1,0.5,1)]"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-700"></div>
                    
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => { e.stopPropagation(); toggleFavorite(product.id); }}
                      className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-background/30 backdrop-blur-md rounded-full text-foreground/80 hover:text-red-500 transition-colors z-10"
                    >
                      <Heart className={`w-5 h-5 transition-all duration-500 ${isFav ? 'fill-red-500 text-red-500' : ''}`} />
                    </motion.button>

                    <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] flex justify-center z-10">
                      <button 
                        onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                        className="w-full py-4 bg-background/80 backdrop-blur-xl text-foreground text-xs uppercase tracking-[0.2em] font-medium hover:bg-primary hover:text-primary-foreground transition-colors duration-500 flex items-center justify-center gap-3 rounded-xl shadow-lg border border-white/10"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        {t.actions.addToCart}
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex flex-col text-center px-2">
                    <h3 className="text-xl font-serif text-foreground mb-2 group-hover:text-primary transition-colors duration-500">
                      {isRtl ? product.nameAr : product.name}
                    </h3>
                    <p className="text-xs text-muted-foreground mb-4 font-light tracking-widest uppercase">
                      {isRtl ? product.metadataAr : product.metadata}
                    </p>
                    <span className="text-lg font-serif text-primary tracking-wide">SAR {product.price}</span>
                  </div>
                </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
