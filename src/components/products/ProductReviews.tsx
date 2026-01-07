import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Star, ThumbsUp, MessageCircle, Verified } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const ProductReviews = () => {
  const { language } = useLanguage();

  const reviews = [
    {
      id: 1,
      name: language === 'ar' ? 'أحمد محمد' : 'Ahmed Mohamed',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ahmed',
      rating: 5,
      date: language === 'ar' ? 'منذ 3 أيام' : '3 days ago',
      verified: true,
      text: language === 'ar' 
        ? 'كيك ممتاز جداً! طعم رائع وتصميم جميل. أنصح الجميع بتجربته. خدمة العملاء كانت ممتازة أيضاً.'
        : 'Excellent cake! Great taste and beautiful design. I recommend everyone to try it. Customer service was also excellent.',
      helpful: 24,
    },
    {
      id: 2,
      name: language === 'ar' ? 'سارة علي' : 'Sara Ali',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sara',
      rating: 5,
      date: language === 'ar' ? 'منذ أسبوع' : '1 week ago',
      verified: true,
      text: language === 'ar'
        ? 'طلبت كيك عيد ميلاد لابنتي وكان رائعاً! الطعم لذيذ والشكل أجمل من المتوقع. شكراً الجودية!'
        : 'I ordered a birthday cake for my daughter and it was amazing! Delicious taste and the look exceeded expectations. Thank you Al-Joudia!',
      helpful: 18,
    },
    {
      id: 3,
      name: language === 'ar' ? 'خالد العتيبي' : 'Khaled Al-Otaibi',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=khaled',
      rating: 4,
      date: language === 'ar' ? 'منذ أسبوعين' : '2 weeks ago',
      verified: true,
      text: language === 'ar'
        ? 'منتج ممتاز والتوصيل كان سريع. أتمنى لو كان الحجم أكبر قليلاً بنفس السعر.'
        : 'Excellent product and delivery was fast. I wish the size was a bit larger for the same price.',
      helpful: 12,
    },
  ];

  const ratingStats = {
    average: 4.9,
    total: 1250,
    distribution: [
      { stars: 5, percentage: 85 },
      { stars: 4, percentage: 10 },
      { stars: 3, percentage: 3 },
      { stars: 2, percentage: 1 },
      { stars: 1, percentage: 1 },
    ],
  };

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageCircle className="w-5 h-5 text-primary" />
          {language === 'ar' ? 'تقييمات العملاء' : 'Customer Reviews'}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Rating Summary */}
        <div className="flex flex-col md:flex-row gap-6 p-4 bg-secondary/20 rounded-xl">
          <div className="text-center md:text-start">
            <div className="text-5xl font-bold text-primary">{ratingStats.average}</div>
            <div className="flex items-center justify-center md:justify-start gap-1 my-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star 
                  key={star} 
                  className={`w-5 h-5 ${star <= Math.floor(ratingStats.average) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                />
              ))}
            </div>
            <div className="text-sm text-muted-foreground">
              {ratingStats.total} {language === 'ar' ? 'تقييم' : 'reviews'}
            </div>
          </div>
          <div className="flex-1 space-y-2">
            {ratingStats.distribution.map((item) => (
              <div key={item.stars} className="flex items-center gap-2">
                <span className="text-sm w-12">{item.stars} {language === 'ar' ? 'نجوم' : 'stars'}</span>
                <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-yellow-400 rounded-full transition-all"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground w-10">{item.percentage}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="p-4 border border-border/50 rounded-xl hover:bg-secondary/10 transition-colors">
              <div className="flex items-start gap-4">
                <Avatar>
                  <AvatarImage src={review.avatar} />
                  <AvatarFallback>{review.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-foreground">{review.name}</span>
                    {review.verified && (
                      <Badge variant="secondary" className="text-xs gap-1">
                        <Verified className="w-3 h-3" />
                        {language === 'ar' ? 'مشتري موثق' : 'Verified'}
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                          key={star} 
                          className={`w-4 h-4 ${star <= review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                        />
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">{review.date}</span>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                    {review.text}
                  </p>
                  <Button variant="ghost" size="sm" className="text-xs gap-1 h-7">
                    <ThumbsUp className="w-3 h-3" />
                    {language === 'ar' ? 'مفيد' : 'Helpful'} ({review.helpful})
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Button variant="outline" className="w-full">
          {language === 'ar' ? 'عرض جميع التقييمات' : 'View All Reviews'}
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProductReviews;
