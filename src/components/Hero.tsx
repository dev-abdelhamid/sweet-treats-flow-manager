import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

const Hero = () => {
  const { t, language } = useLanguage();
  const Arrow = language === 'ar' ? ArrowLeft : ArrowRight;

  const productCards = [
    { emoji: '🍰', name: language === 'ar' ? 'كيك الأعراس' : 'Wedding Cakes' },
    { emoji: '🧁', name: language === 'ar' ? 'كب كيك' : 'Cupcakes' },
    { emoji: '🥐', name: language === 'ar' ? 'معجنات' : 'Pastries' },
    { emoji: '🍪', name: language === 'ar' ? 'كوكيز' : 'Cookies' },
  ];

  return (
    <section className="relative bg-gradient-to-br from-background via-secondary/20 to-accent/10 py-16 md:py-24 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Text Content */}
          <div className={`text-center ${language === 'ar' ? 'md:text-right' : 'md:text-left'} space-y-5`}>
            <div className="inline-block">
              <span className="bg-primary/10 text-primary px-3 py-1.5 rounded-full text-xs font-medium">
                ✨ {t('freshDaily')}
              </span>
            </div>
            
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight tracking-tight">
              {t('heroTitle1')}
              <span className="text-primary block mt-1">{t('heroTitle2')}</span>
            </h1>
            
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-lg">
              {t('heroDesc')}
            </p>

            <div className={`flex flex-col sm:flex-row gap-3 justify-center ${language === 'ar' ? 'md:justify-start' : 'md:justify-start'} pt-2`}>
              <Button asChild size="lg" className="text-sm shadow-md hover:shadow-lg transition-all">
                <Link to="/products" className="flex items-center gap-2">
                  {t('discoverProducts')}
                  <Arrow className="h-4 w-4" />
                </Link>
              </Button>
              
              <Button asChild variant="outline" size="lg" className="text-sm">
                <Link to="/branches">
                  {t('ourBranches')}
                </Link>
              </Button>
            </div>

            {/* Mini Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border/50">
              <div className={`text-center ${language === 'ar' ? 'md:text-right' : 'md:text-left'}`}>
                <div className="text-2xl md:text-3xl font-bold text-primary">15+</div>
                <div className="text-xs text-muted-foreground mt-0.5">{t('branch')}</div>
              </div>
              <div className={`text-center ${language === 'ar' ? 'md:text-right' : 'md:text-left'}`}>
                <div className="text-2xl md:text-3xl font-bold text-primary">500+</div>
                <div className="text-xs text-muted-foreground mt-0.5">{t('product')}</div>
              </div>
              <div className={`text-center ${language === 'ar' ? 'md:text-right' : 'md:text-left'}`}>
                <div className="text-2xl md:text-3xl font-bold text-primary">50K+</div>
                <div className="text-xs text-muted-foreground mt-0.5">{t('happyCustomer')}</div>
              </div>
            </div>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-3">
              {productCards.slice(0, 2).map((card, index) => (
                <div key={index} className="bg-card rounded-xl p-3 shadow-sm hover:shadow-md transition-all border border-border/50">
                  <div className="aspect-square bg-secondary/30 rounded-lg mb-2 flex items-center justify-center text-4xl md:text-5xl">
                    {card.emoji}
                  </div>
                  <h3 className="font-medium text-foreground text-center text-sm">{card.name}</h3>
                </div>
              ))}
            </div>
            
            <div className="space-y-3 pt-6">
              {productCards.slice(2, 4).map((card, index) => (
                <div key={index} className="bg-card rounded-xl p-3 shadow-sm hover:shadow-md transition-all border border-border/50">
                  <div className="aspect-square bg-secondary/30 rounded-lg mb-2 flex items-center justify-center text-4xl md:text-5xl">
                    {card.emoji}
                  </div>
                  <h3 className="font-medium text-foreground text-center text-sm">{card.name}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
