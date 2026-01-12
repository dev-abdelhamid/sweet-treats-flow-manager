import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { MapPin, Package, Truck, CheckCircle, Search, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';

const LiveOrderTrackingSection = () => {
  const { language, dir } = useLanguage();
  const ArrowIcon = language === 'ar' ? ArrowRight : ArrowLeft;

  const trackingSteps = [
    { icon: CheckCircle, label: language === 'ar' ? 'تم الاستلام' : 'Received', completed: true },
    { icon: Package, label: language === 'ar' ? 'قيد التحضير' : 'Preparing', completed: true },
    { icon: Truck, label: language === 'ar' ? 'في الطريق' : 'On the way', completed: false },
    { icon: MapPin, label: language === 'ar' ? 'تم التسليم' : 'Delivered', completed: false },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-secondary/20 to-background" dir={dir}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <Card className="border-border/50 overflow-hidden">
              <div className="bg-primary/5 p-6 border-b border-border/50">
                <h3 className="font-bold text-foreground mb-2">
                  {language === 'ar' ? 'تتبع طلبك #ORD-12345' : 'Track Order #ORD-12345'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'الوصول المتوقع: اليوم 4:30 مساءً' : 'Expected: Today 4:30 PM'}
                </p>
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-center relative mb-8">
                  {trackingSteps.map((step, index) => (
                    <div key={index} className="flex flex-col items-center relative z-10">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        step.completed ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                      }`}>
                        <step.icon className="w-6 h-6" />
                      </div>
                      <span className={`text-xs mt-2 text-center ${
                        step.completed ? 'text-primary font-medium' : 'text-muted-foreground'
                      }`}>
                        {step.label}
                      </span>
                    </div>
                  ))}
                  <div className="absolute top-6 start-12 end-12 h-0.5 bg-muted -z-0">
                    <div className="h-full w-1/2 bg-primary" />
                  </div>
                </div>

                <div className="bg-secondary/30 rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Truck className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm">
                        {language === 'ar' ? 'طلبك قيد التحضير' : 'Your order is being prepared'}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {language === 'ar' ? 'سيبدأ التوصيل قريباً' : 'Delivery will start soon'}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="order-1 lg:order-2">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              <Truck className="w-3 h-3 me-1" />
              {language === 'ar' ? 'تتبع مباشر' : 'Live Tracking'}
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {language === 'ar' ? 'تابع طلبك لحظة بلحظة' : 'Track Your Order in Real-Time'}
            </h2>
            <p className="text-muted-foreground mb-8">
              {language === 'ar' 
                ? 'اعرف أين طلبك الآن ومتى سيصل بالضبط مع نظام التتبع المباشر' 
                : 'Know where your order is now and when it will arrive with our live tracking system'}
            </p>

            <div className="flex gap-3 mb-6">
              <div className="relative flex-1">
                <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder={language === 'ar' ? 'أدخل رقم الطلب...' : 'Enter order number...'} 
                  className="ps-10"
                />
              </div>
              <Button>{language === 'ar' ? 'تتبع' : 'Track'}</Button>
            </div>

            <Link to="/order-tracking">
              <Button variant="outline" className="gap-2">
                {language === 'ar' ? 'تتبع الطلب' : 'Go to Order Tracking'}
                <ArrowIcon className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveOrderTrackingSection;
