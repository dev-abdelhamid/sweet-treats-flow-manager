import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ChefHat, Award, Users2, Briefcase } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const TeamSection = () => {
  const { language, dir } = useLanguage();

  const team = [
    {
      name: language === 'ar' ? 'أ. محمد الجودي' : 'Mr. Mohammed Al-Joudi',
      role: language === 'ar' ? 'المؤسس والمدير التنفيذي' : 'Founder & CEO',
      icon: Briefcase,
      description: language === 'ar' 
        ? 'خبرة أكثر من 25 عاماً في صناعة الحلويات'
        : 'Over 25 years of experience in the sweets industry',
    },
    {
      name: language === 'ar' ? 'شيف أحمد العمري' : 'Chef Ahmed Al-Omari',
      role: language === 'ar' ? 'رئيس الطهاة' : 'Head Chef',
      icon: ChefHat,
      description: language === 'ar' 
        ? 'متخصص في الحلويات الفرنسية والشرقية'
        : 'Specialist in French and Oriental pastries',
    },
    {
      name: language === 'ar' ? 'أ. سارة القحطاني' : 'Ms. Sara Al-Qahtani',
      role: language === 'ar' ? 'مديرة الجودة' : 'Quality Manager',
      icon: Award,
      description: language === 'ar' 
        ? 'تضمن أعلى معايير الجودة والسلامة'
        : 'Ensures the highest quality and safety standards',
    },
    {
      name: language === 'ar' ? 'أ. فهد الرشيد' : 'Mr. Fahad Al-Rashid',
      role: language === 'ar' ? 'مدير العمليات' : 'Operations Manager',
      icon: Users2,
      description: language === 'ar' 
        ? 'يشرف على جميع الفروع والعمليات'
        : 'Oversees all branches and operations',
    },
  ];

  return (
    <section className="py-16 bg-background" dir={dir}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'فريق القيادة' : 'Leadership Team'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'فريق من الخبراء المتخصصين يقودون رحلتنا نحو التميز'
              : 'A team of specialized experts leading our journey to excellence'}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
              <CardContent className="p-6 text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <member.icon className="w-10 h-10 text-primary" />
                </div>
                <h3 className="font-bold text-lg text-foreground mb-1">{member.name}</h3>
                <p className="text-primary font-medium text-sm mb-3">{member.role}</p>
                <p className="text-sm text-muted-foreground">{member.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
