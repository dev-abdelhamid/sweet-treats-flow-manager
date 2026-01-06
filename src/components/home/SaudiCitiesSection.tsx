import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Truck, Clock, Users, ChevronRight, ChevronLeft, Star } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';

const SaudiCitiesSection = () => {
  const { language } = useLanguage();
  const Arrow = language === 'ar' ? ChevronLeft : ChevronRight;

  const cities = [
    { 
      id: 'riyadh',
      name: language === 'ar' ? 'الرياض' : 'Riyadh', 
      branches: 3,
      image: 'https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?w=400&h=300&fit=crop',
      landmark: language === 'ar' ? 'برج المملكة' : 'Kingdom Tower',
      deliveryTime: language === 'ar' ? 'توصيل خلال ساعة' : 'Delivery within 1 hour'
    },
    { 
      id: 'jeddah',
      name: language === 'ar' ? 'جدة' : 'Jeddah', 
      branches: 2,
      image: 'https://images.unsplash.com/photo-1578895101408-1a36b834405b?w=400&h=300&fit=crop',
      landmark: language === 'ar' ? 'نافورة الملك فهد' : 'King Fahd Fountain',
      deliveryTime: language === 'ar' ? 'توصيل خلال ساعة' : 'Delivery within 1 hour'
    },
    { 
      id: 'dammam',
      name: language === 'ar' ? 'الدمام' : 'Dammam', 
      branches: 2,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
      landmark: language === 'ar' ? 'كورنيش الدمام' : 'Dammam Corniche',
      deliveryTime: language === 'ar' ? 'توصيل خلال ساعتين' : 'Delivery within 2 hours'
    },
    { 
      id: 'makkah',
      name: language === 'ar' ? 'مكة المكرمة' : 'Makkah', 
      branches: 1,
      image: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=400&h=300&fit=crop',
      landmark: language === 'ar' ? 'المسجد الحرام' : 'Grand Mosque',
      deliveryTime: language === 'ar' ? 'توصيل خلال ساعة' : 'Delivery within 1 hour'
    },
    { 
      id: 'madinah',
      name: language === 'ar' ? 'المدينة المنورة' : 'Madinah', 
      branches: 1,
      image: 'https://images.unsplash.com/photo-1542816417-0983c9c9ad53?w=400&h=300&fit=crop',
      landmark: language === 'ar' ? 'المسجد النبوي' : 'Prophet\'s Mosque',
      deliveryTime: language === 'ar' ? 'توصيل خلال ساعتين' : 'Delivery within 2 hours'
    },
    { 
      id: 'khobar',
      name: language === 'ar' ? 'الخبر' : 'Khobar', 
      branches: 1,
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&h=300&fit=crop',
      landmark: language === 'ar' ? 'جسر الملك فهد' : 'King Fahd Causeway',
      deliveryTime: language === 'ar' ? 'توصيل خلال ساعتين' : 'Delivery within 2 hours'
    },
    { 
      id: 'taif',
      name: language === 'ar' ? 'الطائف' : 'Taif', 
      branches: 1,
      image: 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=400&h=300&fit=crop',
      landmark: language === 'ar' ? 'مدينة الورود' : 'City of Roses',
      deliveryTime: language === 'ar' ? 'توصيل خلال ساعتين' : 'Delivery within 2 hours'
    },
    { 
      id: 'abha',
      name: language === 'ar' ? 'أبها' : 'Abha', 
      branches: 1,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      landmark: language === 'ar' ? 'جبال عسير' : 'Asir Mountains',
      deliveryTime: language === 'ar' ? 'توصيل خلال 3 ساعات' : 'Delivery within 3 hours'
    },
  ];

  const stats = [
    { icon: MapPin, value: '15+', label: language === 'ar' ? 'فرع في المملكة' : 'Branches in KSA' },
    { icon: Users, value: '500K+', label: language === 'ar' ? 'عميل سعيد' : 'Happy Customers' },
    { icon: Truck, value: '100K+', label: language === 'ar' ? 'طلب شهرياً' : 'Monthly Orders' },
    { icon: Clock, value: '30', label: language === 'ar' ? 'دقيقة متوسط التوصيل' : 'Min Avg Delivery' },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-accent/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-green-100 text-green-700 border-green-200">
            <MapPin className="w-3 h-3 ml-1" />
            {language === 'ar' ? 'تغطية شاملة' : 'Full Coverage'}
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'نخدمك في جميع مدن المملكة' : 'Serving All Cities in Saudi Arabia'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'من الرياض إلى جدة ومن الدمام إلى أبها، نوصل إليك أينما كنت في المملكة العربية السعودية'
              : 'From Riyadh to Jeddah and from Dammam to Abha, we deliver to you wherever you are in Saudi Arabia'}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center p-4 bg-background/60 backdrop-blur border-border/50">
              <stat.icon className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-2xl md:text-3xl font-bold text-foreground">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </Card>
          ))}
        </div>

        {/* Cities Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {cities.map((city, index) => (
            <Link key={city.id} to="/branches">
              <Card className="overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-300 border-border/50 hover:border-primary/30">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img 
                    src={city.image} 
                    alt={city.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <Badge className="absolute top-2 end-2 bg-primary/90 text-primary-foreground text-xs">
                    {city.branches} {language === 'ar' ? 'فرع' : 'branch'}
                  </Badge>
                  <div className="absolute bottom-0 start-0 end-0 p-3">
                    <h3 className="text-white font-bold text-lg mb-1">{city.name}</h3>
                    <p className="text-white/80 text-xs mb-1">{city.landmark}</p>
                    <div className="flex items-center gap-1 text-white/70 text-xs">
                      <Truck className="w-3 h-3" />
                      {city.deliveryTime}
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link to="/branches">
            <Button size="lg" className="gap-2">
              <MapPin className="w-5 h-5" />
              {language === 'ar' ? 'عرض جميع الفروع' : 'View All Branches'}
              <Arrow className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Saudi Map Decoration */}
        <div className="relative mt-12 p-8 bg-gradient-to-br from-green-500/10 to-primary/10 rounded-2xl border border-border/50">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-start">
              <div className="text-5xl mb-3">🇸🇦</div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                {language === 'ar' ? 'فخورون بخدمة المملكة' : 'Proud to Serve the Kingdom'}
              </h3>
              <p className="text-muted-foreground text-sm max-w-md">
                {language === 'ar' 
                  ? 'منذ أكثر من 15 عاماً ونحن نقدم أجود الحلويات لأهل المملكة العربية السعودية'
                  : 'For over 15 years, we have been providing the finest sweets to the people of Saudi Arabia'}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-center">
                <Star className="w-8 h-8 text-amber-500 mx-auto mb-1" />
                <div className="text-2xl font-bold text-foreground">4.9</div>
                <div className="text-xs text-muted-foreground">{language === 'ar' ? 'تقييم العملاء' : 'Customer Rating'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SaudiCitiesSection;