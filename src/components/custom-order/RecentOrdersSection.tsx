import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Badge } from '@/components/ui/badge';
import { Sparkles } from 'lucide-react';

const RecentOrdersSection = () => {
  const { language } = useLanguage();

  const recentOrders = [
    { image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200&h=200&fit=crop', type: language === 'ar' ? 'زفاف' : 'Wedding' },
    { image: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=200&h=200&fit=crop', type: language === 'ar' ? 'عيد ميلاد' : 'Birthday' },
    { image: 'https://images.unsplash.com/photo-1562777717-dc6984f65a63?w=200&h=200&fit=crop', type: language === 'ar' ? 'تخرج' : 'Graduation' },
    { image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=200&h=200&fit=crop', type: language === 'ar' ? 'مولود' : 'Baby Shower' },
    { image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=200&h=200&fit=crop', type: language === 'ar' ? 'ذكرى' : 'Anniversary' },
    { image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=200&h=200&fit=crop', type: language === 'ar' ? 'خاص' : 'Custom' },
  ];

  return (
    <section className="py-12 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <Badge className="mb-3 bg-primary/20 text-primary border-primary/30">
            <Sparkles className="w-3 h-3 me-1" />
            {language === 'ar' ? 'أعمالنا الأخيرة' : 'Our Recent Work'}
          </Badge>
          <h2 className="text-2xl font-bold text-foreground">
            {language === 'ar' ? 'من إبداعاتنا الأخيرة' : 'From Our Recent Creations'}
          </h2>
        </div>
        
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {recentOrders.map((order, index) => (
            <div 
              key={index}
              className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer"
            >
              <img 
                src={order.image} 
                alt={order.type}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <Badge className="opacity-0 group-hover:opacity-100 transition-opacity bg-white text-foreground">
                  {order.type}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentOrdersSection;
