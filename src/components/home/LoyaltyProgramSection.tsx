import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Crown, Gift, Star, Sparkles, TrendingUp, Heart } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';

const LoyaltyProgramSection = () => {
  const { language, dir } = useLanguage();

  const tiers = [
    {
      name: language === 'ar' ? 'برونزي' : 'Bronze',
      icon: Star,
      color: 'from-amber-600 to-amber-700',
      points: '0 - 500',
      benefits: language === 'ar' ? ['خصم 5% على الطلبات', 'هدية في عيد ميلادك'] : ['5% discount', 'Birthday gift'],
    },
    {
      name: language === 'ar' ? 'فضي' : 'Silver',
      icon: Sparkles,
      color: 'from-gray-400 to-gray-500',
      points: '501 - 1500',
      benefits: language === 'ar' ? ['خصم 10%', 'توصيل مجاني', 'عروض حصرية'] : ['10% discount', 'Free delivery', 'Exclusive offers'],
    },
    {
      name: language === 'ar' ? 'ذهبي' : 'Gold',
      icon: Crown,
      color: 'from-yellow-400 to-yellow-600',
      points: '1501+',
      benefits: language === 'ar' ? ['خصم 15%', 'أولوية الطلب', 'هدايا شهرية', 'VIP'] : ['15% discount', 'Priority orders', 'Monthly gifts', 'VIP'],
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-accent/5" dir={dir}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            <Crown className="w-3 h-3 me-1" />
            {language === 'ar' ? 'برنامج الولاء' : 'Loyalty Program'}
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'اكسب نقاط مع كل طلب' : 'Earn Points with Every Order'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'انضم لبرنامج الولاء واستمتع بمزايا حصرية وخصومات مميزة' 
              : 'Join our loyalty program and enjoy exclusive benefits and special discounts'}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {tiers.map((tier, index) => (
            <Card 
              key={index} 
              className={`relative overflow-hidden border-2 transition-all hover:scale-105 ${
                index === 2 ? 'border-primary shadow-xl' : 'border-border/50'
              }`}
            >
              {index === 2 && (
                <div className="absolute top-0 end-0 bg-primary text-primary-foreground text-xs px-3 py-1 rounded-bl-lg">
                  {language === 'ar' ? 'الأفضل' : 'Best'}
                </div>
              )}
              <CardContent className="p-6 text-center">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${tier.color} flex items-center justify-center`}>
                  <tier.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{tier.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{tier.points} {language === 'ar' ? 'نقطة' : 'points'}</p>
                <ul className="space-y-2 text-sm">
                  {tier.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center justify-center gap-2 text-foreground">
                      <Heart className="w-3 h-3 text-primary" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="gap-2">
            <Gift className="w-5 h-5" />
            {language === 'ar' ? 'انضم الآن مجاناً' : 'Join Now for Free'}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default LoyaltyProgramSection;
