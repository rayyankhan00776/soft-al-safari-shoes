import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n';

const storesEn = [
  { id: 1, name: 'Riyadh Flagship', address: 'Olaya Street, Centria Mall, Ground Floor, Riyadh', status: 'Open until 11:00 PM' },
  { id: 2, name: 'Jeddah Boutique', address: 'Tahlia Street, Red Sea Mall, Jeddah', status: 'Open until 11:30 PM' },
  { id: 3, name: 'Khobar Atelier', address: 'Prince Turkey Street, Al Rashid Mall, Khobar', status: 'Open until 10:00 PM' }
];

const storesAr = [
  { id: 1, name: 'الرياض فلاجشيب', address: 'شارع العليا، مركز سنتريا التجاري، الدور الأرضي، الرياض', status: 'مفتوح حتى 11:00 مساءً' },
  { id: 2, name: 'بوتيك جدة', address: 'شارع التحلية، ريد سي مول، جدة', status: 'مفتوح حتى 11:30 مساءً' },
  { id: 3, name: 'أتيليه الخبر', address: 'شارع الأمير تركي، مجمع الراشد، الخبر', status: 'مفتوح حتى 10:00 مساءً' }
];

export const MapSection: React.FC = () => {
  const { isRtl } = useApp();
  const t = translations[isRtl ? 'ar' : 'en'];
  const stores = isRtl ? storesAr : storesEn;

  return (
    <section id="shops" className="py-24 bg-card relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center md:text-start"
        >
          <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">{t.home.mapTitle}</h2>
          <p className="text-muted-foreground text-lg">{t.home.mapDesc}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Panel: Locations List */}
          <div className="flex flex-col gap-4 lg:col-span-1 max-h-[600px] overflow-y-auto pr-2 scrollbar-hide">
            {stores.map((store, index) => (
              <motion.div 
                initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                key={store.id} 
                className={`p-6 rounded-xl border transition-all duration-300 cursor-pointer flex flex-col ${
                  index === 0 
                  ? 'bg-card border-primary/50 shadow-md shadow-primary/5' 
                  : 'bg-transparent border-border hover:border-primary/30 hover:bg-card/50'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-serif font-medium text-foreground">{store.name}</h3>
                  <MapPin className={`w-5 h-5 ${index === 0 ? 'text-primary' : 'text-muted-foreground'}`} />
                </div>
                <p className="text-foreground/80 text-sm mb-4 leading-relaxed">
                  {store.address}
                </p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-6 mt-auto">
                  <Clock className="w-4 h-4" />
                  <span>{store.status}</span>
                </div>
                <button className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border border-border text-sm font-medium hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
                  <Navigation className="w-4 h-4" />
                  {t.actions.getDirections}
                </button>
              </motion.div>
            ))}
          </div>

          {/* Right Panel: Map Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-2 h-[400px] lg:h-[600px] rounded-2xl overflow-hidden relative border border-border/50 shadow-sm"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1718498576061-0ffb3db0a528?ixlib=rb-4.1.0&auto=format&fit=crop&w=1200&q=80"
              alt="Map Background"
              className="w-full h-full object-cover opacity-80 dark:opacity-40 grayscale sepia-[0.3]"
            />
            <div className="absolute inset-0 bg-background/20 dark:bg-background/60 mix-blend-overlay pointer-events-none"></div>
            
            <div className="absolute top-[40%] left-[30%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="bg-primary text-primary-foreground text-xs font-medium px-3 py-1.5 rounded-full shadow-lg mb-2 whitespace-nowrap">
                {stores[0].name}
              </div>
              <div className="w-6 h-6 bg-primary rounded-full border-4 border-background shadow-xl flex items-center justify-center animate-pulse">
                <div className="w-2 h-2 bg-background rounded-full"></div>
              </div>
            </div>

            <div className="absolute top-[60%] left-[20%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center opacity-70 hover:opacity-100 transition-opacity cursor-pointer">
              <div className="w-5 h-5 bg-foreground rounded-full border-4 border-background shadow-xl flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-background rounded-full"></div>
              </div>
            </div>

            <div className="absolute top-[35%] left-[55%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center opacity-70 hover:opacity-100 transition-opacity cursor-pointer">
              <div className="w-5 h-5 bg-foreground rounded-full border-4 border-background shadow-xl flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-background rounded-full"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
