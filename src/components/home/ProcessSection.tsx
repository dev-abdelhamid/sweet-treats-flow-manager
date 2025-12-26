import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { ClipboardList, ChefHat, Truck, PartyPopper } from 'lucide-react';

const ProcessSection = () => {
  const { language } = useLanguage();

  const steps = language === 'ar' ? [
    {
      icon: ClipboardList,
      title: 'اختر طلبك',
      description: 'تصفح منتجاتنا واختر ما يناسب ذوقك',
      step: '1'
    },
    {
      icon: ChefHat,
      title: 'التحضير بعناية',
      description: 'شيفاتنا يحضرون طلبك بأعلى جودة',
      step: '2'
    },
    {
      icon: Truck,
      title: 'التوصيل السريع',
      description: 'نوصل طلبك طازجاً لباب منزلك',
      step: '3'
    },
    {
      icon: PartyPopper,
      title: 'استمتع بالمذاق',
      description: 'شاركنا لحظات السعادة مع أحبائك',
      step: '4'
    }
  ] : [
    {
      icon: ClipboardList,
      title: 'Choose Your Order',
      description: 'Browse our products and choose what suits your taste',
      step: '1'
    },
    {
      icon: ChefHat,
      title: 'Careful Preparation',
      description: 'Our chefs prepare your order with the highest quality',
      step: '2'
    },
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'We deliver your order fresh to your doorstep',
      step: '3'
    },
    {
      icon: PartyPopper,
      title: 'Enjoy the Taste',
      description: 'Share moments of happiness with your loved ones',
      step: '4'
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'كيف نعمل؟' : 'How We Work?'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'رحلة طلبك من الاختيار حتى التذوق في أربع خطوات بسيطة'
              : 'Your order journey from selection to tasting in four simple steps'}
          </p>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20 transform -translate-y-1/2" />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative group">
                <div className="flex flex-col items-center text-center">
                  <div className="relative z-10 w-20 h-20 md:w-24 md:h-24 rounded-full bg-background border-4 border-primary/20 flex items-center justify-center mb-4 group-hover:border-primary transition-colors shadow-lg">
                    <step.icon className="w-8 h-8 md:w-10 md:h-10 text-primary" />
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                      {step.step}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;