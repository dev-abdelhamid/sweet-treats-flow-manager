import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MessageCircle, Phone, Mail, Clock, Headphones } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const LiveChatSection = () => {
  const { language } = useLanguage();

  const channels = language === 'ar' ? [
    { icon: MessageCircle, title: 'واتساب', description: 'رد فوري على رسائلك', link: 'https://wa.me/966112345678', color: 'bg-green-500', buttonText: 'تواصل الآن' },
    { icon: Phone, title: 'اتصال مباشر', description: 'تحدث مع فريق الدعم', link: 'tel:+966112345678', color: 'bg-blue-500', buttonText: 'اتصل الآن' },
    { icon: Mail, title: 'البريد الإلكتروني', description: 'رد خلال 24 ساعة', link: 'mailto:support@aljodia.com', color: 'bg-purple-500', buttonText: 'أرسل رسالة' },
  ] : [
    { icon: MessageCircle, title: 'WhatsApp', description: 'Instant reply to your messages', link: 'https://wa.me/966112345678', color: 'bg-green-500', buttonText: 'Chat Now' },
    { icon: Phone, title: 'Direct Call', description: 'Talk to our support team', link: 'tel:+966112345678', color: 'bg-blue-500', buttonText: 'Call Now' },
    { icon: Mail, title: 'Email', description: 'Reply within 24 hours', link: 'mailto:support@aljodia.com', color: 'bg-purple-500', buttonText: 'Send Message' },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              <Headphones className="w-3 h-3 ml-1" />
              {language === 'ar' ? 'خدمة العملاء' : 'Customer Service'}
            </Badge>
            <h2 className="text-3xl font-bold text-foreground mb-4">
              {language === 'ar' ? 'نحن هنا لمساعدتك' : 'We Are Here to Help'}
            </h2>
            <p className="text-muted-foreground mb-6">
              {language === 'ar' 
                ? 'فريق خدمة العملاء لدينا متاح على مدار الساعة للإجابة على استفساراتك ومساعدتك في طلباتك'
                : 'Our customer service team is available 24/7 to answer your queries and help with your orders'}
            </p>
            <div className="flex items-center gap-4 p-4 bg-background rounded-xl border border-border/50">
              <Clock className="w-10 h-10 text-primary" />
              <div>
                <p className="font-semibold text-foreground">
                  {language === 'ar' ? 'متاحون 24/7' : 'Available 24/7'}
                </p>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'طوال أيام الأسبوع' : 'All week long'}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {channels.map((channel, index) => (
              <Card key={index} className="hover:shadow-lg transition-all overflow-hidden">
                <CardContent className="p-0">
                  <div className="flex items-center">
                    <div className={`w-20 h-full ${channel.color} flex items-center justify-center p-6`}>
                      <channel.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1 p-4 flex items-center justify-between">
                      <div>
                        <h3 className="font-bold text-foreground">{channel.title}</h3>
                        <p className="text-sm text-muted-foreground">{channel.description}</p>
                      </div>
                      <Button asChild variant="outline">
                        <a href={channel.link} target="_blank" rel="noopener noreferrer">
                          {channel.buttonText}
                        </a>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveChatSection;
