import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sparkles, Cake, Star, Heart, ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const CustomOrderCTA = () => {
  const { language, dir } = useLanguage();
  const ArrowIcon = language === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section className="py-16 lg:py-24 relative overflow-hidden" dir={dir}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/20" />
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 start-10 text-8xl">🎂</div>
        <div className="absolute top-20 end-20 text-6xl">🍰</div>
        <div className="absolute bottom-10 start-1/4 text-7xl">🎉</div>
        <div className="absolute bottom-20 end-1/3 text-5xl">🌸</div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-start">
            <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              {language === 'ar' ? 'طلبات مخصصة' : 'Custom Orders'}
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              {language === 'ar' ? (
                <>
                  صمم <span className="text-primary">كيكك الخاص</span>
                  <br />بالطريقة التي تحبها
                </>
              ) : (
                <>
                  Design Your <span className="text-primary">Custom Cake</span>
                  <br />The Way You Love
                </>
              )}
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
              {language === 'ar' 
                ? 'أضف صورتك المفضلة، اكتب رسالتك الخاصة، واختر النكهة والحجم المناسب. نحن نصنع كيكك بحب واهتمام خاص'
                : 'Add your favorite photo, write your personal message, and choose the right flavor and size. We craft your cake with love and special care'}
            </p>

            {/* Features */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
              {[
                { icon: Cake, text: language === 'ar' ? 'صور مخصصة' : 'Custom Photos' },
                { icon: Star, text: language === 'ar' ? 'نصوص شخصية' : 'Personal Text' },
                { icon: Heart, text: language === 'ar' ? 'تصاميم فريدة' : 'Unique Designs' },
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-2 bg-background/50 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                  <feature.icon className="w-4 h-4 text-primary" />
                  <span className="text-foreground">{feature.text}</span>
                </div>
              ))}
            </div>

            <Link to="/custom-order">
              <Button size="lg" className="gap-2 text-base px-8 shadow-lg hover:shadow-xl transition-all">
                {language === 'ar' ? 'ابدأ التصميم الآن' : 'Start Designing Now'}
                <ArrowIcon className="w-5 h-5" />
              </Button>
            </Link>
          </div>

          {/* Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-square rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-transform">
                  <img 
                    src="https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=400" 
                    alt="Birthday Cake"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-transform">
                  <img 
                    src="https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=400" 
                    alt="Wedding Cake"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-transform">
                  <img 
                    src="https://images.unsplash.com/photo-1562777717-dc6984f65a63?w=400" 
                    alt="Custom Cake"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-transform">
                  <img 
                    src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400" 
                    alt="Decorated Cake"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-4 start-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-6 py-3 rounded-full shadow-lg">
              <span className="font-bold">{language === 'ar' ? '+500 كيك مخصص' : '+500 Custom Cakes'}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomOrderCTA;
