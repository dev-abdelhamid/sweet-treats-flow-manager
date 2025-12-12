import React from 'react';
import { Clock, Award, Truck, Shield, Heart, Users } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { useLanguage } from '@/contexts/LanguageContext';

const Features = () => {
  const { t, language } = useLanguage();

  const features = [
    {
      icon: Award,
      titleKey: 'highQuality',
      descKey: 'highQualityDesc'
    },
    {
      icon: Clock,
      titleKey: 'freshDailyFeature',
      descKey: 'freshDailyDesc'
    },
    {
      icon: Truck,
      titleKey: 'fastDelivery',
      descKey: 'fastDeliveryDesc'
    },
    {
      icon: Shield,
      titleKey: 'healthStandards',
      descKey: 'healthStandardsDesc'
    },
    {
      icon: Heart,
      titleKey: 'madeWithLove',
      descKey: 'madeWithLoveDesc'
    },
    {
      icon: Users,
      titleKey: 'excellentService',
      descKey: 'excellentServiceDesc'
    }
  ];

  const testimonials = language === 'ar' ? [
    { name: 'أحمد محمد', review: 'أفضل كيك تذوقته في حياتي! الجودة والطعم لا مثيل لهما' },
    { name: 'فاطمة علي', review: 'خدمة ممتازة ومنتجات رائعة. أطلب منهم دائماً لمناسباتي' },
    { name: 'خالد عبدالله', review: 'معجناتهم طازجة ولذيذة. أنصح الجميع بتجربتها' }
  ] : [
    { name: 'Ahmed Mohammed', review: 'The best cake I have ever tasted! Unmatched quality and taste' },
    { name: 'Fatima Ali', review: 'Excellent service and great products. I always order from them for my occasions' },
    { name: 'Khalid Abdullah', review: 'Their pastries are fresh and delicious. I recommend everyone to try them' }
  ];

  return (
    <section className="py-16 md:py-20 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            {t('whyChoose')}
          </h2>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
            {t('whyChooseDesc')}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="border-border/50 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 bg-card"
            >
              <CardContent className="p-4 md:p-5">
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-sm md:text-base font-semibold text-foreground">
                    {t(feature.titleKey)}
                  </h3>
                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                    {t(feature.descKey)}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Testimonials Section */}
        <div className="mt-16">
          <h3 className="text-xl md:text-2xl font-bold text-center text-foreground mb-8">
            {t('customerSays')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-border/50 bg-card">
                <CardContent className="p-5">
                  <div className="flex items-center gap-0.5 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-amber-400 text-sm">★</span>
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-3 text-sm italic leading-relaxed">
                    "{testimonial.review}"
                  </p>
                  <p className="font-medium text-foreground text-sm">
                    {testimonial.name}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
