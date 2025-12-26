import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Building2, Award, Shield, Star } from 'lucide-react';

const PartnersSection = () => {
  const { language } = useLanguage();

  const partners = [
    { name: 'Marriott Hotels', logo: '🏨' },
    { name: 'Hilton', logo: '🏰' },
    { name: 'Four Seasons', logo: '🌟' },
    { name: 'Le Meridien', logo: '✨' },
    { name: 'Fairmont', logo: '👑' },
    { name: 'Ritz Carlton', logo: '💎' },
  ];

  const certifications = language === 'ar' ? [
    { icon: Shield, title: 'شهادة HACCP', desc: 'معايير سلامة الغذاء' },
    { icon: Award, title: 'ISO 22000', desc: 'إدارة سلامة الغذاء' },
    { icon: Star, title: 'حلال معتمد', desc: 'من الجهات الرسمية' },
  ] : [
    { icon: Shield, title: 'HACCP Certified', desc: 'Food Safety Standards' },
    { icon: Award, title: 'ISO 22000', desc: 'Food Safety Management' },
    { icon: Star, title: 'Halal Certified', desc: 'Official Certification' },
  ];

  return (
    <section className="py-16 md:py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Partners */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Building2 className="w-6 h-6 text-primary" />
            <h2 className="text-xl md:text-2xl font-bold text-foreground">
              {language === 'ar' ? 'شركاؤنا في النجاح' : 'Our Success Partners'}
            </h2>
          </div>
          <p className="text-muted-foreground text-sm">
            {language === 'ar' 
              ? 'نفخر بتقديم خدماتنا لأفضل الفنادق والشركات'
              : 'Proud to serve the best hotels and companies'}
          </p>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12 mb-16">
          {partners.map((partner, index) => (
            <div 
              key={index}
              className="flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-background/50 transition-colors cursor-pointer group"
            >
              <span className="text-4xl md:text-5xl grayscale group-hover:grayscale-0 transition-all">
                {partner.logo}
              </span>
              <span className="text-xs text-muted-foreground">{partner.name}</span>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="border-t border-border pt-12">
          <div className="text-center mb-8">
            <h3 className="text-lg font-semibold text-foreground">
              {language === 'ar' ? 'شهاداتنا واعتماداتنا' : 'Our Certifications'}
            </h3>
          </div>
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            {certifications.map((cert, index) => (
              <div 
                key={index}
                className="flex items-center gap-3 px-6 py-3 bg-background rounded-xl border border-border/50"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <cert.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-medium text-foreground text-sm">{cert.title}</div>
                  <div className="text-xs text-muted-foreground">{cert.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;