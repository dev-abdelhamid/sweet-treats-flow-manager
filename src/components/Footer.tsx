import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import logo from '@/assets/logo.png';

const Footer = () => {
  const { t, language } = useLanguage();

  return (
    <footer className="bg-card border-t border-border py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="inline-block mb-3">
              <img src={logo} alt="الجودية" className="h-12 w-auto" />
            </Link>
            <p className="text-muted-foreground text-xs leading-relaxed">
              {language === 'ar' 
                ? 'نقدم أفضل أنواع الحلويات والكيك بجودة عالية وطعم استثنائي'
                : 'We offer the finest sweets and cakes with premium quality and exceptional taste'}
            </p>
          </div>
          
          <div>
            <h4 className="font-medium mb-3 text-foreground text-sm">{t('quickLinks')}</h4>
            <ul className="space-y-2 text-muted-foreground text-xs">
              <li><Link to="/products" className="hover:text-primary transition-colors">{t('products')}</Link></li>
              <li><Link to="/branches" className="hover:text-primary transition-colors">{t('branches')}</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">{t('about')}</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">{t('contact')}</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium mb-3 text-foreground text-sm">{t('ourServices')}</h4>
            <ul className="space-y-2 text-muted-foreground text-xs">
              <li>{t('weddingCakes')}</li>
              <li>{t('occasionSweets')}</li>
              <li>{t('deliveryService')}</li>
              <li>{t('customOrders')}</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium mb-3 text-foreground text-sm">{t('connectWithUs')}</h4>
            <div className="space-y-2 text-muted-foreground text-xs">
              <div>📞 +966 11 234 5678</div>
              <div>✉️ info@aljodia.com</div>
              <div>📍 {language === 'ar' ? 'الرياض، المملكة العربية السعودية' : 'Riyadh, Saudi Arabia'}</div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-6 text-center text-muted-foreground text-xs">
          <p>&copy; 2024 {t('bakeryName')}. {t('allRights')}.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
