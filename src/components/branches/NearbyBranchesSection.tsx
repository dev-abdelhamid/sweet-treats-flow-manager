import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Navigation, Clock, Phone } from 'lucide-react';

const NearbyBranchesSection = () => {
  const { language } = useLanguage();

  const nearbyBranches = [
    {
      name: language === 'ar' ? 'فرع النخيل' : 'Al Nakheel Branch',
      distance: '2.5 km',
      time: '5 min',
      status: 'open'
    },
    {
      name: language === 'ar' ? 'فرع العليا' : 'Al Olaya Branch',
      distance: '4.2 km',
      time: '10 min',
      status: 'open'
    },
    {
      name: language === 'ar' ? 'فرع الملز' : 'Al Malaz Branch',
      distance: '6.8 km',
      time: '15 min',
      status: 'closing_soon'
    },
  ];

  return (
    <section className="py-10 bg-gradient-to-b from-background to-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Navigation className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">
                {language === 'ar' ? 'الفروع القريبة منك' : 'Nearby Branches'}
              </h2>
              <p className="text-xs text-muted-foreground">
                {language === 'ar' ? 'بناءً على موقعك الحالي' : 'Based on your current location'}
              </p>
            </div>
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <MapPin className="w-4 h-4" />
            {language === 'ar' ? 'تحديد الموقع' : 'Get Location'}
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {nearbyBranches.map((branch, index) => (
            <Card key={index} className="hover:shadow-lg transition-all border-border/50 hover:border-primary/30">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-foreground">{branch.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`w-2 h-2 rounded-full ${branch.status === 'open' ? 'bg-green-500' : 'bg-amber-500'}`} />
                      <span className="text-xs text-muted-foreground">
                        {branch.status === 'open' 
                          ? (language === 'ar' ? 'مفتوح' : 'Open')
                          : (language === 'ar' ? 'يغلق قريباً' : 'Closing Soon')}
                      </span>
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="text-lg font-bold text-primary">{branch.distance}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {branch.time}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1 gap-1">
                    <Navigation className="w-3 h-3" />
                    {language === 'ar' ? 'التوجه' : 'Navigate'}
                  </Button>
                  <Button size="sm" variant="outline" className="px-3">
                    <Phone className="w-3 h-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NearbyBranchesSection;