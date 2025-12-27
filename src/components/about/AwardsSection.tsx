import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, Medal, Award, Star } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const AwardsSection = () => {
  const { language, dir } = useLanguage();

  const awards = [
    {
      icon: Trophy,
      title: language === 'ar' ? 'أفضل مخبز سعودي' : 'Best Saudi Bakery',
      year: '2024',
      organization: language === 'ar' ? 'جوائز الطهي السعودية' : 'Saudi Culinary Awards',
    },
    {
      icon: Medal,
      title: language === 'ar' ? 'شهادة الجودة الذهبية' : 'Gold Quality Certificate',
      year: '2023',
      organization: language === 'ar' ? 'هيئة الغذاء والدواء' : 'Food & Drug Authority',
    },
    {
      icon: Award,
      title: language === 'ar' ? 'أفضل خدمة عملاء' : 'Best Customer Service',
      year: '2023',
      organization: language === 'ar' ? 'جوائز التميز' : 'Excellence Awards',
    },
    {
      icon: Star,
      title: language === 'ar' ? 'العلامة التجارية المفضلة' : 'Favorite Brand',
      year: '2022',
      organization: language === 'ar' ? 'استطلاع المستهلك' : 'Consumer Poll',
    },
  ];

  const certifications = [
    language === 'ar' ? 'ISO 22000' : 'ISO 22000',
    language === 'ar' ? 'حلال معتمد' : 'Halal Certified',
    language === 'ar' ? 'HACCP' : 'HACCP',
    language === 'ar' ? 'سعودي 100%' : '100% Saudi',
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-primary/5 to-accent/5" dir={dir}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'جوائزنا وشهاداتنا' : 'Awards & Certifications'}
          </h2>
          <p className="text-muted-foreground">
            {language === 'ar' 
              ? 'اعتراف بتميزنا والتزامنا بالجودة'
              : 'Recognition of our excellence and commitment to quality'}
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {awards.map((award, index) => (
            <Card key={index} className="text-center hover:shadow-xl transition-all group">
              <CardContent className="p-6">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-yellow-400/20 to-amber-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <award.icon className="w-8 h-8 text-yellow-600" />
                </div>
                <Badge variant="secondary" className="mb-3">{award.year}</Badge>
                <h3 className="font-bold text-foreground mb-2">{award.title}</h3>
                <p className="text-sm text-muted-foreground">{award.organization}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {certifications.map((cert, index) => (
            <Badge 
              key={index} 
              variant="outline" 
              className="px-6 py-3 text-base border-2 border-primary/30 bg-background hover:bg-primary/5"
            >
              {cert}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AwardsSection;
