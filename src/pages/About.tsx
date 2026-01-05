import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Award, Heart, Users, TrendingUp, Shield, Star, Factory, Truck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import TeamSection from '@/components/about/TeamSection';
import VisionSection from '@/components/about/VisionSection';
import AwardsSection from '@/components/about/AwardsSection';
import PartnersSection from '@/components/about/PartnersSection';
import HistoryTimelineSection from '@/components/about/HistoryTimelineSection';
import CertificationsSection from '@/components/about/CertificationsSection';

const About = () => {
  const { language, dir } = useLanguage();

  const values = language === 'ar' ? [
    { icon: Award, title: 'الجودة', description: 'نلتزم بأعلى معايير الجودة في كل منتج نقدمه' },
    { icon: Heart, title: 'الشغف', description: 'نحب ما نفعله ونصنع كل قطعة بحب وعناية' },
    { icon: Users, title: 'العملاء', description: 'رضا عملائنا هو أولويتنا القصوى' },
    { icon: TrendingUp, title: 'الابتكار', description: 'نطور منتجاتنا باستمرار لنقدم الأفضل' }
  ] : [
    { icon: Award, title: 'Quality', description: 'We are committed to the highest quality standards' },
    { icon: Heart, title: 'Passion', description: 'We love what we do and craft each piece with care' },
    { icon: Users, title: 'Customers', description: 'Customer satisfaction is our top priority' },
    { icon: TrendingUp, title: 'Innovation', description: 'We continuously develop our products' }
  ];

  const stats = language === 'ar' ? [
    { value: '15+', label: 'فرع' },
    { value: '500+', label: 'منتج' },
    { value: '50K+', label: 'عميل سعيد' },
    { value: '24+', label: 'عام خبرة' }
  ] : [
    { value: '15+', label: 'Branches' },
    { value: '500+', label: 'Products' },
    { value: '50K+', label: 'Happy Customers' },
    { value: '24+', label: 'Years Experience' }
  ];

  return (
    <>
      <Helmet>
        <title>{language === 'ar' ? 'من نحن | الجودية للحلويات - 24 عاماً من التميز' : 'About Us | Al-Joudia Sweets - 24 Years of Excellence'}</title>
        <meta name="description" content={language === 'ar' ? 
          'تعرف على قصة الجودية للحلويات. 24 عاماً من الخبرة في صناعة أجود أنواع الحلويات. فريق محترف وشهادات جودة عالمية.' :
          'Learn about Al-Joudia Sweets story. 24 years of experience in making the finest sweets. Professional team and international quality certifications.'
        } />
      </Helmet>
      <div className="min-h-screen bg-background" dir={dir}>
        <Navbar />
        
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
                {language === 'ar' ? 'من نحن' : 'About Us'}
              </h1>
              <p className="text-lg text-muted-foreground">
                {language === 'ar' 
                  ? 'رحلة بدأت منذ عقدين من الشغف والإبداع في صناعة أجود أنواع الحلويات'
                  : 'A journey that started two decades ago with passion and creativity'}
              </p>
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <VisionSection />

        {/* History Timeline */}
        <HistoryTimelineSection />

        {/* Values Section */}
      <section className="py-16 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            {language === 'ar' ? 'قيمنا' : 'Our Values'}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="hover:shadow-lg transition-all">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        </section>

        {/* Team Section */}
        <TeamSection />

        {/* Certifications */}
        <CertificationsSection />

        {/* Awards Section */}
        <AwardsSection />

        {/* Partners Section */}
        <PartnersSection />

        {/* Stats Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {stats.map((stat, index) => (
                <div key={index}>
                  <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
                  <div className="opacity-80">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default About;
