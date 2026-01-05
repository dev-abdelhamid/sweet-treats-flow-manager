import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Quote, MapPin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const TestimonialsCarouselSection = () => {
  const { language } = useLanguage();

  const testimonials = language === 'ar' ? [
    { name: 'فهد العتيبي', location: 'الرياض', text: 'أفضل حلويات ذقتها في حياتي! الجودية دائماً خياري الأول.', rating: 5 },
    { name: 'نورة الشمري', location: 'جدة', text: 'كيك زفافي كان مذهلاً، كل الضيوف أشادوا بالطعم والشكل.', rating: 5 },
    { name: 'محمد السالم', location: 'الدمام', text: 'خدمة توصيل ممتازة وحلويات طازجة دائماً. شكراً الجودية!', rating: 5 },
    { name: 'سارة الأحمد', location: 'مكة', text: 'أحب تنوع المنتجات والجودة العالية. أنصح الجميع بتجربتهم.', rating: 5 },
    { name: 'عبدالله القحطاني', location: 'الطائف', text: 'حلويات رمضان من الجودية لا يُعلى عليها!', rating: 5 },
    { name: 'لمياء الحربي', location: 'المدينة', text: 'أطلب منهم في كل مناسبة. جودة ثابتة وطعم رائع.', rating: 5 },
  ] : [
    { name: 'Fahad Al-Otaibi', location: 'Riyadh', text: 'The best sweets I have ever tasted! Al-Joudia is always my first choice.', rating: 5 },
    { name: 'Noura Al-Shammari', location: 'Jeddah', text: 'My wedding cake was amazing, all guests praised the taste and look.', rating: 5 },
    { name: 'Mohammed Al-Salem', location: 'Dammam', text: 'Excellent delivery service and always fresh sweets. Thank you Al-Joudia!', rating: 5 },
    { name: 'Sara Al-Ahmed', location: 'Makkah', text: 'I love the variety of products and high quality. I recommend them to everyone.', rating: 5 },
    { name: 'Abdullah Al-Qahtani', location: 'Taif', text: 'Ramadan sweets from Al-Joudia are unmatched!', rating: 5 },
    { name: 'Lamia Al-Harbi', location: 'Madinah', text: 'I order from them for every occasion. Consistent quality and great taste.', rating: 5 },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-secondary/30 to-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-amber-100 text-amber-700 border-amber-200">
            <Star className="w-3 h-3 ml-1 fill-amber-500" />
            {language === 'ar' ? 'آراء عملائنا' : 'Customer Reviews'}
          </Badge>
          <h2 className="text-3xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'ماذا يقول عملاؤنا' : 'What Our Customers Say'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'أكثر من 50,000 عميل سعيد يثقون بالجودية'
              : 'Over 50,000 happy customers trust Al-Joudia'}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.slice(0, 6).map((testimonial, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all border-border/50">
              <CardContent className="p-6">
                <Quote className="w-8 h-8 text-primary/20 mb-4" />
                <p className="text-foreground mb-4 leading-relaxed">{testimonial.text}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <div className="flex items-center gap-1 text-muted-foreground text-sm">
                      <MapPin className="w-3 h-3" />
                      {testimonial.location}
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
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

export default TestimonialsCarouselSection;
