import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n';
import { useForm } from 'react-hook-form';

// ==========================================
// Types & Interfaces
// ==========================================

interface EmailForm {
  email: string;
}

// ==========================================
// Main Component
// ==========================================

export const LoginModal: React.FC = () => {
  // --- Context & Localization ---
  const { isLoginOpen, setLoginOpen, isRtl } = useApp();
  const t = translations[isRtl ? 'ar' : 'en'];
  const isRtlDir = isRtl;
  
  // --- Local State ---
  const [step, setStep] = useState<'email' | 'otp' | 'success'>('email');
  const [loading, setLoading] = useState(false);
  const [emailAddress, setEmailAddress] = useState('');

  // --- Form & Input State ---
  const { register: registerEmail, handleSubmit: handleEmailSubmit, formState: { errors: emailErrors }, reset: resetEmail } = useForm<EmailForm>();
  const [otpValue, setOtpValue] = useState(['', '', '', '', '', '']);
  const [otpError, setOtpError] = useState('');

  // ==========================================
  // Lifecycle Effects
  // ==========================================

  // Reset modal state to pristine when opened
  useEffect(() => {
    if (isLoginOpen) {
      setStep('email');
      setLoading(false);
      resetEmail();
      setOtpValue(['', '', '', '', '', '']);
      setOtpError('');
    }
  }, [isLoginOpen, resetEmail]);

  // ==========================================
  // Event Handlers
  // ==========================================

  /**
   * Handles the initial email submission.
   * Transitions to the OTP step upon success.
   */
  const onEmailSubmit = (data: EmailForm) => {
    setLoading(true);
    // Simulate network request for sending OTP
    setTimeout(() => {
      setEmailAddress(data.email);
      setStep('otp');
      setLoading(false);
    }, 1000);
  };

  /**
   * Handles per-digit input changes for the OTP fields.
   * Auto-focuses the next field when a digit is entered.
   */
  const handleOtpChange = (index: number, value: string) => {
    // Restrict input to a single digit
    if (value.length > 1) value = value.slice(-1);
    
    const newOtp = [...otpValue];
    newOtp[index] = value;
    setOtpValue(newOtp);
    setOtpError('');

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  /**
   * Handles backspace navigation for OTP fields.
   */
  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpValue[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  /**
   * Validates and submits the completed 6-digit OTP.
   */
  const onOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const otpString = otpValue.join('');
    
    // Ensure all 6 digits are provided
    if (otpString.length < 6) {
      setOtpError(isRtlDir ? 'يرجى إدخال الرمز المكون من 6 أرقام' : 'Please enter the 6-digit code');
      return;
    }

    setLoading(true);
    // Simulate network verification
    setTimeout(() => {
      setLoading(false);
      setStep('success');
      // Auto-close modal after success message
      setTimeout(() => {
        setLoginOpen(false);
      }, 2000);
    }, 1500);
  };

  // ==========================================
  // Render
  // ==========================================

  return (
    <AnimatePresence>
      {isLoginOpen && (
        <>
          {/* --- Background Overlay --- */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
            onClick={() => !loading && setLoginOpen(false)}
            className="fixed inset-0 bg-background/80 backdrop-blur-md z-[80]"
          />
          
          {/* --- Modal Container --- */}
          <div className="fixed inset-0 flex items-center justify-center z-[90] p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
              className="w-full max-w-md bg-card border border-border shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] rounded-2xl overflow-hidden pointer-events-auto relative"
              dir={isRtlDir ? 'rtl' : 'ltr'}
            >
              {/* Close Button */}
              <button 
                onClick={() => !loading && setLoginOpen(false)} 
                className="absolute top-4 z-10 p-2 rounded-full text-muted-foreground hover:text-primary hover:rotate-90 transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]"
                style={{ [isRtlDir ? 'left' : 'right']: '1rem' }}
                disabled={loading}
              >
                <X className="w-5 h-5 stroke-[1.5]" />
              </button>

              <div className="px-8 pt-12 pb-10 flex flex-col items-center">
                
                {/* Brand Monogram */}
                <div className="w-12 h-12 mb-8 bg-primary/10 border border-primary/20 flex items-center justify-center rounded-sm">
                  <span className="font-serif font-bold text-primary text-xl">S</span>
                </div>

                <AnimatePresence mode="wait">
                  
                  {/* --- Step 1: Email Form --- */}
                  {step === 'email' && (
                    <motion.div
                      key="email-step"
                      initial={{ opacity: 0, x: isRtlDir ? -20 : 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: isRtlDir ? 20 : -20 }}
                      transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                      className="w-full flex flex-col items-center"
                    >
                      <h3 className="font-serif text-2xl text-card-foreground mb-3 tracking-wide">
                        {isRtlDir ? 'تسجيل الدخول' : 'Sign In'}
                      </h3>
                      <p className="text-muted-foreground text-sm text-center mb-8 px-4 font-light">
                        {isRtlDir 
                          ? 'أدخل بريدك الإلكتروني للوصول إلى حسابك أو إنشاء حساب جديد.' 
                          : 'Enter your email to access your account or create a new one.'}
                      </p>

                      <form onSubmit={handleEmailSubmit(onEmailSubmit)} className="w-full space-y-5">
                        <div className="relative group">
                          <Mail className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors ${isRtlDir ? 'right-4' : 'left-4'}`} />
                          <input
                            {...registerEmail('email', { 
                              required: isRtlDir ? 'البريد الإلكتروني مطلوب' : 'Email is required',
                              pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: isRtlDir ? 'عنوان البريد الإلكتروني غير صالح' : 'Invalid email address'
                              }
                            })}
                            type="email"
                            placeholder={isRtlDir ? 'البريد الإلكتروني' : 'Email address'}
                            className={`w-full bg-background border border-border focus:border-primary rounded-xl py-3.5 text-sm font-medium text-foreground placeholder:text-muted-foreground outline-none transition-all focus:bg-background/80 ${isRtlDir ? 'pr-12 pl-4' : 'pl-12 pr-4'}`}
                            disabled={loading}
                          />
                        </div>
                        
                        <AnimatePresence>
                          {emailErrors.email && (
                            <motion.p 
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="text-destructive text-xs font-medium px-2"
                            >
                              {emailErrors.email.message}
                            </motion.p>
                          )}
                        </AnimatePresence>

                        <button 
                          type="submit" 
                          disabled={loading}
                          className="w-full bg-primary text-primary-foreground py-3.5 rounded-xl text-sm font-medium tracking-wider uppercase hover:bg-primary/90 transition-all flex items-center justify-center gap-2 group disabled:opacity-70"
                        >
                          {loading ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                          ) : (
                            <>
                              {isRtlDir ? 'المتابعة' : 'Continue'}
                              <ArrowRight className={`w-4 h-4 transition-transform ${isRtlDir ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
                            </>
                          )}
                        </button>
                      </form>
                    </motion.div>
                  )}

                  {/* --- Step 2: OTP Verification --- */}
                  {step === 'otp' && (
                    <motion.div
                      key="otp-step"
                      initial={{ opacity: 0, x: isRtlDir ? -20 : 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: isRtlDir ? 20 : -20 }}
                      transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                      className="w-full flex flex-col items-center"
                    >
                      <h3 className="font-serif text-2xl text-card-foreground mb-3 tracking-wide">
                        {isRtlDir ? 'تأكيد الرمز' : 'Verify Code'}
                      </h3>
                      <p className="text-muted-foreground text-sm text-center mb-8 px-4 font-light">
                        {isRtlDir 
                          ? `لقد أرسلنا رمزاً مكوناً من 6 أرقام إلى ${emailAddress}` 
                          : `We've sent a 6-digit code to ${emailAddress}`}
                      </p>

                      <form onSubmit={onOtpSubmit} className="w-full space-y-8 flex flex-col items-center">
                        <div className="flex gap-2 justify-center" dir="ltr">
                          {otpValue.map((digit, idx) => (
                            <input
                              key={idx}
                              id={`otp-${idx}`}
                              type="text"
                              inputMode="numeric"
                              autoComplete="one-time-code"
                              pattern="\d{1}"
                              maxLength={1}
                              value={digit}
                              onChange={(e) => handleOtpChange(idx, e.target.value.replace(/\D/g, ''))}
                              onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                              className="w-10 h-12 sm:w-12 sm:h-14 bg-background border border-border focus:border-primary rounded-lg text-center text-xl font-serif text-foreground outline-none transition-all focus:bg-background/80 focus:scale-105"
                              disabled={loading}
                            />
                          ))}
                        </div>

                        <AnimatePresence>
                          {otpError && (
                            <motion.p 
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="text-destructive text-xs font-medium -mt-4 text-center w-full"
                            >
                              {otpError}
                            </motion.p>
                          )}
                        </AnimatePresence>

                        <button 
                          type="submit" 
                          disabled={loading}
                          className="w-full bg-primary text-primary-foreground py-3.5 rounded-xl text-sm font-medium tracking-wider uppercase hover:bg-primary/90 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                        >
                          {loading ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                          ) : (
                            isRtlDir ? 'تأكيد' : 'Verify'
                          )}
                        </button>

                        <button 
                          type="button"
                          onClick={() => setStep('email')}
                          className="text-muted-foreground text-xs hover:text-primary transition-colors tracking-wide underline-offset-4 hover:underline"
                        >
                          {isRtlDir ? 'استخدام بريد إلكتروني آخر' : 'Use a different email'}
                        </button>
                      </form>
                    </motion.div>
                  )}

                  {/* --- Step 3: Success State --- */}
                  {step === 'success' && (
                    <motion.div
                      key="success-step"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="w-full flex flex-col items-center py-8"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.1 }}
                      >
                        <CheckCircle2 className="w-16 h-16 text-primary mb-6 stroke-[1.5]" />
                      </motion.div>
                      <h3 className="font-serif text-2xl text-card-foreground mb-2 tracking-wide text-center">
                        {isRtlDir ? 'تم تسجيل الدخول بنجاح' : 'Successfully Logged In'}
                      </h3>
                      <p className="text-muted-foreground text-sm text-center font-light">
                        {isRtlDir ? 'مرحباً بك في عالم سوفت السفاري' : 'Welcome to the world of Soft Al Safari'}
                      </p>
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
