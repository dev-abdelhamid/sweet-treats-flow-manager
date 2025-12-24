import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Testimonials = () => {
  const { language, dir } = useLanguage();

  const testimonials = [
    {
      name: language === 'ar' ? 'سارة أحمد' : 'Sara Ahmed',
      role: language === 'ar' ? 'عميلة منتظمة' : 'Regular Customer',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      rating: 5,
      text: language === 'ar' 
        ? 'أفضل حلويات في الرياض! الكيك طازج ولذيذ جداً. أنصح الجميع بتجربة منتجاتهم'
        : 'Best sweets in Riyadh! The cake is fresh and very delicious. I recommend everyone to try their products'
    },
    {
      name: language === 'ar' ? 'محمد العلي' : 'Mohammed Al-Ali',
      role: language === 'ar' ? 'عميل VIP' : 'VIP Customer',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      rating: 5,
      text: language === 'ar'
        ? 'طلبت كيك مخصص لعيد ميلاد ابنتي وكان رائعاً! الجودة والطعم لا مثيل لهما'
        : 'I ordered a custom cake for my daughter\'s birthday and it was amazing! The quality and taste are unmatched'
    },
    {
      name: language === 'ar' ? 'نورة الشمري' : 'Noura Al-Shammari',
      role: language === 'ar' ? 'عميلة' : 'Customer',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      rating: 5,
      text: language === 'ar'
        ? 'الخدمة ممتازة والتوصيل سريع. أطلب منهم دائماً لكل المناسبات'
        : 'Excellent service and fast delivery. I always order from them for all occasions'
    },
    {
      name: language === 'ar' ? 'فهد الدوسري' : 'Fahad Al-Dosari',
      role: language === 'ar' ? 'صاحب مطعم' : 'Restaurant Owner',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      rating: 5,
      text: language === 'ar'
        ? 'نتعامل معهم كمورد رئيسي للحلويات. الجودة ثابتة والاتفاقيات موثوقة'
        : 'We deal with them as our main dessert supplier. Quality is consistent and agreements are reliable'
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-secondary/20" dir={dir}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'ماذا يقول عملاؤنا' : 'What Our Customers Say'}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'آراء عملائنا الكرام تعكس التزامنا بالجودة والتميز'
              : 'Our valued customers\' opinions reflect our commitment to quality and excellence'}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="border-border/50 bg-background hover:shadow-lg transition-shadow duration-300"
            >
              <CardContent className="p-6">
                <Quote className="w-8 h-8 text-primary/20 mb-4" />
                
                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>
                
                <div className="flex items-center gap-3">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
                  />
                  <div>
                    <h4 className="font-semibold text-foreground text-sm">{testimonial.name}</h4>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
                
                <div className="flex gap-1 mt-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '15,000+', label: language === 'ar' ? 'عميل سعيد' : 'Happy Customers' },
            { value: '4.9', label: language === 'ar' ? 'تقييم متوسط' : 'Average Rating' },
            { value: '50,000+', label: language === 'ar' ? 'طلب منجز' : 'Orders Completed' },
            { value: '99%', label: language === 'ar' ? 'نسبة الرضا' : 'Satisfaction Rate' },
          ].map((stat, i) => (
            <div key={i}>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
