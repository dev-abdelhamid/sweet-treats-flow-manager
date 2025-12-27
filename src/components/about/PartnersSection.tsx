import React from 'react';
import { Card } from '@/components/ui/card';
import { Building2, ShoppingBag, Truck, UtensilsCrossed } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const PartnersSection = () => {
  const { language, dir } = useLanguage();

  const partners = [
    { name: language === 'ar' ? 'فنادق خمس نجوم' : 'Five Star Hotels', icon: Building2 },
    { name: language === 'ar' ? 'سلاسل المتاجر الكبرى' : 'Major Retail Chains', icon: ShoppingBag },
    { name: language === 'ar' ? 'شركات التوصيل' : 'Delivery Companies', icon: Truck },
    { name: language === 'ar' ? 'المطاعم الفاخرة' : 'Fine Restaurants', icon: UtensilsCrossed },
  ];

  return (
    <section className="py-16 bg-background" dir={dir}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'شركاؤنا في النجاح' : 'Our Success Partners'}
          </h2>
          <p className="text-muted-foreground">
            {language === 'ar' 
              ? 'نفخر بشراكاتنا مع أفضل المؤسسات'
              : 'We are proud of our partnerships with the best institutions'}
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {partners.map((partner, index) => (
            <Card 
              key={index} 
              className="p-8 text-center border-dashed border-2 hover:border-primary/40 hover:shadow-lg transition-all group"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-secondary/50 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <partner.icon className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <p className="font-medium text-foreground">{partner.name}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
