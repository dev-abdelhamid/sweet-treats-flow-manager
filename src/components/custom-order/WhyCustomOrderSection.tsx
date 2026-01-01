import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Utensils, Clock, Award, Users, Heart, ThumbsUp } from 'lucide-react';

const WhyCustomOrderSection = () => {
  const { language } = useLanguage();

  const reasons = [
    {
      icon: Utensils,
      title: language === 'ar' ? 'مكونات طازجة' : 'Fresh Ingredients',
      description: language === 'ar' ? 'نستخدم أجود المكونات الطازجة يومياً' : 'We use the finest fresh ingredients daily',
    },
    {
      icon: Clock,
      title: language === 'ar' ? 'تسليم في الوقت' : 'On-Time Delivery',
      description: language === 'ar' ? 'نضمن التسليم في الموعد المحدد' : 'We guarantee delivery at the scheduled time',
    },
    {
      icon: Award,
      title: language === 'ar' ? 'جودة مضمونة' : 'Guaranteed Quality',
      description: language === 'ar' ? 'خبرة 15 سنة في صناعة الحلويات' : '15 years of experience in confectionery',
    },
    {
      icon: Users,
      title: language === 'ar' ? 'شيفات محترفين' : 'Professional Chefs',
      description: language === 'ar' ? 'فريق من أمهر الشيفات المتخصصين' : 'A team of the most skilled specialized chefs',
    },
  ];

  return (
    <section className="py-12 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <Badge className="mb-3 bg-primary/20 text-primary border-primary/30">
            <Heart className="w-3 h-3 me-1" />
            {language === 'ar' ? 'لماذا نحن؟' : 'Why Us?'}
          </Badge>
          <h2 className="text-2xl font-bold text-foreground">
            {language === 'ar' ? 'لماذا تختار الجودية للطلبات الخاصة؟' : 'Why Choose Al-Joudia for Custom Orders?'}
          </h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {reasons.map((reason, index) => (
            <Card key={index} className="text-center border-border/50 hover:border-primary/30 transition-colors">
              <CardContent className="p-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <reason.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{reason.title}</h3>
                <p className="text-sm text-muted-foreground">{reason.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyCustomOrderSection;
