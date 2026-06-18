import React from 'react';
import { Instagram, Facebook, MessageCircle, Mail, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n';

const TiktokIcon = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

const SnapchatIcon = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12.11 22.82c-1.35 0-2.83-.55-3.66-1.58-.2-.25-.5-.25-.72-.08-.94 1.13-2.48 1.35-3.8 1.35-1.04 0-1.25-.57-.93-1.32.61-1.58.33-2.43-1.05-3.15-.71-.4-1.21-.92-1.21-1.74 0-.52.2-1.15.73-1.56.74-.63 1.44-1.15 1.44-2.17 0-2.2-1.32-4.37-1.53-6.73-.2-2.18.82-4.36 2.34-5.69C5.45.16 7.82-.48 10 .47c2.25.95 3.56 3.01 3.86 5.4.2 2.38-1.1 4.67-1.1 6.85 0 1.05.7 1.55 1.5 2.07.51.41.7 1.02.7 1.55 0 .82-.5 1.44-1.21 1.75-1.35.73-1.75 1.56-1.13 3.12.31.75.11 1.25-.93 1.25-1.33 0-2.86-.22-3.8-1.35-.22-.17-.52-.17-.72.08-.83 1.03-2.31 1.58-3.66 1.58z" />
  </svg>
);

export const Footer: React.FC = () => {
  const { isRtl } = useApp();
  const t = translations[isRtl ? 'ar' : 'en'];

  return (
    <footer className="bg-card text-card-foreground pt-20 pb-8 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Column 1: Brand */}
          <div className="flex flex-col space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/20 flex items-center justify-center rounded-sm">
                <span className="font-serif font-bold text-primary text-xl">S</span>
              </div>
              <span className="font-serif text-xl font-medium tracking-wide text-foreground">
                {isRtl ? 'سوفت السفاري' : 'Soft Al Safari Shoes'}
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              {t.footer.desc}
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="flex flex-col space-y-6">
            <h4 className="font-serif text-primary text-lg">{t.footer.discover}</h4>
            <nav className="flex flex-col space-y-3">
              {Object.values(t.nav).map((link) => (
                <a key={link} href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm w-fit">
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3: Socials */}
          <div className="flex flex-col space-y-6">
            <h4 className="font-serif text-primary text-lg">{t.footer.connect}</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300">
                <SnapchatIcon className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300">
                <TiktokIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 4: Contact Info */}
          <div className="flex flex-col space-y-6">
            <h4 className="font-serif text-primary text-lg">{t.footer.clientServices}</h4>
            <div className="flex flex-col space-y-4">
              <a href="mailto:info@softalsafari.com" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-sm">
                <Mail className="w-4 h-4" />
                info@softalsafari.com
              </a>
              <a href="tel:+966500000000" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-sm">
                <Phone className="w-4 h-4" />
                +966 50 000 0000
              </a>
              <a href="#" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-sm">
                <MessageCircle className="w-4 h-4" />
                {t.footer.whatsapp}
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs">
            &copy; {new Date().getFullYear()} {t.footer.rights}
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-muted-foreground hover:text-primary text-xs transition-colors">{t.footer.privacy}</a>
            <a href="#" className="text-muted-foreground hover:text-primary text-xs transition-colors">{t.footer.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
