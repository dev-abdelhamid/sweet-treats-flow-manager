import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Building2 } from 'lucide-react';

const RegionsMapSection = () => {
  const { language } = useLanguage();

  const regions = language === 'ar' ? [
    { name: 'الرياض', branches: 3, color: 'bg-primary' },
    { name: 'جدة', branches: 2, color: 'bg-rose-500' },
    { name: 'الدمام', branches: 2, color: 'bg-amber-500' },
    { name: 'مكة المكرمة', branches: 1, color: 'bg-emerald-500' },
    { name: 'المدينة المنورة', branches: 1, color: 'bg-blue-500' },
    { name: 'منطقة الشمالية', branches: 3, color: 'bg-purple-500' },
    { name: 'منطقة الجنوبية', branches: 3, color: 'bg-cyan-500' },
  ] : [
    { name: 'Riyadh', branches: 3, color: 'bg-primary' },
    { name: 'Jeddah', branches: 2, color: 'bg-rose-500' },
    { name: 'Dammam', branches: 2, color: 'bg-amber-500' },
    { name: 'Makkah', branches: 1, color: 'bg-emerald-500' },
    { name: 'Madinah', branches: 1, color: 'bg-blue-500' },
    { name: 'Northern Region', branches: 3, color: 'bg-purple-500' },
    { name: 'Southern Region', branches: 3, color: 'bg-cyan-500' },
  ];

  return (
    <section className="py-12 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-3">
            <MapPin className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-bold text-foreground">
              {language === 'ar' ? 'تغطية شاملة في المملكة' : 'Nationwide Coverage'}
            </h2>
          </div>
          <p className="text-muted-foreground text-sm">
            {language === 'ar' 
              ? '15 فرع يخدمونك في جميع مناطق المملكة'
              : '15 branches serving you across the Kingdom'}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {regions.map((region, index) => (
            <Card key={index} className="hover:shadow-lg transition-all border-border/50 hover:border-primary/30 cursor-pointer group">
              <CardContent className="p-4 text-center">
                <div className={`w-10 h-10 mx-auto rounded-full ${region.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-medium text-foreground text-sm mb-1">{region.name}</h3>
                <p className="text-xs text-muted-foreground">
                  {region.branches} {language === 'ar' ? 'فرع' : 'branches'}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RegionsMapSection;