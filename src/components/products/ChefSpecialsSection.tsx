import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, ChefHat, Clock, Star, ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ChefSpecialsSection = () => {
  const { language, dir } = useLanguage();
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const specials = language === 'ar' ? [
    {
      chef: 'الشيف أحمد',
      specialty: 'كيك الأوبرا الفرنسي',
      description: 'طبقات رقيقة من البسكويت والشوكولاتة والكريمة بتقنية فرنسية أصيلة',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop',
      prepTime: '24 ساعة',
      rating: 4.9
    },
    {
      chef: 'الشيفة نورة',
      specialty: 'تارت الليمون المكرمل',
      description: 'تارت بقاعدة هشة مع كريمة الليمون الطازج والكراميل',
      image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=400&h=300&fit=crop',
      prepTime: '6 ساعات',
      rating: 4.8
    }
  ] : [
    {
      chef: 'Chef Ahmed',
      specialty: 'French Opera Cake',
      description: 'Thin layers of biscuit, chocolate and cream with authentic French technique',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop',
      prepTime: '24 hours',
      rating: 4.9
    },
    {
      chef: 'Chef Noura',
      specialty: 'Caramelized Lemon Tart',
      description: 'Crispy base tart with fresh lemon cream and caramel',
      image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=400&h=300&fit=crop',
      prepTime: '6 hours',
      rating: 4.8
    }
  ];

  return (
    <section className="py-12 bg-gradient-to-b from-secondary/30 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
              <ChefHat className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">
                {language === 'ar' ? 'إبداعات الشيفات' : 'Chef Specials'}
              </h2>
              <p className="text-sm text-muted-foreground">
                {language === 'ar' ? 'وصفات حصرية من شيفاتنا' : 'Exclusive recipes from our chefs'}
              </p>
            </div>
          </div>
          <Button variant="ghost" className="gap-2">
            {language === 'ar' ? 'عرض الكل' : 'View All'}
            <Arrow className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {specials.map((special, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-xl transition-all group border-border/50">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-2/5 relative overflow-hidden">
                  <img 
                    src={special.image}
                    alt={special.specialty}
                    className="w-full h-48 md:h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-amber-500 text-white px-3 py-1 rounded-full text-xs flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    {language === 'ar' ? 'حصري' : 'Exclusive'}
                  </div>
                </div>
                <CardContent className="md:w-3/5 p-5 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-primary font-medium mb-1">{special.chef}</div>
                    <h3 className="text-lg font-bold text-foreground mb-2">{special.specialty}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{special.description}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm">
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        {special.prepTime}
                      </span>
                      <span className="flex items-center gap-1 text-amber-500">
                        <Star className="w-4 h-4 fill-amber-500" />
                        {special.rating}
                      </span>
                    </div>
                    <Link to="/custom-order">
                      <Button size="sm">
                        {language === 'ar' ? 'اطلب الآن' : 'Order Now'}
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChefSpecialsSection;