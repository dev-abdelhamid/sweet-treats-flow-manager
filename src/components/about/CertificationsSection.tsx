import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, Award, Leaf, Heart, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const CertificationsSection = () => {
  const { language } = useLanguage();

  const certifications = language === 'ar' ? [
    { icon: Shield, title: 'شهادة الأيزو 22000', description: 'معايير سلامة الغذاء العالمية', color: 'bg-blue-500' },
    { icon: Award, title: 'شهادة الجودة السعودية', description: 'معتمدون من هيئة المواصفات', color: 'bg-green-500' },
    { icon: Leaf, title: 'شهادة حلال', description: 'جميع منتجاتنا حلال 100%', color: 'bg-emerald-500' },
    { icon: Heart, title: 'شهادة HACCP', description: 'نظام تحليل المخاطر ونقاط التحكم', color: 'bg-red-500' },
  ] : [
    { icon: Shield, title: 'ISO 22000 Certificate', description: 'International food safety standards', color: 'bg-blue-500' },
    { icon: Award, title: 'Saudi Quality Certificate', description: 'Certified by Standards Authority', color: 'bg-green-500' },
    { icon: Leaf, title: 'Halal Certificate', description: 'All our products are 100% halal', color: 'bg-emerald-500' },
    { icon: Heart, title: 'HACCP Certificate', description: 'Hazard analysis and critical control points', color: 'bg-red-500' },
  ];

  const qualities = language === 'ar' ? [
    'مكونات طبيعية 100%',
    'بدون مواد حافظة',
    'إنتاج يومي طازج',
    'فحص جودة مستمر',
    'نظافة عالية المعايير',
    'تدريب مستمر للفريق',
  ] : [
    '100% Natural Ingredients',
    'No Preservatives',
    'Daily Fresh Production',
    'Continuous Quality Check',
    'High Standard Hygiene',
    'Continuous Team Training',
  ];

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            <Shield className="w-3 h-3 ml-1" />
            {language === 'ar' ? 'الشهادات والاعتمادات' : 'Certifications'}
          </Badge>
          <h2 className="text-3xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'جودة معتمدة عالمياً' : 'Internationally Certified Quality'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'نفخر بحصولنا على أعلى الشهادات العالمية في مجال سلامة الغذاء والجودة'
              : 'We are proud to have the highest international certifications in food safety and quality'}
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {certifications.map((cert, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-all overflow-hidden">
              <div className={`h-2 ${cert.color}`} />
              <CardContent className="p-6">
                <div className={`w-16 h-16 rounded-2xl ${cert.color}/10 flex items-center justify-center mx-auto mb-4`}>
                  <cert.icon className={`w-8 h-8 ${cert.color.replace('bg-', 'text-')}`} />
                </div>
                <h3 className="font-bold text-foreground mb-2">{cert.title}</h3>
                <p className="text-sm text-muted-foreground">{cert.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
          <CardContent className="p-8">
            <h3 className="text-xl font-bold text-foreground text-center mb-6">
              {language === 'ar' ? 'التزامنا بالجودة' : 'Our Quality Commitment'}
            </h3>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {qualities.map((quality, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-foreground">{quality}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default CertificationsSection;
