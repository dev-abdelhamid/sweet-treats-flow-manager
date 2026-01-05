import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { MapPin, Phone, Mail, Clock, Send, Building2, MessageSquare } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import SocialSection from '@/components/contact/SocialSection';
import NewsletterSection from '@/components/contact/NewsletterSection';
import QuickLinksSection from '@/components/contact/QuickLinksSection';
import LocationsMapSection from '@/components/contact/LocationsMapSection';
import LiveChatSection from '@/components/contact/LiveChatSection';
const Contact = () => {
  const { toast } = useToast();
  const { t, language, dir } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: language === 'ar' ? "تم إرسال رسالتك بنجاح" : "Message sent successfully",
      description: language === 'ar' ? "سنتواصل معك في أقرب وقت ممكن" : "We will contact you as soon as possible",
    });
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: t('phone'),
      details: ['+966 11 234 5678', '+966 50 123 4567'],
      link: 'tel:+966112345678'
    },
    {
      icon: Mail,
      title: t('email'),
      details: ['info@aljodia.com', 'support@aljodia.com'],
      link: 'mailto:info@aljodia.com'
    },
    {
      icon: MapPin,
      title: t('address'),
      details: language === 'ar' 
        ? ['شارع الملك فهد، حي العليا', 'الرياض، المملكة العربية السعودية']
        : ['King Fahd Road, Al Olaya District', 'Riyadh, Saudi Arabia'],
      link: '#'
    },
    {
      icon: Clock,
      title: t('workingHours'),
      details: language === 'ar' 
        ? ['السبت - الخميس: 8 صباحاً - 11 مساءً', 'الجمعة: 2 مساءً - 11 مساءً']
        : ['Sat - Thu: 8 AM - 11 PM', 'Friday: 2 PM - 11 PM'],
      link: '#'
    }
  ];

  const faqItems = language === 'ar' ? [
    {
      q: 'هل تقدمون خدمة التوصيل؟',
      a: 'نعم، نوفر خدمة التوصيل لجميع أنحاء المدينة خلال ساعات عملنا.'
    },
    {
      q: 'هل يمكن طلب كيك مخصص للمناسبات؟',
      a: 'بالتأكيد! نقدم خدمة تصميم الكيك المخصص حسب طلبك. يرجى التواصل معنا قبل 48 ساعة على الأقل.'
    },
    {
      q: 'ما هي طرق الدفع المتاحة؟',
      a: 'نقبل الدفع النقدي، البطاقات الائتمانية، وطرق الدفع الإلكتروني المختلفة.'
    },
    {
      q: 'هل منتجاتكم حلال؟',
      a: 'نعم، جميع منتجاتنا حلال 100% ونستخدم مكونات معتمدة من الجهات المختصة.'
    }
  ] : [
    {
      q: 'Do you offer delivery service?',
      a: 'Yes, we provide delivery service throughout the city during our working hours.'
    },
    {
      q: 'Can I order a custom cake for special occasions?',
      a: 'Absolutely! We offer custom cake design services. Please contact us at least 48 hours in advance.'
    },
    {
      q: 'What payment methods do you accept?',
      a: 'We accept cash, credit cards, and various electronic payment methods.'
    },
    {
      q: 'Are your products halal?',
      a: 'Yes, all our products are 100% halal and we use certified ingredients.'
    }
  ];

  const mainBranchInfo = {
    name: language === 'ar' ? 'الفرع الرئيسي - المقر الإداري' : 'Main Branch - Head Office',
    address: language === 'ar' 
      ? 'شارع الملك فهد، حي العليا، الرياض 12211'
      : 'King Fahd Road, Al Olaya District, Riyadh 12211',
    phone: '+966 11 234 5678',
    email: 'info@aljodia.com',
    mapUrl: 'https://www.google.com/maps?q=24.7136,46.6753'
  };

  return (
    <>
      <Helmet>
        <title>{language === 'ar' ? 'اتصل بنا | الجودية للحلويات' : 'Contact Us | Al-Joudia Sweets'}</title>
        <meta name="description" content={language === 'ar' ? 
          'تواصل معنا في الجودية للحلويات. خدمة عملاء 24/7، واتساب، اتصال مباشر، أو زيارة أقرب فرع.' :
          'Contact Al-Joudia Sweets. 24/7 customer service, WhatsApp, direct call, or visit the nearest branch.'
        } />
      </Helmet>
      <div className="min-h-screen bg-background" dir={dir}>
        <Navbar />
        
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgwLDAsMCwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <MessageSquare className="h-4 w-4" />
                <span>{language === 'ar' ? 'نحن هنا لمساعدتك' : 'We are here to help'}</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                {t('contactUs')}
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t('contactDesc')}
              </p>
            </div>
          </div>
        </section>

      {/* Main Branch Highlight */}
      <section className="py-12 -mt-8 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5 shadow-xl">
            <CardContent className="p-6 md:p-8">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <Building2 className="h-10 w-10 text-primary" />
                  </div>
                </div>
                <div className="flex-1 text-center md:text-start">
                  <h2 className="text-2xl font-bold text-foreground mb-2">{mainBranchInfo.name}</h2>
                  <p className="text-muted-foreground mb-4">{mainBranchInfo.address}</p>
                  <div className="flex flex-wrap justify-center md:justify-start gap-4">
                    <a href={`tel:${mainBranchInfo.phone}`} className="flex items-center gap-2 text-primary hover:underline">
                      <Phone className="h-4 w-4" />
                      <span>{mainBranchInfo.phone}</span>
                    </a>
                    <a href={`mailto:${mainBranchInfo.email}`} className="flex items-center gap-2 text-primary hover:underline">
                      <Mail className="h-4 w-4" />
                      <span>{mainBranchInfo.email}</span>
                    </a>
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <Button asChild size="lg" className="gap-2">
                    <a href={mainBranchInfo.mapUrl} target="_blank" rel="noopener noreferrer">
                      <MapPin className="h-5 w-5" />
                      {t('openInMaps')}
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <Card key={index} className="border-border/50 hover:shadow-lg hover:border-primary/30 transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <info.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {info.title}
                  </h3>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-muted-foreground text-sm leading-relaxed">
                      {detail}
                    </p>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Contact Form & Map */}
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {t('sendMessage')}
              </h2>
              <p className="text-muted-foreground mb-8">
                {t('sendMessageDesc')}
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t('yourName')}
                    </label>
                    <Input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder={t('enterName')}
                      required
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t('phone')}
                    </label>
                    <Input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="+966 XX XXX XXXX"
                      required
                      className="w-full"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {t('email')}
                  </label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="example@email.com"
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {t('subject')}
                  </label>
                  <Input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    placeholder={t('messageSubject')}
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {t('message')}
                  </label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder={t('writeMessage')}
                    rows={5}
                    required
                    className="w-full resize-none"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full gap-2">
                  <Send className="h-5 w-5" />
                  {t('send')}
                </Button>
              </form>
            </div>

            {/* Map Section */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {t('ourLocation')}
              </h2>
              <p className="text-muted-foreground mb-8">
                {language === 'ar' ? 'زورونا في مقرنا الرئيسي' : 'Visit us at our headquarters'}
              </p>
              <Card className="border-border/50 overflow-hidden h-[480px] shadow-lg">
                <CardContent className="p-0 h-full">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3624.5!2d46.6753!3d24.7136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQyJzQ5LjAiTiA0NsKwNDAnMzEuMSJF!5e0!3m2!1sen!2ssa!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Al-Joodia Location"
                  ></iframe>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-secondary/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center text-foreground mb-10">
            {t('faq')}
          </h2>
          <div className="grid gap-4">
            {faqItems.map((faq, index) => (
              <Card key={index} className="border-border/50 hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {faq.q}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.a}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

        {/* Live Chat Section */}
        <LiveChatSection />

        {/* Locations Map */}
        <LocationsMapSection />

        {/* Social Section */}
        <SocialSection />

        {/* Newsletter Section */}
        <NewsletterSection />

        {/* Quick Links Section */}
        <QuickLinksSection />

        <Footer />
      </div>
    </>
  );
};

export default Contact;
