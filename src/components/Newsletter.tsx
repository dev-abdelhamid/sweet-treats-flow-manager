import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Gift, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';

const Newsletter = () => {
  const { language, dir } = useLanguage();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsSubscribed(true);
    toast({
      title: language === 'ar' ? 'تم الاشتراك بنجاح!' : 'Subscribed successfully!',
      description: language === 'ar' ? 'شكراً لاشتراكك في نشرتنا البريدية' : 'Thank you for subscribing to our newsletter',
    });
  };

  return (
    <section className="py-16 lg:py-20 bg-gradient-to-br from-primary/10 to-accent/10" dir={dir}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
          <Gift className="w-4 h-4" />
          {language === 'ar' ? 'عروض حصرية' : 'Exclusive Offers'}
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          {language === 'ar' ? 'اشترك في نشرتنا البريدية' : 'Subscribe to Our Newsletter'}
        </h2>
        
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          {language === 'ar' 
            ? 'احصل على أحدث العروض والخصومات الحصرية مباشرة في بريدك الإلكتروني'
            : 'Get the latest offers and exclusive discounts directly in your email'}
        </p>

        {!isSubscribed ? (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="relative flex-1">
              <Mail className="absolute start-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={language === 'ar' ? 'أدخل بريدك الإلكتروني' : 'Enter your email'}
                className="ps-12 h-12"
                required
              />
            </div>
            <Button type="submit" size="lg" className="h-12">
              {language === 'ar' ? 'اشترك الآن' : 'Subscribe Now'}
            </Button>
          </form>
        ) : (
          <div className="flex items-center justify-center gap-3 text-green-600 bg-green-100 py-4 px-6 rounded-xl max-w-md mx-auto">
            <CheckCircle className="w-6 h-6" />
            <span className="font-medium">
              {language === 'ar' ? 'شكراً! تم اشتراكك بنجاح' : 'Thank you! You are now subscribed'}
            </span>
          </div>
        )}

        <p className="text-sm text-muted-foreground mt-4">
          {language === 'ar' 
            ? 'نحترم خصوصيتك ولن نشارك بريدك مع أي جهة'
            : 'We respect your privacy and will never share your email'}
        </p>
      </div>
    </section>
  );
};

export default Newsletter;
