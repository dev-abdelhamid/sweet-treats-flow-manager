import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingBag, MapPin, Cake, Truck, Phone, HelpCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const QuickLinksSection = () => {
  const { language, dir } = useLanguage();

  const quickLinks = [
    {
      icon: ShoppingBag,
      title: language === 'ar' ? 'تصفح المنتجات' : 'Browse Products',
      description: language === 'ar' ? 'اكتشف تشكيلتنا المميزة' : 'Discover our special collection',
      link: '/products',
      color: 'bg-blue-500/10 text-blue-600',
    },
    {
      icon: MapPin,
      title: language === 'ar' ? 'فروعنا' : 'Our Branches',
      description: language === 'ar' ? 'اعثر على أقرب فرع' : 'Find the nearest branch',
      link: '/branches',
      color: 'bg-green-500/10 text-green-600',
    },
    {
      icon: Cake,
      title: language === 'ar' ? 'طلب مخصص' : 'Custom Order',
      description: language === 'ar' ? 'صمم كيكك الخاص' : 'Design your own cake',
      link: '/custom-order',
      color: 'bg-pink-500/10 text-pink-600',
    },
    {
      icon: Truck,
      title: language === 'ar' ? 'خدمة التوصيل' : 'Delivery Service',
      description: language === 'ar' ? 'توصيل لجميع المناطق' : 'Delivery to all areas',
      link: '/services/delivery',
      color: 'bg-amber-500/10 text-amber-600',
    },
    {
      icon: HelpCircle,
      title: language === 'ar' ? 'الأسئلة الشائعة' : 'FAQ',
      description: language === 'ar' ? 'إجابات لأسئلتك' : 'Answers to your questions',
      link: '/contact#faq',
      color: 'bg-purple-500/10 text-purple-600',
    },
    {
      icon: Phone,
      title: language === 'ar' ? 'اتصل بنا' : 'Call Us',
      description: '+966 11 234 5678',
      link: 'tel:+966112345678',
      color: 'bg-red-500/10 text-red-600',
      external: true,
    },
  ];

  return (
    <section className="py-16 bg-secondary/20" dir={dir}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'روابط سريعة' : 'Quick Links'}
          </h2>
          <p className="text-muted-foreground">
            {language === 'ar' 
              ? 'وصول سريع لما تبحث عنه'
              : 'Quick access to what you are looking for'}
          </p>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
          {quickLinks.map((item, index) => (
            item.external ? (
              <a key={index} href={item.link}>
                <Card className="h-full hover:shadow-lg transition-all group cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <div className={`w-12 h-12 mx-auto mb-3 rounded-xl ${item.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <item.icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-1 text-sm">{item.title}</h3>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              </a>
            ) : (
              <Link key={index} to={item.link}>
                <Card className="h-full hover:shadow-lg transition-all group cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <div className={`w-12 h-12 mx-auto mb-3 rounded-xl ${item.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <item.icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-1 text-sm">{item.title}</h3>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              </Link>
            )
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickLinksSection;
