import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Building2, Users, Gift, Truck, Calendar, Award, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';

const CorporateOrdersSection = () => {
  const { language, dir } = useLanguage();
  const ArrowIcon = language === 'ar' ? ArrowRight : ArrowLeft;

  const services = [
    {
      icon: Building2,
      title: language === 'ar' ? 'طلبات الشركات' : 'Corporate Orders',
      description: language === 'ar' ? 'حلويات للمناسبات والاجتماعات' : 'Sweets for events and meetings',
    },
    {
      icon: Gift,
      title: language === 'ar' ? 'هدايا الموظفين' : 'Employee Gifts',
      description: language === 'ar' ? 'علب هدايا مميزة' : 'Special gift boxes',
    },
    {
      icon: Calendar,
      title: language === 'ar' ? 'اشتراكات شهرية' : 'Monthly Subscriptions',
      description: language === 'ar' ? 'توريد منتظم للمكاتب' : 'Regular office supply',
    },
    {
      icon: Award,
      title: language === 'ar' ? 'حلويات مخصصة' : 'Custom Branding',
      description: language === 'ar' ? 'شعارك على الحلويات' : 'Your logo on sweets',
    },
  ];

  const stats = [
    { value: '500+', label: language === 'ar' ? 'شركة عميلة' : 'Corporate Clients' },
    { value: '10K+', label: language === 'ar' ? 'طلب شركات' : 'Corporate Orders' },
    { value: '98%', label: language === 'ar' ? 'رضا العملاء' : 'Satisfaction Rate' },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-accent/10" dir={dir}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              <Building2 className="w-3 h-3 me-1" />
              {language === 'ar' ? 'للشركات والمؤسسات' : 'For Businesses'}
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {language === 'ar' ? 'خدمات الشركات والجملة' : 'Corporate & Wholesale Services'}
            </h2>
            <p className="text-muted-foreground mb-8">
              {language === 'ar' 
                ? 'نقدم خدمات متكاملة للشركات والمؤسسات مع أسعار تنافسية وخدمة مميزة' 
                : 'We provide comprehensive services for businesses with competitive prices and excellent service'}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {services.map((service, index) => (
                <Card key={index} className="p-4 border-border/50 hover:border-primary/30 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <service.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">{service.title}</h4>
                      <p className="text-xs text-muted-foreground">{service.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <Link to="/contact">
              <Button size="lg" className="gap-2">
                {language === 'ar' ? 'تواصل معنا للعروض' : 'Contact Us for Offers'}
                <ArrowIcon className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=600" 
                alt="Corporate Services"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 start-6 end-6 bg-background rounded-xl shadow-xl p-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                {stats.map((stat, index) => (
                  <div key={index}>
                    <div className="text-2xl font-bold text-primary">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CorporateOrdersSection;
