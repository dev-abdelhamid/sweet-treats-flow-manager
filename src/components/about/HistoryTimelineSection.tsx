import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Award, Store, Users, Globe, Rocket } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const HistoryTimelineSection = () => {
  const { language } = useLanguage();

  const milestones = language === 'ar' ? [
    { year: '2000', icon: Rocket, title: 'البداية', description: 'افتتاح أول فرع في الرياض بمنتجات محدودة وحلم كبير' },
    { year: '2005', icon: Award, title: 'أول جائزة', description: 'حصولنا على جائزة أفضل حلويات في المنطقة الوسطى' },
    { year: '2010', icon: Store, title: 'التوسع', description: 'افتتاح 5 فروع جديدة في مختلف مناطق المملكة' },
    { year: '2015', icon: Users, title: '25,000 عميل', description: 'وصولنا لأكثر من 25,000 عميل دائم' },
    { year: '2020', icon: Globe, title: 'الشحن الدولي', description: 'بدء خدمة الشحن لدول الخليج والعالم العربي' },
    { year: '2024', icon: Store, title: '15 فرعاً', description: 'أصبح لدينا 15 فرعاً في جميع أنحاء المملكة' },
  ] : [
    { year: '2000', icon: Rocket, title: 'The Beginning', description: 'Opening our first branch in Riyadh with limited products and a big dream' },
    { year: '2005', icon: Award, title: 'First Award', description: 'Winning the best sweets award in the Central Region' },
    { year: '2010', icon: Store, title: 'Expansion', description: 'Opening 5 new branches across different regions of the Kingdom' },
    { year: '2015', icon: Users, title: '25,000 Customers', description: 'Reaching more than 25,000 regular customers' },
    { year: '2020', icon: Globe, title: 'International Shipping', description: 'Starting shipping services to Gulf and Arab countries' },
    { year: '2024', icon: Store, title: '15 Branches', description: 'Now we have 15 branches across the Kingdom' },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-secondary/20 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            <Calendar className="w-3 h-3 ml-1" />
            {language === 'ar' ? 'مسيرتنا' : 'Our Journey'}
          </Badge>
          <h2 className="text-3xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'رحلة 24 عاماً من النجاح' : '24 Years Journey of Success'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'من فرع واحد إلى أكبر سلسلة حلويات في المملكة'
              : 'From one branch to the largest sweets chain in the Kingdom'}
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary/20 hidden md:block" />
          
          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className={`flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                <Card className={`flex-1 hover:shadow-lg transition-all ${index % 2 === 0 ? 'md:text-end' : ''}`}>
                  <CardContent className="p-6">
                    <div className={`flex items-center gap-4 mb-3 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <milestone.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <Badge variant="secondary" className="mb-1">{milestone.year}</Badge>
                        <h3 className="font-bold text-foreground">{milestone.title}</h3>
                      </div>
                    </div>
                    <p className="text-muted-foreground">{milestone.description}</p>
                  </CardContent>
                </Card>
                
                <div className="hidden md:flex w-12 h-12 rounded-full bg-primary text-primary-foreground items-center justify-center font-bold text-sm z-10">
                  {milestone.year.slice(-2)}
                </div>
                
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HistoryTimelineSection;
