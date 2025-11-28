import React from 'react';
import Navbar from '@/components/Navbar';
import { Award, Heart, Users, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  const values = [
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
  ];

  const timeline = [
    { year: '2000', event: 'تأسيس مخبز الجودية الأول في الرياض' },
    { year: '2005', event: 'افتتاح 5 فروع جديدة في مدن مختلفة' },
    { year: '2010', event: 'إطلاق خدمة التوصيل والطلبات المخصصة' },
    { year: '2015', event: 'الوصول إلى 10 فروع وتوسع الإنتاج' },
    { year: '2020', event: 'افتتاح مصنع إنتاج حديث ومتطور' },
    { year: '2024', event: '15 فرع و أكثر من 500 منتج متنوع' }
  ];

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              من نحن
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              رحلة بدأت منذ عقدين من الشغف والإبداع في صناعة أجود أنواع الحلويات والمخبوزات
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                قصتنا
              </h2>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  بدأت قصة مخبز الجودية في عام 2000 بحلم بسيط: تقديم أجود أنواع الحلويات والمخبوزات للعائلات السعودية. ومع مرور السنين، نما هذا الحلم ليصبح سلسلة من المخابز المتميزة في جميع أنحاء المملكة.
                </p>
                <p>
                  نؤمن بأن كل قطعة حلوى تحكي قصة، ونحرص على أن تكون قصتنا مليئة بالجودة والإتقان. نستخدم أجود المكونات ونتبع أفضل الممارسات في الإنتاج لضمان رضا عملائنا.
                </p>
                <p>
                  اليوم، نفخر بخدمة آلاف العائلات يومياً من خلال 15 فرعاً في مختلف المدن، ونواصل رحلتنا نحو التميز والابتكار.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-secondary/50 rounded-2xl flex items-center justify-center text-8xl">
                🎂
              </div>
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-lg">
                <div className="text-3xl font-bold">24+</div>
                <div className="text-sm">عام من الخبرة</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            قيمنا
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="border-border hover:shadow-lg transition-all">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-foreground mb-16">
            رحلتنا عبر السنين
          </h2>
          <div className="space-y-8">
            {timeline.map((item, index) => (
              <div key={index} className="flex gap-8 items-start">
                <div className="flex-shrink-0 w-24 text-left">
                  <span className="text-2xl font-bold text-primary">{item.year}</span>
                </div>
                <div className="flex-grow">
                  <div className="relative pb-8">
                    {index < timeline.length - 1 && (
                      <div className="absolute right-0 top-2 w-0.5 h-full bg-border"></div>
                    )}
                    <div className="relative flex items-center gap-4">
                      <div className="w-4 h-4 rounded-full bg-primary flex-shrink-0"></div>
                      <Card className="flex-grow border-border">
                        <CardContent className="p-4">
                          <p className="text-foreground">{item.event}</p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">15+</div>
              <div className="text-muted-foreground">فرع</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">منتج</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">50K+</div>
              <div className="text-muted-foreground">عميل سعيد</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">24+</div>
              <div className="text-muted-foreground">عام خبرة</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-4 text-foreground">مخبز الجودية</h3>
              <p className="text-muted-foreground">
                نقدم أفضل أنواع الحلويات والكيك بجودة عالية وطعم استثنائي
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-4 text-foreground">روابط سريعة</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="/products" className="hover:text-primary transition-colors">منتجاتنا</a></li>
                <li><a href="/branches" className="hover:text-primary transition-colors">فروعنا</a></li>
                <li><a href="/about" className="hover:text-primary transition-colors">من نحن</a></li>
                <li><a href="/contact" className="hover:text-primary transition-colors">اتصل بنا</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4 text-foreground">خدماتنا</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>كيك الأعراس</li>
                <li>حلويات المناسبات</li>
                <li>خدمة التوصيل</li>
                <li>طلبات مخصصة</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4 text-foreground">تواصل معنا</h4>
              <div className="space-y-2 text-muted-foreground">
                <div>📞 +966 11 234 5678</div>
                <div>✉️ info@aljodia.com</div>
                <div>📍 الرياض، المملكة العربية السعودية</div>
              </div>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 مخبز الجودية. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;
