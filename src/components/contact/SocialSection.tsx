import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Instagram, Twitter, Facebook, Youtube, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const SocialSection = () => {
  const { language, dir } = useLanguage();

  const socialLinks = [
    {
      name: 'Instagram',
      icon: Instagram,
      url: '#',
      color: 'hover:bg-pink-500 hover:border-pink-500',
      followers: '50K+',
    },
    {
      name: 'Twitter',
      icon: Twitter,
      url: '#',
      color: 'hover:bg-blue-400 hover:border-blue-400',
      followers: '25K+',
    },
    {
      name: 'Facebook',
      icon: Facebook,
      url: '#',
      color: 'hover:bg-blue-600 hover:border-blue-600',
      followers: '30K+',
    },
    {
      name: 'YouTube',
      icon: Youtube,
      url: '#',
      color: 'hover:bg-red-500 hover:border-red-500',
      followers: '15K+',
    },
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      url: '#',
      color: 'hover:bg-green-500 hover:border-green-500',
      followers: language === 'ar' ? 'تواصل مباشر' : 'Direct Chat',
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-background to-secondary/20" dir={dir}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'تابعنا على وسائل التواصل' : 'Follow Us on Social Media'}
          </h2>
          <p className="text-muted-foreground">
            {language === 'ar' 
              ? 'ابق على اطلاع بآخر العروض والمنتجات الجديدة'
              : 'Stay updated with the latest offers and new products'}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {socialLinks.map((social, index) => (
            <a key={index} href={social.url} target="_blank" rel="noopener noreferrer">
              <Card className={`group border-2 transition-all duration-300 ${social.color} hover:text-white cursor-pointer`}>
                <CardContent className="p-6 text-center">
                  <social.icon className="w-10 h-10 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                  <p className="font-bold mb-1">{social.name}</p>
                  <p className="text-sm text-muted-foreground group-hover:text-white/80">{social.followers}</p>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialSection;
