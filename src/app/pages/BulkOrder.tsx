import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useForm } from 'react-hook-form';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n';
import { 
  Building2, User, Mail, Phone, Globe, 
  CreditCard, Smartphone, Building, Truck, CheckCircle,
  ArrowRight, ArrowLeft
} from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

type Step = 'form' | 'payment' | 'confirmation';

export const BulkOrder: React.FC = () => {
  const { isRtl } = useApp();
  const t = translations[isRtl ? 'ar' : 'en'].bulkOrder;
  
  const [step, setStep] = useState<Step>('form');
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [quantity, setQuantity] = useState<number>(20);
  const [paymentMethod, setPaymentMethod] = useState<'cc' | 'applePay' | 'bank' | 'cod'>('cc');

  const shoeTypes = [
    { id: 'oxford', label: isRtl ? 'أكسفورد' : 'Oxford' },
    { id: 'loafer', label: isRtl ? 'لوفر' : 'Loafer' },
    { id: 'moccasin', label: isRtl ? 'موكاسين' : 'Moccasin' },
    { id: 'boot', label: isRtl ? 'بوت' : 'Boot' },
    { id: 'sandal', label: isRtl ? 'صندل' : 'Sandal' },
  ];

  const toggleType = (id: string) => {
    setSelectedTypes(prev => prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]);
  };

  const getDiscount = () => {
    if (quantity >= 20) return 0.2;
    if (quantity >= 10) return 0.1;
    if (quantity >= 5) return 0.05;
    return 0;
  };

  const basePrice = 1200; // placeholder base price
  const estimatedTotal = quantity * basePrice * (1 - getDiscount());

  const { register, handleSubmit, formState: { errors }, trigger } = useForm();

  const handleProceedToPayment = (data: any) => {
    setStep('payment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('confirmation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pt-24 pb-20 min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-background mb-12 lg:mb-20">
        <motion.div 
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?ixlib=rb-4.1.0&auto=format&fit=crop&w=1920&q=80"
            alt="Luxury Leather Background"
            className="w-full h-full object-cover opacity-60 dark:opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background"></div>
        </motion.div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-light mb-4"
          >
            {t.title}
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto font-light leading-relaxed mb-8"
          >
            {t.subtitle}
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          {step === 'form' && (
            <motion.div 
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12"
            >
              {/* Left Column - Form */}
              <div className="lg:col-span-8">
                <form id="bulk-order-form" onSubmit={handleSubmit(handleProceedToPayment)} className="space-y-8">
                  <div className="bg-card border border-border/50 rounded-2xl p-6 md:p-8 shadow-sm">
                    <h2 className="text-xl font-serif mb-6">{isRtl ? 'تفاصيل الطلب' : 'Order Details'}</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none rtl:left-auto rtl:right-0 rtl:pl-0 rtl:pr-4">
                          <User className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        </div>
                        <input {...register('fullName', { required: true })} type="text" placeholder={t.orderForm.fullName} className="w-full bg-input-background border border-border/50 rounded-xl py-3 pl-12 pr-4 rtl:pl-4 rtl:pr-12 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all hover:border-primary/30" />
                      </div>
                      
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none rtl:left-auto rtl:right-0 rtl:pl-0 rtl:pr-4">
                          <Building2 className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        </div>
                        <input {...register('businessName', { required: true })} type="text" placeholder={t.orderForm.businessName} className="w-full bg-input-background border border-border/50 rounded-xl py-3 pl-12 pr-4 rtl:pl-4 rtl:pr-12 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all hover:border-primary/30" />
                      </div>

                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none rtl:left-auto rtl:right-0 rtl:pl-0 rtl:pr-4">
                          <Mail className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        </div>
                        <input {...register('email', { required: true, pattern: /^\S+@\S+$/i })} type="email" placeholder={t.orderForm.email} className="w-full bg-input-background border border-border/50 rounded-xl py-3 pl-12 pr-4 rtl:pl-4 rtl:pr-12 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all hover:border-primary/30" />
                      </div>

                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none rtl:left-auto rtl:right-0 rtl:pl-0 rtl:pr-4">
                          <Phone className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        </div>
                        <input {...register('phone', { required: true })} type="tel" placeholder={t.orderForm.phone} className="w-full bg-input-background border border-border/50 rounded-xl py-3 pl-12 pr-4 rtl:pl-4 rtl:pr-12 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all hover:border-primary/30" />
                      </div>

                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none rtl:left-auto rtl:right-0 rtl:pl-0 rtl:pr-4">
                          <Globe className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        </div>
                        <select {...register('country', { required: true })} defaultValue="" className="w-full bg-input-background border border-border/50 rounded-xl py-3 pl-12 pr-4 rtl:pl-4 rtl:pr-12 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all hover:border-primary/30 appearance-none">
                          <option value="" disabled>{t.orderForm.country}</option>
                          <option value="sa">{isRtl ? 'المملكة العربية السعودية' : 'Saudi Arabia'}</option>
                          <option value="ae">{isRtl ? 'الإمارات العربية المتحدة' : 'United Arab Emirates'}</option>
                          <option value="qa">{isRtl ? 'قطر' : 'Qatar'}</option>
                          <option value="kw">{isRtl ? 'الكويت' : 'Kuwait'}</option>
                          <option value="bh">{isRtl ? 'البحرين' : 'Bahrain'}</option>
                          <option value="om">{isRtl ? 'عُمان' : 'Oman'}</option>
                          <option value="other">{isRtl ? 'دولة أخرى' : 'Other Country'}</option>
                        </select>
                      </div>

                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none rtl:left-auto rtl:right-0 rtl:pl-0 rtl:pr-4">
                          <span className="text-muted-foreground font-medium group-focus-within:text-primary transition-colors">EU</span>
                        </div>
                        <input {...register('sizeRange', { required: true })} type="text" placeholder={t.orderForm.sizeRange} className="w-full bg-input-background border border-border/50 rounded-xl py-3 pl-12 pr-4 rtl:pl-4 rtl:pr-12 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all hover:border-primary/30" />
                      </div>
                    </div>

                    <div className="mb-8">
                      <label className="block text-sm font-medium mb-3 text-foreground/80">{t.orderForm.shoeTypes}</label>
                      <div className="flex flex-wrap gap-3">
                        {shoeTypes.map(type => (
                          <button
                            key={type.id}
                            type="button"
                            onClick={() => toggleType(type.id)}
                            className={`px-5 py-2.5 rounded-full text-sm transition-all duration-300 ${
                              selectedTypes.includes(type.id) 
                                ? 'bg-primary text-primary-foreground shadow-[0_4px_12px_rgba(214,185,140,0.3)]' 
                                : 'bg-background border border-border/50 text-foreground/80 hover:border-primary/50'
                            }`}
                          >
                            {type.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mb-8">
                      <div className="flex justify-between mb-3">
                        <label className="block text-sm font-medium text-foreground/80">{t.orderForm.quantity}</label>
                        <span className="font-serif text-primary">{quantity} {isRtl ? 'أزواج' : 'Pairs'}</span>
                      </div>
                      <input 
                        type="range" 
                        min="5" 
                        max="100" 
                        step="5"
                        value={quantity}
                        onChange={(e) => setQuantity(parseInt(e.target.value))}
                        className="w-full accent-primary h-1.5 bg-border rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                        <span>5</span>
                        <span>50</span>
                        <span>100+</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-3 text-foreground/80">{t.orderForm.specialNotes}</label>
                      <textarea 
                        {...register('specialNotes')}
                        rows={4}
                        placeholder={isRtl ? 'أضف أي متطلبات خاصة أو تفاصيل التخصيص...' : 'Add any special requirements or customization details...'}
                        className="w-full bg-input-background border border-border/50 rounded-xl p-4 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all hover:border-primary/30 resize-none"
                      ></textarea>
                    </div>
                  </div>
                </form>
              </div>

              {/* Right Column - Summary */}
              <div className="lg:col-span-4">
                <div className="sticky top-28 bg-card border border-border/50 rounded-2xl p-6 md:p-8 shadow-lg shadow-black/5">
                  <h3 className="text-xl font-serif mb-6 border-b border-border/50 pb-4">{t.summary.title}</h3>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground/70">{t.summary.items}</span>
                      <span className="font-medium">{quantity} {isRtl ? 'أزواج' : 'Pairs'}</span>
                    </div>
                    
                    <div className="space-y-2 pt-4 border-t border-border/50">
                      <p className="text-sm font-medium text-foreground/80 mb-3">{t.summary.discountTiers}</p>
                      <div className={`flex justify-between text-xs p-2 rounded-lg ${quantity >= 5 && quantity < 10 ? 'bg-primary/10 text-primary font-medium' : 'text-muted-foreground'}`}>
                        <span>{t.summary.tier5}</span>
                      </div>
                      <div className={`flex justify-between text-xs p-2 rounded-lg ${quantity >= 10 && quantity < 20 ? 'bg-primary/10 text-primary font-medium' : 'text-muted-foreground'}`}>
                        <span>{t.summary.tier10}</span>
                      </div>
                      <div className={`flex justify-between text-xs p-2 rounded-lg ${quantity >= 20 ? 'bg-primary/10 text-primary font-medium' : 'text-muted-foreground'}`}>
                        <span>{t.summary.tier20}</span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-border/50 pt-6 mb-8">
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-foreground/80 font-medium">{t.summary.estimatedPrice}</span>
                      <div className="text-right">
                        {getDiscount() > 0 && (
                          <span className="block text-xs text-muted-foreground line-through mb-1">
                            {isRtl ? 'ريال' : 'SAR'} {(quantity * basePrice).toLocaleString()}
                          </span>
                        )}
                        <span className="text-2xl font-serif text-primary">
                          {isRtl ? 'ريال' : 'SAR'} {estimatedTotal.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button 
                    form="bulk-order-form"
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-4 bg-foreground text-background font-medium hover:bg-primary transition-all duration-500 tracking-[0.2em] text-xs uppercase rounded-xl"
                  >
                    {t.summary.proceedToPayment}
                    {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </button>
                  
                  <button type="button" className="w-full mt-4 flex items-center justify-center gap-2 py-4 bg-transparent text-foreground border border-border hover:border-primary/50 transition-all duration-500 tracking-[0.2em] text-xs uppercase rounded-xl">
                    {t.whatsappInquiry}
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 'payment' && (
            <motion.div 
              key="payment"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl mx-auto"
            >
              <button 
                onClick={() => setStep('form')}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
              >
                {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                {isRtl ? 'العودة للتفاصيل' : 'Back to details'}
              </button>

              <div className="bg-card border border-border/50 rounded-2xl p-6 md:p-10 shadow-sm">
                <h2 className="text-2xl font-serif mb-8 text-center">{t.payment.title}</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                  <button 
                    onClick={() => setPaymentMethod('cc')}
                    className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${
                      paymentMethod === 'cc' ? 'border-primary bg-primary/5 shadow-[0_0_15px_rgba(214,185,140,0.15)]' : 'border-border/50 hover:border-primary/50'
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${paymentMethod === 'cc' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground'}`}>
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <span className="font-medium text-sm text-start">{t.payment.cc}</span>
                  </button>
                  
                  <button 
                    onClick={() => setPaymentMethod('applePay')}
                    className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${
                      paymentMethod === 'applePay' ? 'border-primary bg-primary/5 shadow-[0_0_15px_rgba(214,185,140,0.15)]' : 'border-border/50 hover:border-primary/50'
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${paymentMethod === 'applePay' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground'}`}>
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <span className="font-medium text-sm text-start">{t.payment.applePay}</span>
                  </button>

                  <button 
                    onClick={() => setPaymentMethod('bank')}
                    className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${
                      paymentMethod === 'bank' ? 'border-primary bg-primary/5 shadow-[0_0_15px_rgba(214,185,140,0.15)]' : 'border-border/50 hover:border-primary/50'
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${paymentMethod === 'bank' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground'}`}>
                      <Building className="w-5 h-5" />
                    </div>
                    <span className="font-medium text-sm text-start">{t.payment.bankTransfer}</span>
                  </button>

                  <button 
                    onClick={() => setPaymentMethod('cod')}
                    className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${
                      paymentMethod === 'cod' ? 'border-primary bg-primary/5 shadow-[0_0_15px_rgba(214,185,140,0.15)]' : 'border-border/50 hover:border-primary/50'
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${paymentMethod === 'cod' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground'}`}>
                      <Truck className="w-5 h-5" />
                    </div>
                    <span className="font-medium text-sm text-start">{t.payment.cod}</span>
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {paymentMethod === 'cc' && (
                    <motion.form 
                      key="cc-form"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-6 overflow-hidden"
                      onSubmit={handleConfirmOrder}
                    >
                      <div className="space-y-4 p-6 bg-background rounded-xl border border-border/50">
                        <div>
                          <label className="block text-xs font-medium mb-2 text-foreground/70 uppercase tracking-wider">{t.payment.cardNumber}</label>
                          <input required type="text" placeholder="0000 0000 0000 0000" className="w-full bg-input-background border border-border/50 rounded-lg py-3 px-4 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-mono" />
                        </div>
                        <div>
                          <label className="block text-xs font-medium mb-2 text-foreground/70 uppercase tracking-wider">{t.payment.cardholder}</label>
                          <input required type="text" placeholder="JOHN DOE" className="w-full bg-input-background border border-border/50 rounded-lg py-3 px-4 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all uppercase" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-medium mb-2 text-foreground/70 uppercase tracking-wider">{t.payment.expiry}</label>
                            <input required type="text" placeholder="MM/YY" className="w-full bg-input-background border border-border/50 rounded-lg py-3 px-4 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-mono" />
                          </div>
                          <div>
                            <label className="block text-xs font-medium mb-2 text-foreground/70 uppercase tracking-wider">{t.payment.cvv}</label>
                            <input required type="text" placeholder="123" className="w-full bg-input-background border border-border/50 rounded-lg py-3 px-4 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-mono" />
                          </div>
                        </div>
                      </div>
                      
                      <button 
                        type="submit"
                        className="w-full py-4 bg-foreground text-background font-medium hover:bg-primary transition-all duration-500 tracking-[0.2em] text-xs uppercase rounded-xl shadow-lg mt-8"
                      >
                        {isRtl ? 'تأكيد الدفع' : 'Confirm Payment'} ({isRtl ? 'ريال' : 'SAR'} {estimatedTotal.toLocaleString()})
                      </button>
                    </motion.form>
                  )}

                  {paymentMethod !== 'cc' && (
                    <motion.div
                      key="other-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="mt-8 text-center"
                    >
                      <p className="text-foreground/70 mb-8 max-w-md mx-auto">
                        {isRtl 
                          ? 'سيتم توجيهك لإكمال عملية الدفع بطريقتك المفضلة وتأكيد الطلب الخاص بك.' 
                          : 'You will be redirected to complete your payment using your preferred method and confirm your order.'}
                      </p>
                      <button 
                        onClick={handleConfirmOrder}
                        className="w-full py-4 bg-foreground text-background font-medium hover:bg-primary transition-all duration-500 tracking-[0.2em] text-xs uppercase rounded-xl shadow-lg"
                      >
                        {isRtl ? 'تأكيد الطلب' : 'Confirm Order'}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {step === 'confirmation' && (
            <motion.div 
              key="confirmation"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
              className="max-w-2xl mx-auto text-center py-12"
            >
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 mb-8 relative">
                <div className="absolute inset-0 rounded-full border border-primary/30 animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
                <CheckCircle className="w-12 h-12 text-primary" />
              </div>
              
              <h2 className="text-3xl md:text-4xl font-serif mb-4">{t.confirmation.title}</h2>
              <p className="text-foreground/70 text-lg mb-8 max-w-md mx-auto">
                {isRtl 
                  ? 'شكراً لك. لقد تلقينا طلب الجملة الخاص بك. سيقوم فريقنا بمراجعته والتواصل معك قريباً.' 
                  : 'Thank you. We have received your bulk order request. Our team will review it and contact you shortly.'}
              </p>
              
              <div className="bg-card border border-border/50 rounded-2xl p-6 max-w-sm mx-auto mb-10 shadow-sm">
                <p className="text-sm text-muted-foreground mb-2 uppercase tracking-widest">{t.confirmation.orderId}</p>
                <p className="font-mono text-xl text-primary font-medium">SA-{Math.floor(Math.random() * 100000).toString().padStart(5, '0')}</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-4 bg-foreground text-background font-medium hover:bg-primary transition-all duration-500 tracking-[0.2em] text-xs uppercase rounded-xl flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4" />
                  {t.confirmation.whatsappConfirm}
                </button>
                <button className="px-8 py-4 bg-transparent border border-border hover:border-primary/50 text-foreground transition-all duration-500 tracking-[0.2em] text-xs uppercase rounded-xl">
                  {t.confirmation.trackOrder}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
