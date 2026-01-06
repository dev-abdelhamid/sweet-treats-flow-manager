import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Zap, Gift, Truck, Clock, Sparkles, ChevronRight, ChevronLeft, Phone, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';

const QuickOrderSection = () => {
  const { language } = useLanguage();
  const Arrow = language === 'ar' ? ChevronLeft : ChevronRight;

  const orderOptions = [
    {
      id: 'quick',
      icon: Zap,
      title: language === 'ar' ? 'طلب سريع' : 'Quick Order',
      description: language === 'ar' ? 'اطلب من منتجاتنا الجاهزة للتوصيل الفوري' : 'Order from our ready products for immediate delivery',
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-50 dark:bg-yellow-950/30',
      link: '/products',
      time: language === 'ar' ? '30 دقيقة' : '30 mins'
    },
    {
      id: 'custom',
      icon: Sparkles,
      title: language === 'ar' ? 'طلب مخصص' : 'Custom Order',
      description: language === 'ar' ? 'صمم كيكتك الخاصة بالشكل واللون والنكهة التي تريد' : 'Design your own cake with the shape, color and flavor you want',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50 dark:bg-purple-950/30',
      link: '/custom-order',
      time: language === 'ar' ? '24-48 ساعة' : '24-48 hours'
    },
    {
      id: 'occasion',
      icon: Gift,
      title: language === 'ar' ? 'طلب مناسبة' : 'Occasion Order',
      description: language === 'ar' ? 'باقات جاهزة للأعراس والمناسبات الخاصة' : 'Ready packages for weddings and special occasions',
      color: 'from-rose-500 to-red-500',
      bgColor: 'bg-rose-50 dark:bg-rose-950/30',
      link: '/services/occasion-sweets',
      time: language === 'ar' ? '3-7 أيام' : '3-7 days'
    },
  ];

  const deliveryFeatures = [
    { icon: Truck, text: language === 'ar' ? 'توصيل مجاني للطلبات فوق 200 ر.س' : 'Free delivery for orders over 200 SAR' },
    { icon: Clock, text: language === 'ar' ? 'توصيل خلال 30 دقيقة في المدن الرئيسية' : 'Delivery within 30 mins in major cities' },
    { icon: Gift, text: language === 'ar' ? 'تغليف هدايا مجاني' : 'Free gift wrapping' },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">
            <Zap className="w-3 h-3 ml-1" />
            {language === 'ar' ? 'اطلب الآن' : 'Order Now'}
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'طرق الطلب السهلة' : 'Easy Ordering Options'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'اختر الطريقة المناسبة لك واستمتع بأشهى الحلويات'
              : 'Choose the method that suits you and enjoy the most delicious sweets'}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {orderOptions.map((option) => (
            <Link key={option.id} to={option.link}>
              <Card className={`h-full overflow-hidden border-border/50 hover:shadow-xl transition-all duration-300 group ${option.bgColor}`}>
                <CardContent className="p-6">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${option.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <option.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{option.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{option.description}</p>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="text-xs">
                      <Clock className="w-3 h-3 ml-1" />
                      {option.time}
                    </Badge>
                    <Button variant="ghost" size="sm" className="gap-1 text-primary">
                      {language === 'ar' ? 'اطلب' : 'Order'}
                      <Arrow className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Delivery Features */}
        <div className="bg-background rounded-2xl p-6 border border-border/50 shadow-sm">
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            {deliveryFeatures.map((feature, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-secondary/30 rounded-lg">
                <feature.icon className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-sm text-foreground">{feature.text}</span>
              </div>
            ))}
          </div>
          
          {/* Quick Contact */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 border-t border-border/50">
            <span className="text-sm text-muted-foreground">
              {language === 'ar' ? 'أو تواصل معنا مباشرة:' : 'Or contact us directly:'}
            </span>
            <div className="flex gap-3">
              <Button variant="outline" className="gap-2">
                <Phone className="w-4 h-4" />
                920-000-000
              </Button>
              <Button className="gap-2 bg-green-600 hover:bg-green-700">
                <MessageCircle className="w-4 h-4" />
                {language === 'ar' ? 'واتساب' : 'WhatsApp'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuickOrderSection;