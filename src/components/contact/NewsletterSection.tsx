import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Gift, Bell, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';

const NewsletterSection = () => {
  const { language, dir } = useLanguage();
  const { toast } = useToast();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: language === 'ar' ? 'تم الاشتراك بنجاح!' : 'Successfully subscribed!',
      description: language === 'ar' 
        ? 'شكراً لاشتراكك في نشرتنا البريدية'
        : 'Thank you for subscribing to our newsletter',
    });
    setEmail('');
  };

  const benefits = [
    {
      icon: Gift,
      text: language === 'ar' ? 'عروض حصرية' : 'Exclusive Offers',
    },
    {
      icon: Bell,
      text: language === 'ar' ? 'إشعارات المنتجات الجديدة' : 'New Product Notifications',
    },
    {
      icon: Sparkles,
      text: language === 'ar' ? 'خصومات خاصة للمشتركين' : 'Special Subscriber Discounts',
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground" dir={dir}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm font-medium mb-6">
          <Mail className="h-4 w-4" />
          <span>{language === 'ar' ? 'النشرة البريدية' : 'Newsletter'}</span>
        </div>

        <h2 className="text-3xl font-bold mb-4">
          {language === 'ar' ? 'اشترك في نشرتنا البريدية' : 'Subscribe to Our Newsletter'}
        </h2>
        <p className="text-lg opacity-90 mb-8">
          {language === 'ar' 
            ? 'احصل على آخر العروض والأخبار مباشرة في بريدك الإلكتروني'
            : 'Get the latest offers and news directly to your email'}
        </p>

        <div className="flex flex-wrap justify-center gap-6 mb-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
              <benefit.icon className="w-4 h-4" />
              <span className="text-sm">{benefit.text}</span>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={language === 'ar' ? 'أدخل بريدك الإلكتروني' : 'Enter your email'}
            required
            className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-white"
          />
          <Button type="submit" variant="secondary" size="lg" className="gap-2">
            <Mail className="w-4 h-4" />
            {language === 'ar' ? 'اشترك الآن' : 'Subscribe Now'}
          </Button>
        </form>
      </div>
    </section>
  );
};

export default NewsletterSection;
