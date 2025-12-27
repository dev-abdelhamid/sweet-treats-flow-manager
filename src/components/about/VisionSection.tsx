import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Eye, Target, Gem } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const VisionSection = () => {
  const { language, dir } = useLanguage();

  const items = [
    {
      icon: Eye,
      title: language === 'ar' ? 'رؤيتنا' : 'Our Vision',
      description: language === 'ar' 
        ? 'أن نكون الخيار الأول للحلويات الفاخرة في المملكة العربية السعودية والخليج، من خلال تقديم تجربة استثنائية تجمع بين الأصالة والابتكار.'
        : 'To be the first choice for luxury sweets in Saudi Arabia and the Gulf, by providing an exceptional experience that combines authenticity and innovation.',
      gradient: 'from-blue-500/10 to-cyan-500/10',
      iconColor: 'text-blue-500',
    },
    {
      icon: Target,
      title: language === 'ar' ? 'رسالتنا' : 'Our Mission',
      description: language === 'ar' 
        ? 'نسعى لإسعاد عملائنا في كل مناسبة من خلال تقديم حلويات عالية الجودة بخدمة متميزة، مع الحفاظ على تراثنا العربي الأصيل.'
        : 'We strive to delight our customers on every occasion by providing high-quality sweets with distinguished service, while preserving our authentic Arab heritage.',
      gradient: 'from-purple-500/10 to-pink-500/10',
      iconColor: 'text-purple-500',
    },
    {
      icon: Gem,
      title: language === 'ar' ? 'قيمنا الأساسية' : 'Core Values',
      description: language === 'ar' 
        ? 'الجودة، الإبداع، الاحترام، النزاهة، والتميز في الخدمة. هذه القيم توجه كل قراراتنا وتصرفاتنا اليومية.'
        : 'Quality, Creativity, Respect, Integrity, and Service Excellence. These values guide all our decisions and daily actions.',
      gradient: 'from-amber-500/10 to-orange-500/10',
      iconColor: 'text-amber-500',
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-secondary/20 to-background" dir={dir}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <Card 
              key={index} 
              className={`relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all bg-gradient-to-br ${item.gradient}`}
            >
              <CardContent className="p-8">
                <div className={`w-14 h-14 rounded-2xl bg-background/80 flex items-center justify-center mb-6 ${item.iconColor}`}>
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
