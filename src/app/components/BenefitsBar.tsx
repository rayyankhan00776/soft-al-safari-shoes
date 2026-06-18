import React from 'react';
import { motion } from 'motion/react';
import { Truck, ShieldCheck, Star, Package } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n';

export const BenefitsBar: React.FC = () => {
  const { isRtl } = useApp();
  const t = translations[isRtl ? 'ar' : 'en'];

  const benefits = [
    { icon: <Truck className="w-5 h-5" />, title: t.benefits.shipping, desc: t.benefits.shippingDesc },
    { icon: <Star className="w-5 h-5" />, title: t.benefits.artisan, desc: t.benefits.artisanDesc },
    { icon: <ShieldCheck className="w-5 h-5" />, title: t.benefits.materials, desc: t.benefits.materialsDesc },
    { icon: <Package className="w-5 h-5" />, title: t.benefits.returns, desc: t.benefits.returnsDesc },
  ];

  return (
    <section id="bulkOrder" className="border-b border-border/30 bg-card/50 relative overflow-hidden">
      {/* Soft gradient background for enterprise feel */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 divide-y md:divide-y-0 lg:divide-x divide-border/40 rtl:divide-x-reverse">
          {benefits.map((benefit, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-5 pt-6 md:pt-0 first:pt-0 lg:px-6 first:pl-0 last:pr-0"
            >
              <div className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center text-primary bg-primary/5 shrink-0 shadow-sm">
                {benefit.icon}
              </div>
              <div className="flex flex-col">
                <h4 className="text-sm font-serif font-medium text-foreground tracking-wide">{benefit.title}</h4>
                <p className="text-xs text-muted-foreground mt-1 opacity-80">{benefit.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
