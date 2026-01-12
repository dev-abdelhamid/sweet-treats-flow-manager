import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Calendar, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';

const SeasonalFlavorsSection = () => {
  const { language, dir } = useLanguage();
  const ArrowIcon = language === 'ar' ? ArrowRight : ArrowLeft;

  const seasonalItems = [
    {
      name: language === 'ar' ? 'كيك التمر السعودي' : 'Saudi Date Cake',
      description: language === 'ar' ? 'بتمر المدينة الفاخر' : 'With premium Madinah dates',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
      badge: language === 'ar' ? 'رمضان' : 'Ramadan',
      badgeColor: 'bg-emerald-500',
    },
    {
      name: language === 'ar' ? 'حلوى العيد المشكلة' : 'Eid Mixed Sweets',
      description: language === 'ar' ? 'تشكيلة فاخرة للعيد' : 'Premium Eid collection',
      image: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=400',
      badge: language === 'ar' ? 'العيد' : 'Eid',
      badgeColor: 'bg-primary',
    },
    {
      name: language === 'ar' ? 'كيك اليوم الوطني' : 'National Day Cake',
      description: language === 'ar' ? 'احتفل بيومنا الوطني' : 'Celebrate our National Day',
      image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=400',
      badge: language === 'ar' ? 'اليوم الوطني' : 'National Day',
      badgeColor: 'bg-green-600',
    },
    {
      name: language === 'ar' ? 'حلوى الشتاء الدافئة' : 'Winter Warm Sweets',
      description: language === 'ar' ? 'نكهات الشتاء المميزة' : 'Special winter flavors',
      image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=400',
      badge: language === 'ar' ? 'الشتاء' : 'Winter',
      badgeColor: 'bg-blue-500',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-secondary/20" dir={dir}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <Badge className="mb-4 bg-accent/20 text-accent-foreground border-accent/30">
              <Calendar className="w-3 h-3 me-1" />
              {language === 'ar' ? 'موسمي ومحدود' : 'Seasonal & Limited'}
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              {language === 'ar' ? 'نكهات الموسم' : 'Seasonal Flavors'}
            </h2>
            <p className="text-muted-foreground">
              {language === 'ar' ? 'اكتشف نكهاتنا الموسمية المحدودة' : 'Discover our limited seasonal flavors'}
            </p>
          </div>
          <Link to="/products">
            <Button variant="outline" className="mt-4 md:mt-0 gap-2">
              {language === 'ar' ? 'عرض الكل' : 'View All'}
              <ArrowIcon className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {seasonalItems.map((item, index) => (
            <Card key={index} className="group overflow-hidden border-border/50 hover:shadow-xl transition-all">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <Badge className={`absolute top-3 start-3 ${item.badgeColor} text-white`}>
                  <Sparkles className="w-3 h-3 me-1" />
                  {item.badge}
                </Badge>
              </div>
              <CardContent className="p-4">
                <h3 className="font-bold text-foreground mb-1">{item.name}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SeasonalFlavorsSection;
