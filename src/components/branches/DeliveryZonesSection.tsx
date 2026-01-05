import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Truck, Clock, MapPin, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';

const DeliveryZonesSection = () => {
  const { language } = useLanguage();

  const zones = language === 'ar' ? [
    { region: 'المنطقة الوسطى', cities: ['الرياض', 'القصيم', 'حائل'], time: '1-2 ساعة', color: 'bg-green-500' },
    { region: 'المنطقة الغربية', cities: ['جدة', 'مكة', 'المدينة', 'الطائف'], time: '2-3 ساعات', color: 'bg-blue-500' },
    { region: 'المنطقة الشرقية', cities: ['الدمام', 'الخبر', 'الأحساء'], time: '2-3 ساعات', color: 'bg-purple-500' },
    { region: 'المنطقة الجنوبية', cities: ['أبها', 'جازان', 'نجران'], time: '3-4 ساعات', color: 'bg-amber-500' },
  ] : [
    { region: 'Central Region', cities: ['Riyadh', 'Qassim', 'Hail'], time: '1-2 hours', color: 'bg-green-500' },
    { region: 'Western Region', cities: ['Jeddah', 'Makkah', 'Madinah', 'Taif'], time: '2-3 hours', color: 'bg-blue-500' },
    { region: 'Eastern Region', cities: ['Dammam', 'Khobar', 'Al Ahsa'], time: '2-3 hours', color: 'bg-purple-500' },
    { region: 'Southern Region', cities: ['Abha', 'Jazan', 'Najran'], time: '3-4 hours', color: 'bg-amber-500' },
  ];

  const benefits = language === 'ar' ? [
    'توصيل مجاني للطلبات أكثر من 200 ريال',
    'تتبع الطلب لحظة بلحظة',
    'تغليف خاص للحفاظ على الجودة',
    'إمكانية تحديد موعد التوصيل',
  ] : [
    'Free delivery for orders over 200 SAR',
    'Real-time order tracking',
    'Special packaging to maintain quality',
    'Scheduled delivery option',
  ];

  return (
    <section className="py-16 bg-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            <Truck className="w-3 h-3 ml-1" />
            {language === 'ar' ? 'خدمة التوصيل' : 'Delivery Service'}
          </Badge>
          <h2 className="text-3xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'نوصل لكل مكان' : 'We Deliver Everywhere'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'خدمة توصيل سريعة وموثوقة لجميع مناطق المملكة'
              : 'Fast and reliable delivery service to all regions of the Kingdom'}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="grid sm:grid-cols-2 gap-4">
            {zones.map((zone, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-all">
                <div className={`h-2 ${zone.color}`} />
                <CardContent className="p-4">
                  <h3 className="font-bold text-foreground mb-2">{zone.region}</h3>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
                    <Clock className="w-4 h-4" />
                    <span>{zone.time}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {zone.cities.map((city, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        <MapPin className="w-3 h-3 ml-1" />
                        {city}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-foreground mb-6">
                {language === 'ar' ? 'مميزات التوصيل' : 'Delivery Benefits'}
              </h3>
              <ul className="space-y-4 mb-6">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
              <Link to="/services/delivery">
                <Button className="w-full">
                  {language === 'ar' ? 'تفاصيل خدمة التوصيل' : 'Delivery Service Details'}
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default DeliveryZonesSection;
