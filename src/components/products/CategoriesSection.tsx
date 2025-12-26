import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { Cake, Cookie, CakeSlice, Croissant, IceCream, Coffee } from 'lucide-react';
import { Link } from 'react-router-dom';

const CategoriesSection = () => {
  const { language } = useLanguage();

  const categories = [
    { 
      id: 'cakes',
      name: language === 'ar' ? 'الكيك' : 'Cakes',
      icon: Cake,
      count: 45,
      color: 'from-pink-500 to-rose-500'
    },
    { 
      id: 'cookies',
      name: language === 'ar' ? 'الكوكيز' : 'Cookies',
      icon: Cookie,
      count: 28,
      color: 'from-amber-500 to-orange-500'
    },
    { 
      id: 'tarts',
      name: language === 'ar' ? 'التارت' : 'Tarts',
      icon: CakeSlice,
      count: 32,
      color: 'from-purple-500 to-violet-500'
    },
    { 
      id: 'pastries',
      name: language === 'ar' ? 'المعجنات' : 'Pastries',
      icon: Croissant,
      count: 56,
      color: 'from-yellow-500 to-amber-500'
    },
    { 
      id: 'icecream',
      name: language === 'ar' ? 'الآيس كريم' : 'Ice Cream',
      icon: IceCream,
      count: 18,
      color: 'from-cyan-500 to-blue-500'
    },
    { 
      id: 'beverages',
      name: language === 'ar' ? 'المشروبات' : 'Beverages',
      icon: Coffee,
      count: 24,
      color: 'from-emerald-500 to-teal-500'
    },
  ];

  return (
    <section className="py-10 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl font-bold text-foreground mb-6 text-center">
          {language === 'ar' ? 'تصفح حسب الفئة' : 'Browse by Category'}
        </h2>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 md:gap-4">
          {categories.map((category) => (
            <Link key={category.id} to={`/products?category=${category.id}`}>
              <Card className="overflow-hidden hover:shadow-lg transition-all group cursor-pointer border-border/50 hover:border-primary/30">
                <CardContent className="p-4 text-center">
                  <div className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-lg`}>
                    <category.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-medium text-foreground text-sm mb-1">{category.name}</h3>
                  <p className="text-xs text-muted-foreground">
                    {category.count} {language === 'ar' ? 'منتج' : 'items'}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;