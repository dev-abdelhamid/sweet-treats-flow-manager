import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Quote } from 'lucide-react';

const CustomerReviewsSection = () => {
  const { language } = useLanguage();

  const reviews = [
    {
      name: language === 'ar' ? 'سارة أحمد' : 'Sarah Ahmed',
      event: language === 'ar' ? 'حفل زفاف' : 'Wedding',
      rating: 5,
      review: language === 'ar' 
        ? 'كانت الكيكة رائعة! تجاوزت كل توقعاتنا. شكراً لكم على جعل يومنا مميزاً'
        : 'The cake was amazing! It exceeded all our expectations. Thank you for making our day special',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    },
    {
      name: language === 'ar' ? 'محمد خالد' : 'Mohammed Khalid',
      event: language === 'ar' ? 'عيد ميلاد' : 'Birthday',
      rating: 5,
      review: language === 'ar'
        ? 'خدمة ممتازة وتصميم احترافي. الأطفال أحبوا الكيكة كثيراً'
        : 'Excellent service and professional design. The kids loved the cake so much',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    },
    {
      name: language === 'ar' ? 'نورة السعيد' : 'Noura Al-Saeed',
      event: language === 'ar' ? 'حفل تخرج' : 'Graduation',
      rating: 5,
      review: language === 'ar'
        ? 'تعاملت معهم عدة مرات ودائماً النتيجة مذهلة. أنصح بهم بشدة'
        : 'I dealt with them several times and the result is always amazing. Highly recommend',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    },
  ];

  return (
    <section className="py-12 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <Badge className="mb-3 bg-yellow-500/20 text-yellow-600 border-yellow-500/30">
            <Star className="w-3 h-3 me-1 fill-yellow-500" />
            {language === 'ar' ? 'آراء العملاء' : 'Customer Reviews'}
          </Badge>
          <h2 className="text-2xl font-bold text-foreground">
            {language === 'ar' ? 'ماذا يقول عملاؤنا؟' : 'What Our Customers Say?'}
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <Card key={index} className="border-border/50 hover:border-primary/30 transition-colors">
              <CardContent className="p-6">
                <Quote className="w-8 h-8 text-primary/30 mb-4" />
                <p className="text-muted-foreground mb-4 line-clamp-3">{review.review}</p>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <img 
                    src={review.image} 
                    alt={review.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-foreground">{review.name}</p>
                    <p className="text-sm text-muted-foreground">{review.event}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerReviewsSection;
