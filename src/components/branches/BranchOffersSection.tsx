import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Gift, Percent, Clock } from 'lucide-react';

const BranchOffersSection = () => {
  const { language } = useLanguage();

  const offers = language === 'ar' ? [
    {
      branch: 'فرع الرياض - النخيل',
      offer: 'خصم 15% على جميع الكيك',
      validUntil: 'اليوم فقط',
      type: 'discount'
    },
    {
      branch: 'فرع جدة - الحمراء',
      offer: 'توصيل مجاني للطلبات فوق 100 ريال',
      validUntil: 'هذا الأسبوع',
      type: 'delivery'
    },
    {
      branch: 'فرع الدمام',
      offer: 'اشترِ 3 واحصل على 1 مجاناً',
      validUntil: 'حتى نفاذ الكمية',
      type: 'bogo'
    },
  ] : [
    {
      branch: 'Riyadh - Al Nakheel',
      offer: '15% off on all cakes',
      validUntil: 'Today only',
      type: 'discount'
    },
    {
      branch: 'Jeddah - Al Hamra',
      offer: 'Free delivery on orders over 100 SAR',
      validUntil: 'This week',
      type: 'delivery'
    },
    {
      branch: 'Dammam Branch',
      offer: 'Buy 3 Get 1 Free',
      validUntil: 'While stocks last',
      type: 'bogo'
    },
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'discount': return { icon: Percent, color: 'bg-rose-500' };
      case 'delivery': return { icon: Gift, color: 'bg-emerald-500' };
      case 'bogo': return { icon: Sparkles, color: 'bg-amber-500' };
      default: return { icon: Gift, color: 'bg-primary' };
    }
  };

  return (
    <section className="py-10 bg-gradient-to-r from-primary/5 via-background to-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-3">
            <Sparkles className="w-4 h-4" />
            {language === 'ar' ? 'عروض الفروع' : 'Branch Offers'}
          </div>
          <h2 className="text-xl font-bold text-foreground">
            {language === 'ar' ? 'عروض حصرية في فروعنا' : 'Exclusive Offers at Our Branches'}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {offers.map((offer, index) => {
            const typeInfo = getTypeIcon(offer.type);
            return (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-all border-border/50 group">
                <div className={`h-2 ${typeInfo.color}`} />
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <div className={`w-12 h-12 rounded-xl ${typeInfo.color} flex items-center justify-center flex-shrink-0`}>
                      <typeInfo.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <Badge variant="secondary" className="mb-2 text-xs">
                        {offer.branch}
                      </Badge>
                      <h3 className="font-bold text-foreground mb-2">{offer.offer}</h3>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {offer.validUntil}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BranchOffersSection;