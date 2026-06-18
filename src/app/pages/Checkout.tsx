import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n';
import { useNavigate } from 'react-router';
import { 
  CreditCard, Smartphone, Building, Truck, 
  MapPin, User, Mail, Phone, ChevronRight, ChevronLeft,
  CheckCircle2, ShoppingBag, ShieldCheck, ArrowRight
} from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export const Checkout: React.FC = () => {
  const { isRtl, cart, cartTotal, setCartOpen } = useApp();
  const t = translations[isRtl ? 'ar' : 'en'];
  const navigate = useNavigate();
  
  const [step, setStep] = useState<'shipping' | 'payment' | 'success'>('shipping');
  const [paymentMethod, setPaymentMethod] = useState<'cc' | 'applePay' | 'bank' | 'cod'>('cc');

  useEffect(() => {
    window.scrollTo(0, 0);
    setCartOpen(false);
  }, []);

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('success');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (cart.length === 0 && step !== 'success') {
    return (
      <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center text-center px-4 bg-background">
        <ShoppingBag className="w-24 h-24 text-muted-foreground/20 mb-8 stroke-[1]" />
        <h2 className="text-3xl font-serif text-foreground mb-4">{isRtl ? 'سلة التسوق فارغة' : 'Your cart is empty'}</h2>
        <p className="text-muted-foreground mb-8">{isRtl ? 'لم تقم بإضافة أي منتجات إلى سلة التسوق بعد.' : 'You haven\'t added any items to your cart yet.'}</p>
        <button 
          onClick={() => navigate('/')}
          className="px-8 py-4 bg-foreground text-background font-medium hover:bg-primary transition-all duration-500 tracking-[0.2em] text-xs uppercase rounded-xl flex items-center gap-2"
        >
          {isRtl ? 'مواصلة التسوق' : 'Continue Shopping'}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  const shipping = 50;
  const total = cartTotal + shipping;

  return (
    <div className="min-h-screen pt-24 pb-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Checkout Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 border-b border-border/50 pb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-serif text-foreground tracking-wide mb-2">
              {t.actions.checkout}
            </h1>
            <p className="text-muted-foreground text-sm font-light">
              {isRtl ? 'إتمام عملية الشراء بأمان' : 'Securely complete your purchase'}
            </p>
          </div>
          
          {/* Progress Steps */}
          <div className="flex items-center gap-4 text-sm font-medium tracking-widest uppercase text-xs">
            <div className={`flex items-center gap-2 ${step === 'shipping' || step === 'payment' || step === 'success' ? 'text-primary' : 'text-muted-foreground'}`}>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] ${step === 'shipping' ? 'bg-primary text-primary-foreground' : 'border border-primary'}`}>1</span>
              <span className="hidden sm:inline">{isRtl ? 'الشحن' : 'Shipping'}</span>
            </div>
            <div className={`w-8 h-px ${step === 'payment' || step === 'success' ? 'bg-primary' : 'bg-border'}`}></div>
            <div className={`flex items-center gap-2 ${step === 'payment' || step === 'success' ? 'text-primary' : 'text-muted-foreground'}`}>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] ${step === 'payment' ? 'bg-primary text-primary-foreground' : step === 'success' ? 'bg-primary text-primary-foreground' : 'border border-border'}`}>
                {step === 'success' ? <CheckCircle2 className="w-3 h-3" /> : '2'}
              </span>
              <span className="hidden sm:inline">{t.payment.title}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column - Forms */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {step === 'shipping' && (
                <motion.form 
                  key="shipping"
                  initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: isRtl ? -20 : 20 }}
                  transition={{ duration: 0.5 }}
                  onSubmit={handleProceedToPayment}
                  className="space-y-8"
                >
                  <div className="bg-card rounded-2xl p-6 md:p-8 border border-border shadow-sm">
                    <h2 className="text-xl font-serif text-foreground mb-6 flex items-center gap-3 border-b border-border/50 pb-4">
                      <MapPin className="w-5 h-5 text-primary" />
                      {isRtl ? 'عنوان التوصيل' : 'Delivery Address'}
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="relative group md:col-span-2">
                        <User className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors ${isRtl ? 'right-4' : 'left-4'}`} />
                        <input required type="text" placeholder={isRtl ? 'الاسم الكامل' : 'Full Name'} className={`w-full bg-input-background border border-border focus:border-primary rounded-xl py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-all ${isRtl ? 'pr-12 pl-4' : 'pl-12 pr-4'}`} />
                      </div>
                      
                      <div className="relative group">
                        <Mail className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors ${isRtl ? 'right-4' : 'left-4'}`} />
                        <input required type="email" placeholder={isRtl ? 'البريد الإلكتروني' : 'Email Address'} className={`w-full bg-input-background border border-border focus:border-primary rounded-xl py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-all ${isRtl ? 'pr-12 pl-4' : 'pl-12 pr-4'}`} />
                      </div>

                      <div className="relative group">
                        <Phone className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors ${isRtl ? 'right-4' : 'left-4'}`} />
                        <input required type="tel" placeholder={isRtl ? 'رقم الهاتف' : 'Phone Number'} className={`w-full bg-input-background border border-border focus:border-primary rounded-xl py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-all ${isRtl ? 'pr-12 pl-4' : 'pl-12 pr-4'}`} />
                      </div>

                      <div className="relative group md:col-span-2">
                        <Building className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors ${isRtl ? 'right-4' : 'left-4'}`} />
                        <input required type="text" placeholder={isRtl ? 'العنوان بالتفصيل (الشارع، الحي، المبنى)' : 'Detailed Address (Street, District, Building)'} className={`w-full bg-input-background border border-border focus:border-primary rounded-xl py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-all ${isRtl ? 'pr-12 pl-4' : 'pl-12 pr-4'}`} />
                      </div>

                      <div className="relative group">
                        <input required type="text" placeholder={isRtl ? 'المدينة' : 'City'} className="w-full bg-input-background border border-border focus:border-primary rounded-xl py-3 px-4 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-all" />
                      </div>

                      <div className="relative group">
                        <select required defaultValue="" className="w-full bg-input-background border border-border focus:border-primary rounded-xl py-3 px-4 text-sm text-foreground outline-none transition-all appearance-none">
                          <option value="" disabled>{isRtl ? 'الدولة' : 'Country'}</option>
                          <option value="sa">{isRtl ? 'المملكة العربية السعودية' : 'Saudi Arabia'}</option>
                          <option value="ae">{isRtl ? 'الإمارات العربية المتحدة' : 'United Arab Emirates'}</option>
                          <option value="qa">{isRtl ? 'قطر' : 'Qatar'}</option>
                          <option value="kw">{isRtl ? 'الكويت' : 'Kuwait'}</option>
                          <option value="bh">{isRtl ? 'البحرين' : 'Bahrain'}</option>
                          <option value="om">{isRtl ? 'عُمان' : 'Oman'}</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-4 bg-foreground text-background font-medium hover:bg-primary transition-all duration-500 tracking-[0.2em] text-xs uppercase rounded-xl group"
                  >
                    {isRtl ? 'متابعة للدفع' : 'Proceed to Payment'}
                    {isRtl ? <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> : <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                  </button>
                </motion.form>
              )}

              {step === 'payment' && (
                <motion.div 
                  key="payment"
                  initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: isRtl ? -20 : 20 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-8"
                >
                  <button 
                    onClick={() => setStep('shipping')}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                    {isRtl ? 'العودة للشحن' : 'Back to shipping'}
                  </button>

                  <div className="bg-card rounded-2xl p-6 md:p-8 border border-border shadow-sm">
                    <h2 className="text-xl font-serif text-foreground mb-6 flex items-center gap-3 border-b border-border/50 pb-4">
                      <ShieldCheck className="w-5 h-5 text-primary" />
                      {t.payment.title}
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                      <button 
                        onClick={() => setPaymentMethod('cc')}
                        className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${
                          paymentMethod === 'cc' ? 'border-primary bg-primary/5 shadow-[0_0_15px_rgba(214,185,140,0.15)]' : 'border-border/50 hover:border-primary/50 bg-background'
                        }`}
                      >
                        <div className={`p-2 rounded-lg ${paymentMethod === 'cc' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                          <CreditCard className="w-5 h-5" />
                        </div>
                        <span className="font-medium text-sm text-start text-foreground">{t.payment.cc}</span>
                      </button>
                      
                      <button 
                        onClick={() => setPaymentMethod('applePay')}
                        className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${
                          paymentMethod === 'applePay' ? 'border-primary bg-primary/5 shadow-[0_0_15px_rgba(214,185,140,0.15)]' : 'border-border/50 hover:border-primary/50 bg-background'
                        }`}
                      >
                        <div className={`p-2 rounded-lg ${paymentMethod === 'applePay' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                          <Smartphone className="w-5 h-5" />
                        </div>
                        <span className="font-medium text-sm text-start text-foreground">{t.payment.applePay}</span>
                      </button>

                      <button 
                        onClick={() => setPaymentMethod('bank')}
                        className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${
                          paymentMethod === 'bank' ? 'border-primary bg-primary/5 shadow-[0_0_15px_rgba(214,185,140,0.15)]' : 'border-border/50 hover:border-primary/50 bg-background'
                        }`}
                      >
                        <div className={`p-2 rounded-lg ${paymentMethod === 'bank' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                          <Building className="w-5 h-5" />
                        </div>
                        <span className="font-medium text-sm text-start text-foreground">{t.payment.bankTransfer}</span>
                      </button>

                      <button 
                        onClick={() => setPaymentMethod('cod')}
                        className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${
                          paymentMethod === 'cod' ? 'border-primary bg-primary/5 shadow-[0_0_15px_rgba(214,185,140,0.15)]' : 'border-border/50 hover:border-primary/50 bg-background'
                        }`}
                      >
                        <div className={`p-2 rounded-lg ${paymentMethod === 'cod' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                          <Truck className="w-5 h-5" />
                        </div>
                        <span className="font-medium text-sm text-start text-foreground">{t.payment.cod}</span>
                      </button>
                    </div>

                    <AnimatePresence mode="wait">
                      {paymentMethod === 'cc' && (
                        <motion.form 
                          key="cc-form"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="space-y-5 overflow-hidden"
                          onSubmit={handleConfirmOrder}
                        >
                          <div>
                            <label className="block text-xs font-medium mb-2 text-muted-foreground uppercase tracking-wider">{t.payment.cardNumber}</label>
                            <input required type="text" placeholder="0000 0000 0000 0000" className="w-full bg-input-background border border-border focus:border-primary rounded-xl py-3 px-4 text-sm text-foreground outline-none transition-all font-mono" />
                          </div>
                          <div>
                            <label className="block text-xs font-medium mb-2 text-muted-foreground uppercase tracking-wider">{t.payment.cardholder}</label>
                            <input required type="text" placeholder="JOHN DOE" className="w-full bg-input-background border border-border focus:border-primary rounded-xl py-3 px-4 text-sm text-foreground outline-none transition-all uppercase" />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-medium mb-2 text-muted-foreground uppercase tracking-wider">{t.payment.expiry}</label>
                              <input required type="text" placeholder="MM/YY" className="w-full bg-input-background border border-border focus:border-primary rounded-xl py-3 px-4 text-sm text-foreground outline-none transition-all font-mono" />
                            </div>
                            <div>
                              <label className="block text-xs font-medium mb-2 text-muted-foreground uppercase tracking-wider">{t.payment.cvv}</label>
                              <input required type="text" placeholder="123" className="w-full bg-input-background border border-border focus:border-primary rounded-xl py-3 px-4 text-sm text-foreground outline-none transition-all font-mono" />
                            </div>
                          </div>
                          
                          <button 
                            type="submit"
                            className="w-full py-4 bg-foreground text-background font-medium hover:bg-primary transition-all duration-500 tracking-[0.2em] text-xs uppercase rounded-xl shadow-lg mt-4"
                          >
                            {isRtl ? 'تأكيد ودفع' : 'Confirm & Pay'} ({isRtl ? 'ريال' : 'SAR'} {total.toLocaleString()})
                          </button>
                        </motion.form>
                      )}

                      {paymentMethod !== 'cc' && (
                        <motion.div
                          key="other-form"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="mt-6 text-center"
                        >
                          <p className="text-muted-foreground mb-6 max-w-sm mx-auto text-sm">
                            {isRtl 
                              ? 'سيتم توجيهك لإكمال عملية الدفع بطريقتك المفضلة وتأكيد الطلب الخاص بك.' 
                              : 'You will be redirected to complete your payment using your preferred method and confirm your order.'}
                          </p>
                          <button 
                            onClick={handleConfirmOrder}
                            className="w-full py-4 bg-foreground text-background font-medium hover:bg-primary transition-all duration-500 tracking-[0.2em] text-xs uppercase rounded-xl shadow-lg"
                          >
                            {isRtl ? 'تأكيد الطلب' : 'Place Order'}
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}

              {step === 'success' && (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
                  className="bg-card rounded-2xl p-10 md:p-16 border border-border shadow-sm text-center flex flex-col items-center"
                >
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-8 relative">
                    <div className="absolute inset-0 rounded-full border border-primary/30 animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
                    <CheckCircle2 className="w-10 h-10 text-primary stroke-[1.5]" />
                  </div>
                  
                  <h2 className="text-3xl font-serif text-foreground mb-4">
                    {isRtl ? 'تم استلام طلبك بنجاح' : 'Order Received Successfully'}
                  </h2>
                  <p className="text-muted-foreground mb-8 max-w-md">
                    {isRtl 
                      ? 'شكراً لتسوقك معنا. سنقوم بإرسال تفاصيل الطلب وتتبع الشحنة إلى بريدك الإلكتروني.' 
                      : 'Thank you for shopping with us. We will send the order details and tracking information to your email.'}
                  </p>
                  
                  <div className="bg-background border border-border/50 rounded-xl p-6 w-full max-w-sm mb-10">
                    <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">{isRtl ? 'رقم الطلب' : 'Order Number'}</p>
                    <p className="font-mono text-xl text-primary font-medium">SA-{Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}</p>
                  </div>

                  <button 
                    onClick={() => navigate('/')}
                    className="px-10 py-4 bg-foreground text-background font-medium hover:bg-primary transition-all duration-500 tracking-[0.2em] text-xs uppercase rounded-xl"
                  >
                    {isRtl ? 'العودة للرئيسية' : 'Return to Home'}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column - Order Summary */}
          {step !== 'success' && (
            <div className="lg:col-span-5">
              <div className="sticky top-28 bg-card rounded-2xl p-6 md:p-8 border border-border shadow-sm">
                <h3 className="text-xl font-serif text-foreground mb-6 pb-4 border-b border-border/50">
                  {isRtl ? 'ملخص الطلب' : 'Order Summary'}
                </h3>
                
                <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2 scrollbar-hide">
                  {cart.map((item, idx) => (
                    <div key={`${item.id}-${idx}`} className="flex gap-4">
                      <div className="w-20 h-24 rounded-xl overflow-hidden bg-muted shrink-0 border border-border/50">
                        <ImageWithFallback src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 flex flex-col justify-center">
                        <h4 className="font-serif font-light text-foreground text-sm mb-1">
                          {isRtl ? item.nameAr || item.name : item.name}
                        </h4>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] mb-2">
                          {isRtl ? item.metadataAr || item.metadata : item.metadata}
                        </p>
                        <div className="text-primary font-serif text-sm">
                          SAR {item.price.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 pt-6 border-t border-border/50 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>{t.actions.subtotal}</span>
                    <span>SAR {cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>{isRtl ? 'الشحن' : 'Shipping'}</span>
                    <span>SAR {shipping.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-6 mt-6 border-t border-border/50">
                  <span className="text-foreground font-medium uppercase tracking-widest text-xs">
                    {isRtl ? 'الإجمالي' : 'Total'}
                  </span>
                  <span className="text-2xl font-serif text-primary">
                    SAR {total.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};