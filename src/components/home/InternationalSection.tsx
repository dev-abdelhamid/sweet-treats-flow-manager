import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Globe, Plane, Package, ShieldCheck, Clock, HeadphonesIcon } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';

const InternationalSection = () => {
  const { language } = useLanguage();

  const countries = language === 'ar' ? [
    { name: 'الإمارات', flag: '🇦🇪' },
    { name: 'الكويت', flag: '🇰🇼' },
    { name: 'البحرين', flag: '🇧🇭' },
    { name: 'قطر', flag: '🇶🇦' },
    { name: 'عُمان', flag: '🇴🇲' },
    { name: 'الأردن', flag: '🇯🇴' },
    { name: 'مصر', flag: '🇪🇬' },
    { name: 'لبنان', flag: '🇱🇧' },
  ] : [
    { name: 'UAE', flag: '🇦🇪' },
    { name: 'Kuwait', flag: '🇰🇼' },
    { name: 'Bahrain', flag: '🇧🇭' },
    { name: 'Qatar', flag: '🇶🇦' },
    { name: 'Oman', flag: '🇴🇲' },
    { name: 'Jordan', flag: '🇯🇴' },
    { name: 'Egypt', flag: '🇪🇬' },
    { name: 'Lebanon', flag: '🇱🇧' },
  ];

  const features = language === 'ar' ? [
    { icon: Plane, title: 'شحن جوي سريع', desc: 'توصيل خلال 24-48 ساعة' },
    { icon: Package, title: 'تغليف خاص', desc: 'حفظ الجودة والنضارة' },
    { icon: ShieldCheck, title: 'ضمان الوصول', desc: 'تعويض كامل عند التأخير' },
    { icon: HeadphonesIcon, title: 'دعم متواصل', desc: 'خدمة عملاء 24/7' },
  ] : [
    { icon: Plane, title: 'Fast Air Shipping', desc: 'Delivery within 24-48 hours' },
    { icon: Package, title: 'Special Packaging', desc: 'Preserving quality and freshness' },
    { icon: ShieldCheck, title: 'Delivery Guarantee', desc: 'Full compensation for delays' },
    { icon: HeadphonesIcon, title: 'Continuous Support', desc: '24/7 customer service' },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-blue-100 text-blue-700 border-blue-200">
            <Globe className="w-3 h-3 ml-1" />
            {language === 'ar' ? 'شحن دولي' : 'International Shipping'}
          </Badge>
          <h2 className="text-3xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'نوصل لك أينما كنت' : 'We Deliver Wherever You Are'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'استمتع بحلويات الجودية في أي مكان في العالم مع خدمة الشحن الدولي'
              : 'Enjoy Al-Joudia sweets anywhere in the world with our international shipping service'}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-6">
              {language === 'ar' ? 'الدول التي نوصل إليها' : 'Countries We Deliver To'}
            </h3>
            <div className="grid grid-cols-4 gap-4 mb-8">
              {countries.map((country, index) => (
                <Card key={index} className="hover:shadow-md transition-all cursor-pointer group">
                  <CardContent className="p-4 text-center">
                    <span className="text-3xl block mb-2 group-hover:scale-125 transition-transform">{country.flag}</span>
                    <span className="text-sm text-foreground font-medium">{country.name}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Link to="/contact">
              <Button size="lg" className="w-full sm:w-auto">
                <Globe className="w-5 h-5 ml-2" />
                {language === 'ar' ? 'اطلب للخارج الآن' : 'Order Internationally'}
              </Button>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <Card key={index} className="border-border/50 hover:border-primary/30 transition-all">
                <CardContent className="p-4 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InternationalSection;
