import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChefHat, Award, Star, Quote, ChevronRight, ChevronLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';

const ChefSpecialSection = () => {
  const { language } = useLanguage();
  const Arrow = language === 'ar' ? ChevronLeft : ChevronRight;

  const chefs = [
    {
      name: language === 'ar' ? 'الشيف أحمد العتيبي' : 'Chef Ahmed Al-Otaibi',
      title: language === 'ar' ? 'رئيس الطهاة' : 'Head Chef',
      specialty: language === 'ar' ? 'الكيك الفاخر' : 'Premium Cakes',
      experience: '15+',
      image: 'https://images.unsplash.com/photo-1583394293214-28ez894c6d58?w=400&h=400&fit=crop',
      quote: language === 'ar' 
        ? 'الحلوى ليست مجرد طعام، إنها فن يُسعد القلوب'
        : 'Sweets are not just food, they are art that delights hearts',
      specialDish: {
        name: language === 'ar' ? 'كيك الشوكولاتة الملكي' : 'Royal Chocolate Cake',
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=300&fit=crop',
        price: 250
      }
    },
    {
      name: language === 'ar' ? 'الشيف سارة المالكي' : 'Chef Sara Al-Malki',
      title: language === 'ar' ? 'شيف المعجنات' : 'Pastry Chef',
      specialty: language === 'ar' ? 'المعجنات الفرنسية' : 'French Pastries',
      experience: '12+',
      image: 'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=400&h=400&fit=crop',
      quote: language === 'ar' 
        ? 'كل قطعة معجنات تحكي قصة من الشغف والإتقان'
        : 'Every pastry tells a story of passion and mastery',
      specialDish: {
        name: language === 'ar' ? 'كرواسون الزبدة الذهبي' : 'Golden Butter Croissant',
        image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=300&h=300&fit=crop',
        price: 35
      }
    },
    {
      name: language === 'ar' ? 'الشيف محمد الحربي' : 'Chef Mohammed Al-Harbi',
      title: language === 'ar' ? 'شيف الحلويات الشرقية' : 'Oriental Sweets Chef',
      specialty: language === 'ar' ? 'الحلويات العربية' : 'Arabic Sweets',
      experience: '20+',
      image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&h=400&fit=crop',
      quote: language === 'ar' 
        ? 'نحافظ على تراث الأجداد بلمسة عصرية'
        : 'We preserve ancestral heritage with a modern touch',
      specialDish: {
        name: language === 'ar' ? 'بقلاوة الفستق الملكية' : 'Royal Pistachio Baklava',
        image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=300&h=300&fit=crop',
        price: 120
      }
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-amber-50/50 via-background to-orange-50/50 dark:from-amber-950/10 dark:to-orange-950/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-amber-100 text-amber-700 border-amber-200">
            <ChefHat className="w-3 h-3 ml-1" />
            {language === 'ar' ? 'من مطبخنا' : 'From Our Kitchen'}
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'تعرّف على طهاتنا' : 'Meet Our Chefs'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'فريق من أمهر الطهاة يعملون بشغف لإعداد أشهى الحلويات'
              : 'A team of the most skilled chefs working passionately to prepare the most delicious sweets'}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {chefs.map((chef, index) => (
            <Card key={index} className="overflow-hidden border-border/50 hover:shadow-xl transition-all duration-300 group">
              <div className="relative">
                <div className="aspect-[4/3] overflow-hidden bg-gradient-to-br from-amber-100 to-orange-100">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ChefHat className="w-24 h-24 text-amber-300" />
                  </div>
                </div>
                <div className="absolute -bottom-10 start-4 w-20 h-20 rounded-full border-4 border-background overflow-hidden shadow-lg">
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <ChefHat className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <Badge className="absolute top-3 end-3 bg-amber-500 text-white">
                  <Award className="w-3 h-3 ml-1" />
                  {chef.experience} {language === 'ar' ? 'سنة' : 'Years'}
                </Badge>
              </div>
              
              <CardContent className="pt-14 pb-6 px-4">
                <h3 className="font-bold text-foreground text-lg mb-1">{chef.name}</h3>
                <p className="text-primary text-sm font-medium mb-2">{chef.title}</p>
                <Badge variant="secondary" className="mb-4 text-xs">{chef.specialty}</Badge>
                
                <div className="relative p-4 bg-secondary/30 rounded-lg mb-4">
                  <Quote className="absolute top-2 start-2 w-4 h-4 text-primary/50" />
                  <p className="text-sm text-muted-foreground italic ps-4">{chef.quote}</p>
                </div>

                {/* Chef's Special Dish */}
                <div className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg border border-primary/20">
                  <img 
                    src={chef.specialDish.image} 
                    alt={chef.specialDish.name}
                    className="w-14 h-14 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-primary font-medium">{language === 'ar' ? 'طبق الشيف' : 'Chef\'s Special'}</div>
                    <div className="font-medium text-foreground text-sm truncate">{chef.specialDish.name}</div>
                    <div className="text-primary font-bold text-sm">{chef.specialDish.price} {language === 'ar' ? 'ر.س' : 'SAR'}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/products">
            <Button size="lg" className="gap-2">
              <ChefHat className="w-5 h-5" />
              {language === 'ar' ? 'استكشف المزيد' : 'Explore More'}
              <Arrow className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ChefSpecialSection;