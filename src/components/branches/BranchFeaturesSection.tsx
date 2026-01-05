import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Wifi, Car, Coffee, CreditCard, Clock, Users, Accessibility, Gift } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const BranchFeaturesSection = () => {
  const { language } = useLanguage();

  const features = language === 'ar' ? [
    { icon: Wifi, title: 'واي فاي مجاني', description: 'اتصال إنترنت سريع في جميع الفروع' },
    { icon: Car, title: 'موقف سيارات', description: 'مواقف واسعة ومجانية للعملاء' },
    { icon: Coffee, title: 'منطقة جلوس', description: 'أماكن مريحة للاستمتاع بحلوياتك' },
    { icon: CreditCard, title: 'دفع إلكتروني', description: 'جميع وسائل الدفع متاحة' },
    { icon: Clock, title: 'خدمة سريعة', description: 'تحضير الطلبات في أقل وقت' },
    { icon: Users, title: 'فريق متخصص', description: 'موظفون مدربون لخدمتك' },
    { icon: Accessibility, title: 'سهولة الوصول', description: 'مداخل مخصصة لذوي الاحتياجات' },
    { icon: Gift, title: 'تغليف هدايا', description: 'خدمة تغليف احترافية مجانية' },
  ] : [
    { icon: Wifi, title: 'Free WiFi', description: 'Fast internet in all branches' },
    { icon: Car, title: 'Parking', description: 'Free spacious parking for customers' },
    { icon: Coffee, title: 'Seating Area', description: 'Comfortable spaces to enjoy your sweets' },
    { icon: CreditCard, title: 'Electronic Payment', description: 'All payment methods available' },
    { icon: Clock, title: 'Fast Service', description: 'Orders prepared in minimal time' },
    { icon: Users, title: 'Expert Team', description: 'Trained staff to serve you' },
    { icon: Accessibility, title: 'Accessibility', description: 'Special entrances for accessibility' },
    { icon: Gift, title: 'Gift Wrapping', description: 'Free professional wrapping service' },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            {language === 'ar' ? '✨ مميزات فروعنا' : '✨ Branch Features'}
          </Badge>
          <h2 className="text-3xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'تجربة تسوق مميزة' : 'A Unique Shopping Experience'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'نوفر لك كل ما تحتاجه لتجربة تسوق مريحة وممتعة'
              : 'We provide everything you need for a comfortable and enjoyable shopping experience'}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-lg hover:border-primary/30 transition-all">
              <CardContent className="p-4 text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <feature.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground text-sm mb-1">{feature.title}</h3>
                <p className="text-xs text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BranchFeaturesSection;
