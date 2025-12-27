import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, RefreshCw, Award, HeadphonesIcon, LucideIcon } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface Guarantee {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface GuaranteeSectionProps {
  guarantees?: Guarantee[];
  title?: string;
}

const GuaranteeSection = ({ guarantees, title }: GuaranteeSectionProps) => {
  const { language, dir } = useLanguage();

  const defaultGuarantees: Guarantee[] = [
    {
      icon: Shield,
      title: language === 'ar' ? 'ضمان الجودة' : 'Quality Guarantee',
      description: language === 'ar' ? 'نضمن جودة منتجاتنا 100%' : 'We guarantee 100% product quality',
    },
    {
      icon: RefreshCw,
      title: language === 'ar' ? 'استبدال مجاني' : 'Free Replacement',
      description: language === 'ar' ? 'استبدال مجاني في حال عدم الرضا' : 'Free replacement if not satisfied',
    },
    {
      icon: Award,
      title: language === 'ar' ? 'مكونات فاخرة' : 'Premium Ingredients',
      description: language === 'ar' ? 'نستخدم أجود المكونات فقط' : 'We only use the finest ingredients',
    },
    {
      icon: HeadphonesIcon,
      title: language === 'ar' ? 'دعم متواصل' : 'Continuous Support',
      description: language === 'ar' ? 'فريق دعم متاح للمساعدة' : 'Support team available to help',
    },
  ];

  const items = guarantees || defaultGuarantees;

  return (
    <section className="py-16 bg-gradient-to-r from-primary/5 via-background to-accent/5" dir={dir}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">
            {title || (language === 'ar' ? 'ضماناتنا لك' : 'Our Guarantees')}
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {items.map((item, index) => (
            <Card
              key={index}
              className="text-center p-6 border-2 border-dashed border-primary/20 bg-background hover:border-primary/40 hover:shadow-lg transition-all"
            >
              <CardContent className="p-0">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold mb-2 text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GuaranteeSection;
