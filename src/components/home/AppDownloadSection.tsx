import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Smartphone, Download, Star, Bell, Gift } from 'lucide-react';

const AppDownloadSection = () => {
  const { language } = useLanguage();

  const features = language === 'ar' ? [
    { icon: Bell, text: 'إشعارات فورية للعروض' },
    { icon: Gift, text: 'نقاط ولاء ومكافآت' },
    { icon: Star, text: 'تتبع طلبك مباشرة' },
  ] : [
    { icon: Bell, text: 'Instant offer notifications' },
    { icon: Gift, text: 'Loyalty points and rewards' },
    { icon: Star, text: 'Track your order live' },
  ];

  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground overflow-hidden relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full border-4 border-primary-foreground" />
        <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full border-4 border-primary-foreground" />
        <div className="absolute top-1/2 left-1/4 w-24 h-24 rounded-full border-4 border-primary-foreground" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-primary-foreground/20 px-4 py-2 rounded-full text-sm mb-6">
              <Smartphone className="w-4 h-4" />
              {language === 'ar' ? 'قريباً' : 'Coming Soon'}
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {language === 'ar' 
                ? 'حمّل تطبيقنا واستمتع بتجربة أفضل'
                : 'Download Our App for a Better Experience'}
            </h2>
            
            <p className="text-primary-foreground/80 mb-6">
              {language === 'ar'
                ? 'اطلب حلوياتك المفضلة بضغطة زر، تابع طلبك، واحصل على عروض حصرية'
                : 'Order your favorite sweets with one click, track your order, and get exclusive offers'}
            </p>

            <div className="space-y-3 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary-foreground/20 flex items-center justify-center">
                    <feature.icon className="w-4 h-4" />
                  </div>
                  <span>{feature.text}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                variant="secondary"
                className="gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              >
                <Download className="w-5 h-5" />
                App Store
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="gap-2 border-primary-foreground/30 hover:bg-primary-foreground/10"
              >
                <Download className="w-5 h-5" />
                Google Play
              </Button>
            </div>
          </div>

          <div className="hidden md:flex justify-center">
            <div className="relative">
              {/* Phone Mockup */}
              <div className="w-64 h-[500px] bg-foreground rounded-[3rem] p-3 shadow-2xl">
                <div className="w-full h-full bg-background rounded-[2.5rem] overflow-hidden">
                  <div className="h-full bg-gradient-to-b from-primary/20 to-accent/20 flex flex-col items-center justify-center p-6">
                    <span className="text-6xl mb-4">🎂</span>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {language === 'ar' ? 'الجودية' : 'Al-Joodia'}
                    </h3>
                    <p className="text-sm text-muted-foreground text-center">
                      {language === 'ar' ? 'حلويات الفرح' : 'Sweets of Joy'}
                    </p>
                  </div>
                </div>
              </div>
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-amber-400 rounded-2xl flex items-center justify-center text-2xl shadow-lg animate-bounce">
                🧁
              </div>
              <div className="absolute -bottom-4 -left-4 w-14 h-14 bg-pink-400 rounded-2xl flex items-center justify-center text-2xl shadow-lg animate-pulse">
                🍰
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDownloadSection;