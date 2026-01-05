import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Navigation, Phone, Clock } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';

const LocationsMapSection = () => {
  const { language } = useLanguage();

  const mainBranches = language === 'ar' ? [
    { city: 'الرياض', address: 'شارع الملك فهد، حي النخيل', phone: '011-234-5678', hours: 'السبت-الخميس: 9ص-11م' },
    { city: 'جدة', address: 'حي الحمراء، شارع التحلية', phone: '012-345-6789', hours: 'السبت-الخميس: 9ص-11م' },
    { city: 'الدمام', address: 'حي الشاطئ، شارع الخليج', phone: '013-456-7890', hours: 'السبت-الخميس: 9ص-11م' },
  ] : [
    { city: 'Riyadh', address: 'King Fahd Road, Al Nakheel', phone: '011-234-5678', hours: 'Sat-Thu: 9AM-11PM' },
    { city: 'Jeddah', address: 'Al Hamra District, Tahlia St', phone: '012-345-6789', hours: 'Sat-Thu: 9AM-11PM' },
    { city: 'Dammam', address: 'Al Shatea, Gulf Road', phone: '013-456-7890', hours: 'Sat-Thu: 9AM-11PM' },
  ];

  return (
    <section className="py-16 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            <MapPin className="w-3 h-3 ml-1" />
            {language === 'ar' ? 'فروعنا الرئيسية' : 'Main Branches'}
          </Badge>
          <h2 className="text-3xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'زورنا في أقرب فرع' : 'Visit Us at the Nearest Branch'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar' 
              ? '15 فرعاً في جميع أنحاء المملكة لخدمتك'
              : '15 branches across the Kingdom to serve you'}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {mainBranches.map((branch, index) => (
            <Card key={index} className="hover:shadow-lg transition-all overflow-hidden">
              <div className="h-40 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                <MapPin className="w-16 h-16 text-primary/30" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">{branch.city}</h3>
                <div className="space-y-2 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{branch.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-primary" />
                    <span>{branch.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>{branch.hours}</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full gap-2">
                  <Navigation className="w-4 h-4" />
                  {language === 'ar' ? 'احصل على الاتجاهات' : 'Get Directions'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link to="/branches">
            <Button size="lg">
              <MapPin className="w-5 h-5 ml-2" />
              {language === 'ar' ? 'عرض جميع الفروع' : 'View All Branches'}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LocationsMapSection;
