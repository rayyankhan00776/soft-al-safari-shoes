import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n';
import { useNavigate } from 'react-router';
import { ImageWithFallback } from './figma/ImageWithFallback';

export const CartDrawer: React.FC = () => {
  const { isCartOpen, setCartOpen, cart, removeFromCart, cartTotal, isRtl } = useApp();
  const t = translations[isRtl ? 'ar' : 'en'];
  const navigate = useNavigate();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: isRtl ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: isRtl ? '-100%' : '100%' }}
            transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
            className={`fixed top-0 ${isRtl ? 'left-0 rounded-r-[32px]' : 'right-0 rounded-l-[32px]'} h-full w-full max-w-md bg-card shadow-[0_0_50px_rgba(0,0,0,0.2)] z-[70] flex flex-col border-${isRtl ? 'r' : 'l'} border-border/50`}
          >
            <div className="p-8 border-b border-border/30 flex items-center justify-between">
              <h2 className="text-2xl font-serif text-foreground flex items-center gap-3 font-light tracking-wide">
                <ShoppingBag className="w-6 h-6 stroke-[1.5]" />
                {isRtl ? 'سلة التسوق' : 'Your Cart'} <span className="text-sm text-primary">({cart.length})</span>
              </h2>
              <button onClick={() => setCartOpen(false)} className="p-2 rounded-full hover:bg-muted text-foreground/70 hover:text-foreground transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] hover:rotate-90">
                <X className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-6">
              {cart.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground">
                  <ShoppingBag className="w-16 h-16 mb-6 opacity-10 stroke-[1]" />
                  <p className="tracking-widest uppercase text-xs">{t.actions.emptyCart}</p>
                </div>
              ) : (
                cart.map((item, idx) => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.25, 1, 0.5, 1] }}
                    key={`${item.id}-${idx}`} 
                    className="flex gap-5 p-4 rounded-[20px] border border-border/30 bg-background/50 hover:bg-card hover:shadow-md transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group"
                  >
                    <div className="w-24 h-24 rounded-2xl overflow-hidden bg-muted shrink-0 relative">
                      <ImageWithFallback src={item.image} alt={isRtl ? item.nameAr || item.name : item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,1,0.5,1)]" />
                      <div className="absolute inset-0 bg-black/5 mix-blend-overlay"></div>
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-serif font-light text-foreground text-base tracking-wide">
                            {isRtl ? item.nameAr || item.name : item.name}
                          </h4>
                          <p className="text-[10px] text-muted-foreground mt-2 uppercase tracking-[0.2em]">
                            {isRtl ? item.metadataAr || item.metadata : item.metadata}
                          </p>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-muted-foreground/50 hover:text-destructive transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 className="w-4 h-4 stroke-[1.5]" />
                        </button>
                      </div>
                      <div className="text-primary font-serif text-base mt-2">
                        SAR {item.price.toLocaleString()}
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-8 border-t border-border/30 bg-card">
                <div className="flex items-center justify-between mb-8">
                  <span className="text-foreground/80 tracking-widest text-xs uppercase">{t.actions.subtotal}</span>
                  <span className="text-2xl font-serif text-primary">SAR {cartTotal.toLocaleString()}</span>
                </div>
                <button 
                  onClick={() => {
                    setCartOpen(false);
                    navigate('/checkout');
                  }}
                  className="w-full py-5 bg-foreground text-background font-medium hover:bg-primary transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] tracking-[0.2em] text-xs uppercase rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.1)] hover:shadow-[0_15px_40px_rgba(214,185,140,0.3)]"
                >
                  {t.actions.checkout}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
