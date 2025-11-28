import React from 'react';
import { Clock, Award, Truck, Shield, Heart, Users } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const Features = () => {
  const features = [
    {
      icon: Award,
      title: 'جودة عالية',
      description: 'نستخدم أجود المكونات لضمان أفضل مذاق'
    },
    {
      icon: Clock,
      title: 'طازج يومياً',
      description: 'منتجات طازجة تُحضر يومياً في مخابزنا'
    },
    {
      icon: Truck,
      title: 'توصيل سريع',
      description: 'خدمة توصيل سريعة لجميع أنحاء المدينة'
    },
    {
      icon: Shield,
      title: 'معايير صحية',
      description: 'نلتزم بأعلى معايير السلامة والنظافة'
    },
    {
      icon: Heart,
      title: 'صُنع بحب',
      description: 'كل منتج يحمل لمسة من الحب والعناية'
    },
    {
      icon: Users,
      title: 'خدمة مميزة',
      description: 'فريق متخصص لخدمتك وتلبية احتياجاتك'
    }
  ];

  return (
    <section className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            لماذا تختار الجودية؟
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            نجمع بين الأصالة والابتكار لنقدم لك تجربة استثنائية في كل مناسبة
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card"
            >
              <CardContent className="p-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Testimonials Section */}
        <div className="mt-20">
          <h3 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-12">
            ماذا يقول عملاؤنا
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'أحمد محمد',
                review: 'أفضل كيك تذوقته في حياتي! الجودة والطعم لا مثيل لهما',
                rating: 5
              },
              {
                name: 'فاطمة علي',
                review: 'خدمة ممتازة ومنتجات رائعة. أطلب منهم دائماً لمناسباتي',
                rating: 5
              },
              {
                name: 'خالد عبدالله',
                review: 'معجناتهم طازجة ولذيذة. أنصح الجميع بتجربتها',
                rating: 5
              }
            ].map((testimonial, index) => (
              <Card key={index} className="border-border bg-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-amber-400">★</span>
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">
                    "{testimonial.review}"
                  </p>
                  <p className="font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
