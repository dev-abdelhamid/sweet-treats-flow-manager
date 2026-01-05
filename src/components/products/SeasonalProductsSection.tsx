import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Snowflake, Sun, Leaf, Flower2, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';

const SeasonalProductsSection = () => {
  const { language, dir } = useLanguage();

  const seasons = language === 'ar' ? [
    { icon: Snowflake, name: 'الشتاء', color: 'bg-blue-500', products: ['حلويات القهوة', 'كيك الشوكولاتة', 'بسكويت القرفة'] },
    { icon: Flower2, name: 'الربيع', color: 'bg-pink-500', products: ['كيك الفراولة', 'حلويات الورد', 'مكرون الفواكه'] },
    { icon: Sun, name: 'الصيف', color: 'bg-amber-500', products: ['آيس كريم كيك', 'حلويات المانجو', 'تارت الليمون'] },
    { icon: Leaf, name: 'الخريف', color: 'bg-orange-500', products: ['كيك اليقطين', 'حلويات التمر', 'بسكويت الزنجبيل'] },
  ] : [
    { icon: Snowflake, name: 'Winter', color: 'bg-blue-500', products: ['Coffee Sweets', 'Chocolate Cake', 'Cinnamon Cookies'] },
    { icon: Flower2, name: 'Spring', color: 'bg-pink-500', products: ['Strawberry Cake', 'Rose Sweets', 'Fruit Macarons'] },
    { icon: Sun, name: 'Summer', color: 'bg-amber-500', products: ['Ice Cream Cake', 'Mango Sweets', 'Lemon Tart'] },
    { icon: Leaf, name: 'Autumn', color: 'bg-orange-500', products: ['Pumpkin Cake', 'Date Sweets', 'Ginger Cookies'] },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            {language === 'ar' ? '🍂 حلويات موسمية' : '🍂 Seasonal Sweets'}
          </Badge>
          <h2 className="text-3xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'حلويات لكل موسم' : 'Sweets for Every Season'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'اكتشف تشكيلتنا الموسمية المميزة التي نعدها بعناية لكل فصل من فصول السنة'
              : 'Discover our special seasonal collection that we carefully prepare for each season of the year'}
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {seasons.map((season, index) => (
            <Card key={index} className="overflow-hidden group hover:shadow-xl transition-all border-border/50">
              <div className={`h-3 ${season.color}`} />
              <CardContent className="p-6">
                <div className={`w-14 h-14 rounded-2xl ${season.color}/10 flex items-center justify-center mb-4`}>
                  <season.icon className={`w-7 h-7 ${season.color.replace('bg-', 'text-')}`} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{season.name}</h3>
                <ul className="space-y-2 mb-4">
                  {season.products.map((product, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {product}
                    </li>
                  ))}
                </ul>
                <Link to="/products">
                  <Button variant="ghost" size="sm" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    {language === 'ar' ? 'استكشف' : 'Explore'}
                    {dir === 'rtl' ? <ArrowLeft className="w-4 h-4 mr-2" /> : <ArrowRight className="w-4 h-4 ml-2" />}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SeasonalProductsSection;
