import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Clock, Gift, Percent } from 'lucide-react';
import { Link } from 'react-router-dom';

const SpecialOffersSection = () => {
  const { language } = useLanguage();

  const offers = language === 'ar' ? [
    {
      title: 'خصم 20% على كيك الأعراس',
      description: 'احجز كيك عرسك الآن واحصل على خصم حصري',
      discount: '20%',
      validUntil: 'حتى نهاية الشهر',
      image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=500&h=300&fit=crop',
      color: 'from-rose-500 to-pink-500'
    },
    {
      title: 'اشترِ 2 واحصل على 1 مجاناً',
      description: 'عرض خاص على جميع الكب كيك',
      discount: 'مجاني',
      validUntil: 'عرض محدود',
      image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500&h=300&fit=crop',
      color: 'from-amber-500 to-orange-500'
    },
    {
      title: 'توصيل مجاني',
      description: 'على الطلبات أكثر من 200 ريال',
      discount: 'مجاني',
      validUntil: 'دائماً',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=300&fit=crop',
      color: 'from-emerald-500 to-teal-500'
    }
  ] : [
    {
      title: '20% Off Wedding Cakes',
      description: 'Book your wedding cake now and get an exclusive discount',
      discount: '20%',
      validUntil: 'Until end of month',
      image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=500&h=300&fit=crop',
      color: 'from-rose-500 to-pink-500'
    },
    {
      title: 'Buy 2 Get 1 Free',
      description: 'Special offer on all cupcakes',
      discount: 'Free',
      validUntil: 'Limited offer',
      image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500&h=300&fit=crop',
      color: 'from-amber-500 to-orange-500'
    },
    {
      title: 'Free Delivery',
      description: 'On orders over 200 SAR',
      discount: 'Free',
      validUntil: 'Always',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=300&fit=crop',
      color: 'from-emerald-500 to-teal-500'
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-secondary/30 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            {language === 'ar' ? 'عروض حصرية' : 'Exclusive Offers'}
          </div>
          <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'عروض لا تفوتك' : "Offers You Can't Miss"}
          </h2>
          <p className="text-muted-foreground">
            {language === 'ar' 
              ? 'استفد من عروضنا المميزة ووفر أكثر'
              : 'Take advantage of our special offers and save more'}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {offers.map((offer, index) => (
            <Card key={index} className="overflow-hidden group hover:shadow-xl transition-all border-0">
              <div className="relative h-40 overflow-hidden">
                <img 
                  src={offer.image} 
                  alt={offer.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${offer.color} opacity-60`} />
                <Badge className="absolute top-3 right-3 bg-white text-foreground text-lg px-3 py-1">
                  <Percent className="w-4 h-4 mr-1" />
                  {offer.discount}
                </Badge>
              </div>
              <CardContent className="p-5">
                <h3 className="text-lg font-bold text-foreground mb-2">{offer.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{offer.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {offer.validUntil}
                  </div>
                  <Button size="sm" className="gap-1">
                    <Gift className="w-3 h-3" />
                    {language === 'ar' ? 'احصل عليه' : 'Get it'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link to="/products">
            <Button variant="outline" size="lg">
              {language === 'ar' ? 'عرض جميع العروض' : 'View All Offers'}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffersSection;