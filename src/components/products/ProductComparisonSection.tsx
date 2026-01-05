import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Check, X, Star, Crown } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';

const ProductComparisonSection = () => {
  const { language } = useLanguage();

  const packages = language === 'ar' ? [
    {
      name: 'عادي',
      price: '150',
      description: 'مثالي للمناسبات الصغيرة',
      features: [
        { name: 'كيك 1 كجم', included: true },
        { name: 'تغليف أساسي', included: true },
        { name: 'توصيل مجاني', included: false },
        { name: 'تصميم مخصص', included: false },
        { name: 'شموع وزينة', included: false },
      ],
      popular: false,
    },
    {
      name: 'مميز',
      price: '300',
      description: 'الأكثر طلباً للحفلات',
      features: [
        { name: 'كيك 2 كجم', included: true },
        { name: 'تغليف فاخر', included: true },
        { name: 'توصيل مجاني', included: true },
        { name: 'تصميم مخصص', included: true },
        { name: 'شموع وزينة', included: false },
      ],
      popular: true,
    },
    {
      name: 'فاخر',
      price: '500',
      description: 'للمناسبات الكبيرة',
      features: [
        { name: 'كيك 3 كجم', included: true },
        { name: 'تغليف ملكي', included: true },
        { name: 'توصيل VIP', included: true },
        { name: 'تصميم حصري', included: true },
        { name: 'شموع وزينة فاخرة', included: true },
      ],
      popular: false,
    },
  ] : [
    {
      name: 'Basic',
      price: '150',
      description: 'Perfect for small occasions',
      features: [
        { name: '1 kg Cake', included: true },
        { name: 'Basic Packaging', included: true },
        { name: 'Free Delivery', included: false },
        { name: 'Custom Design', included: false },
        { name: 'Candles & Decorations', included: false },
      ],
      popular: false,
    },
    {
      name: 'Premium',
      price: '300',
      description: 'Most popular for parties',
      features: [
        { name: '2 kg Cake', included: true },
        { name: 'Luxury Packaging', included: true },
        { name: 'Free Delivery', included: true },
        { name: 'Custom Design', included: true },
        { name: 'Candles & Decorations', included: false },
      ],
      popular: true,
    },
    {
      name: 'Royal',
      price: '500',
      description: 'For large occasions',
      features: [
        { name: '3 kg Cake', included: true },
        { name: 'Royal Packaging', included: true },
        { name: 'VIP Delivery', included: true },
        { name: 'Exclusive Design', included: true },
        { name: 'Premium Candles & Decor', included: true },
      ],
      popular: false,
    },
  ];

  return (
    <section className="py-16 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            <Crown className="w-3 h-3 ml-1" />
            {language === 'ar' ? 'باقات الحلويات' : 'Sweet Packages'}
          </Badge>
          <h2 className="text-3xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'اختر الباقة المناسبة' : 'Choose Your Package'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'باقات متنوعة تناسب جميع المناسبات والميزانيات'
              : 'Various packages to suit all occasions and budgets'}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <Card 
              key={index} 
              className={`relative overflow-hidden transition-all hover:shadow-xl ${
                pkg.popular ? 'ring-2 ring-primary scale-105' : 'border-border/50'
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-0 left-0 right-0 bg-primary text-primary-foreground text-center py-1 text-sm font-medium">
                  <Star className="w-4 h-4 inline ml-1" />
                  {language === 'ar' ? 'الأكثر طلباً' : 'Most Popular'}
                </div>
              )}
              <CardContent className={`p-6 ${pkg.popular ? 'pt-10' : ''}`}>
                <h3 className="text-2xl font-bold text-foreground mb-2">{pkg.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{pkg.description}</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-primary">{pkg.price}</span>
                  <span className="text-muted-foreground"> {language === 'ar' ? 'ريال' : 'SAR'}</span>
                </div>
                <ul className="space-y-3 mb-6">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      {feature.included ? (
                        <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                          <Check className="w-3 h-3 text-green-600" />
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center">
                          <X className="w-3 h-3 text-muted-foreground" />
                        </div>
                      )}
                      <span className={feature.included ? 'text-foreground' : 'text-muted-foreground'}>
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link to="/custom-order">
                  <Button 
                    className="w-full" 
                    variant={pkg.popular ? 'default' : 'outline'}
                  >
                    {language === 'ar' ? 'اطلب الآن' : 'Order Now'}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductComparisonSection;
