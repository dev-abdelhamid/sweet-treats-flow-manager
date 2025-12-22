import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Award, Heart, Users, TrendingUp, Shield, Star, Factory, Truck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';

const About = () => {
  const { language, dir } = useLanguage();

  const values = language === 'ar' ? [
    {
      icon: Award,
      title: 'الجودة',
      description: 'نلتزم بأعلى معايير الجودة في كل منتج نقدمه'
    },
    {
      icon: Heart,
      title: 'الشغف',
      description: 'نحب ما نفعله ونصنع كل قطعة بحب وعناية'
    },
    {
      icon: Users,
      title: 'العملاء',
      description: 'رضا عملائنا هو أولويتنا القصوى'
    },
    {
      icon: TrendingUp,
      title: 'الابتكار',
      description: 'نطور منتجاتنا باستمرار لنقدم الأفضل'
    }
  ] : [
    {
      icon: Award,
      title: 'Quality',
      description: 'We are committed to the highest quality standards in every product'
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'We love what we do and craft each piece with love and care'
    },
    {
      icon: Users,
      title: 'Customers',
      description: 'Customer satisfaction is our top priority'
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'We continuously develop our products to offer the best'
    }
  ];

  const features = language === 'ar' ? [
    {
      icon: Factory,
      title: 'مصنع حديث',
      description: 'مصنع إنتاج مجهز بأحدث التقنيات والمعدات العالمية'
    },
    {
      icon: Shield,
      title: 'معايير صارمة',
      description: 'نتبع أعلى معايير السلامة الغذائية والجودة العالمية'
    },
    {
      icon: Truck,
      title: 'توزيع متكامل',
      description: 'شبكة توزيع واسعة تغطي جميع مناطق المملكة'
    },
    {
      icon: Star,
      title: 'فريق متميز',
      description: 'نخبة من الشيفات والخبراء المتخصصين في صناعة الحلويات'
    }
  ] : [
    {
      icon: Factory,
      title: 'Modern Factory',
      description: 'Production facility equipped with the latest global technologies'
    },
    {
      icon: Shield,
      title: 'Strict Standards',
      description: 'We follow the highest food safety and quality standards'
    },
    {
      icon: Truck,
      title: 'Integrated Distribution',
      description: 'Wide distribution network covering all regions of the Kingdom'
    },
    {
      icon: Star,
      title: 'Distinguished Team',
      description: 'Elite chefs and specialists in the sweets industry'
    }
  ];

  const timeline = language === 'ar' ? [
    { year: '2000', event: 'تأسيس مخبز الجودية الأول في الرياض' },
    { year: '2005', event: 'افتتاح 5 فروع جديدة في مدن مختلفة' },
    { year: '2010', event: 'إطلاق خدمة التوصيل والطلبات المخصصة' },
    { year: '2015', event: 'الوصول إلى 10 فروع وتوسع الإنتاج' },
    { year: '2020', event: 'افتتاح مصنع إنتاج حديث ومتطور' },
    { year: '2024', event: '15 فرع و أكثر من 500 منتج متنوع' }
  ] : [
    { year: '2000', event: 'Founded the first Al-Joodia bakery in Riyadh' },
    { year: '2005', event: 'Opened 5 new branches in different cities' },
    { year: '2010', event: 'Launched delivery service and custom orders' },
    { year: '2015', event: 'Reached 10 branches with expanded production' },
    { year: '2020', event: 'Opened a modern production factory' },
    { year: '2024', event: '15 branches and over 500 diverse products' }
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
    <div className="min-h-screen bg-background" dir={dir}>
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgwLDAsMCwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              {language === 'ar' ? 'من نحن' : 'About Us'}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {language === 'ar' 
                ? 'رحلة بدأت منذ عقدين من الشغف والإبداع في صناعة أجود أنواع الحلويات والمخبوزات'
                : 'A journey that started two decades ago with passion and creativity in making the finest sweets and pastries'}
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                {language === 'ar' ? 'قصتنا' : 'Our Story'}
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  {language === 'ar'
                    ? 'بدأت قصة مخبز الجودية في عام 2000 بحلم بسيط: تقديم أجود أنواع الحلويات والمخبوزات للعائلات السعودية. ومع مرور السنين، نما هذا الحلم ليصبح سلسلة من المخابز المتميزة في جميع أنحاء المملكة.'
                    : 'The story of Al-Joodia Bakery began in 2000 with a simple dream: to provide the finest sweets and pastries to Saudi families. Over the years, this dream grew into a chain of distinguished bakeries across the Kingdom.'}
                </p>
                <p>
                  {language === 'ar'
                    ? 'نؤمن بأن كل قطعة حلوى تحكي قصة، ونحرص على أن تكون قصتنا مليئة بالجودة والإتقان. نستخدم أجود المكونات ونتبع أفضل الممارسات في الإنتاج لضمان رضا عملائنا.'
                    : 'We believe every piece of sweet tells a story, and we ensure our story is filled with quality and perfection. We use the finest ingredients and follow the best production practices to ensure customer satisfaction.'}
                </p>
                <p>
                  {language === 'ar'
                    ? 'اليوم، نفخر بخدمة آلاف العائلات يومياً من خلال 15 فرعاً في مختلف المدن، ونواصل رحلتنا نحو التميز والابتكار.'
                    : 'Today, we are proud to serve thousands of families daily through 15 branches in various cities, and we continue our journey towards excellence and innovation.'}
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl flex items-center justify-center">
                <span className="text-8xl">🎂</span>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-xl">
                <div className="text-3xl font-bold">24+</div>
                <div className="text-sm opacity-90">{language === 'ar' ? 'عام من الخبرة' : 'Years of Experience'}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-12">
            {language === 'ar' ? 'قيمنا' : 'Our Values'}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="border-border/50 hover:shadow-lg hover:border-primary/30 transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-12">
            {language === 'ar' ? 'ما يميزنا' : 'What Sets Us Apart'}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-border/50 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="w-12 h-12 mb-4 rounded-xl bg-accent/10 flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-12">
            {language === 'ar' ? 'رحلتنا عبر السنين' : 'Our Journey Through the Years'}
          </h2>
          <div className="space-y-6">
            {timeline.map((item, index) => (
              <div key={index} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-20 text-start">
                  <span className="text-xl font-bold text-primary">{item.year}</span>
                </div>
                <div className="flex-grow relative pb-6">
                  {index < timeline.length - 1 && (
                    <div className={`absolute top-3 w-0.5 h-full bg-border ${language === 'ar' ? 'right-0' : 'left-0'}`}></div>
                  )}
                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 rounded-full bg-primary flex-shrink-0 relative z-10"></div>
                    <Card className="flex-grow border-border/50 shadow-sm">
                      <CardContent className="p-4">
                        <p className="text-foreground">{item.event}</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
