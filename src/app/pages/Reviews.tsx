import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n';
import { Star } from 'lucide-react';

const reviewsData = [
  {
    id: 1,
    name: 'Fahad Al-Saud',
    nameAr: 'فهد آل سعود',
    text: 'The quality of the Najd Classic Loafer is simply unmatched. It feels like wearing a piece of art.',
    textAr: 'جودة حذاء نجد الكلاسيكي لا يعلى عليها. وكأنك ترتدي قطعة فنية.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Tariq O.',
    nameAr: 'طارق ع.',
    text: 'Perfect for long days at the office. Elegant, comfortable, and the leather ages beautifully.',
    textAr: 'مثالي للأيام الطويلة في المكتب. أنيق ومريح، والجلد يعتق بجمال.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Omar K.',
    nameAr: 'عمر ك.',
    text: 'Excellent service and phenomenal craftsmanship. Will definitely be ordering my third pair soon.',
    textAr: 'خدمة ممتازة وحرفية استثنائية. بالتأكيد سأطلب الزوج الثالث قريباً.',
    rating: 5,
  }
];

export const Reviews: React.FC = () => {
  const { isRtl } = useApp();
  const t = translations[isRtl ? 'ar' : 'en'];

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: [0.25, 1, 0.5, 1] }}
      className="py-32 bg-card min-h-[80vh] relative overflow-hidden"
    >
      <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.25, 1, 0.5, 1] }}
            className="text-xs text-primary font-medium tracking-[0.3em] uppercase mb-6"
          >
            {t.reviews.subtitle}
          </motion.p>
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl font-serif font-light text-foreground mb-6 tracking-widest px-2"
          >
            {t.reviews.title}
          </motion.h1>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.25, 1, 0.5, 1] }}
            className="w-px h-16 bg-primary/50 mx-auto"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviewsData.map((review, index) => (
            <motion.div 
              initial={{ y: 40, opacity: 0, filter: 'blur(10px)' }}
              whileInView={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: index * 0.15, ease: [0.25, 1, 0.5, 1] }}
              whileHover={{ y: -8 }}
              key={review.id}
              className="bg-card/80 backdrop-blur-sm p-10 rounded-[24px] shadow-[0_10px_30px_-10px_rgba(214,185,140,0.1)] border border-border/50 flex flex-col h-full transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] hover:shadow-[0_20px_40px_-15px_rgba(214,185,140,0.2)] hover:border-primary/30"
            >
              <div className="flex gap-1.5 mb-8 text-primary/80">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-foreground/80 leading-relaxed text-lg mb-10 flex-1 font-serif italic font-light">
                "{isRtl ? review.textAr : review.text}"
              </p>
              <div className="flex items-center gap-4 border-t border-border/30 pt-8 mt-auto">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-serif font-light text-lg">
                  {(isRtl ? review.nameAr : review.name).charAt(0)}
                </div>
                <div>
                  <h4 className="font-serif text-foreground tracking-wide">{isRtl ? review.nameAr : review.name}</h4>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{t.reviews.verified}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
