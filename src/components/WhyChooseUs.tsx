import React from 'react';
import { Award, Clock, Truck, Shield, Heart, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const WhyChooseUs = () => {
  const { language, dir } = useLanguage();

  const reasons = [
    {
      icon: Award,
      title: language === 'ar' ? 'جودة عالية' : 'Premium Quality',
      description: language === 'ar' 
        ? 'نستخدم أفضل المكونات الطازجة والطبيعية'
        : 'We use the finest fresh and natural ingredients',
      color: 'bg-yellow-500/10 text-yellow-600'
    },
    {
      icon: Clock,
      title: language === 'ar' ? 'طازج يومياً' : 'Fresh Daily',
      description: language === 'ar'
        ? 'منتجاتنا تُصنع طازجة كل يوم'
        : 'Our products are made fresh every day',
      color: 'bg-green-500/10 text-green-600'
    },
    {
      icon: Truck,
      title: language === 'ar' ? 'توصيل سريع' : 'Fast Delivery',
      description: language === 'ar'
        ? 'توصيل لجميع أنحاء المملكة'
        : 'Delivery to all parts of the Kingdom',
      color: 'bg-blue-500/10 text-blue-600'
    },
    {
      icon: Shield,
      title: language === 'ar' ? 'ضمان الجودة' : 'Quality Guarantee',
      description: language === 'ar'
        ? 'نضمن رضاكم التام أو استرداد المبلغ'
        : 'We guarantee your complete satisfaction or refund',
      color: 'bg-purple-500/10 text-purple-600'
    },
    {
      icon: Heart,
      title: language === 'ar' ? 'صنع بحب' : 'Made with Love',
      description: language === 'ar'
        ? 'كل قطعة تُصنع بعناية واهتمام'
        : 'Every piece is crafted with care and attention',
      color: 'bg-red-500/10 text-red-600'
    },
    {
      icon: Sparkles,
      title: language === 'ar' ? 'تصاميم مميزة' : 'Unique Designs',
      description: language === 'ar'
        ? 'تصاميم إبداعية تناسب جميع المناسبات'
        : 'Creative designs for all occasions',
      color: 'bg-primary/10 text-primary'
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-background" dir={dir}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'لماذا تختارنا؟' : 'Why Choose Us?'}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'نلتزم بتقديم أفضل المنتجات والخدمات لعملائنا الكرام'
              : 'We are committed to providing the best products and services to our valued customers'}
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <div 
              key={index}
              className="group p-6 rounded-2xl bg-secondary/20 hover:bg-secondary/40 border border-border/50 hover:border-primary/30 transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-xl ${reason.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <reason.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">{reason.title}</h3>
              <p className="text-muted-foreground">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
