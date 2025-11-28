import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const { toast } = useToast();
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
      title: "تم إرسال رسالتك بنجاح",
      description: "سنتواصل معك في أقرب وقت ممكن",
    });
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'الهاتف',
      details: ['+966 11 234 5678', '+966 50 123 4567'],
      link: 'tel:+966112345678'
    },
    {
      icon: Mail,
      title: 'البريد الإلكتروني',
      details: ['info@aljodia.com', 'support@aljodia.com'],
      link: 'mailto:info@aljodia.com'
    },
    {
      icon: MapPin,
      title: 'العنوان',
      details: ['شارع الملك فهد', 'الرياض، المملكة العربية السعودية'],
      link: '#'
    },
    {
      icon: Clock,
      title: 'ساعات العمل',
      details: ['السبت - الخميس: 8 صباحاً - 11 مساءً', 'الجمعة: 2 مساءً - 11 مساءً'],
      link: '#'
    }
  ];

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              تواصل معنا
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              نحن هنا للإجابة على استفساراتك وتلبية احتياجاتك
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <Card key={index} className="border-border hover:shadow-lg transition-all">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <info.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-3">
                    {info.title}
                  </h3>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-muted-foreground text-sm">
                      {detail}
                    </p>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Contact Form */}
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                أرسل لنا رسالة
              </h2>
              <p className="text-muted-foreground mb-8 text-lg">
                املأ النموذج وسنتواصل معك في أقرب وقت ممكن
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    الاسم
                  </label>
                  <Input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="أدخل اسمك"
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    البريد الإلكتروني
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
                    رقم الهاتف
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

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    الموضوع
                  </label>
                  <Input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    placeholder="موضوع الرسالة"
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    الرسالة
                  </label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="اكتب رسالتك هنا..."
                    rows={5}
                    required
                    className="w-full resize-none"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  إرسال الرسالة
                </Button>
              </form>
            </div>

            {/* Map Section */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                موقعنا
              </h2>
              <Card className="border-border overflow-hidden h-[600px]">
                <CardContent className="p-0 h-full">
                  <div className="w-full h-full bg-secondary/20 flex items-center justify-center">
                    <div className="text-center p-8">
                      <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                      <h3 className="text-xl font-bold text-foreground mb-2">
                        الفرع الرئيسي
                      </h3>
                      <p className="text-muted-foreground">
                        شارع الملك فهد<br />
                        الرياض، المملكة العربية السعودية
                      </p>
                      <Button variant="outline" className="mt-6">
                        فتح في خرائط جوجل
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            الأسئلة الشائعة
          </h2>
          <div className="space-y-4">
            {[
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
            ].map((faq, index) => (
              <Card key={index} className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {faq.q}
                  </h3>
                  <p className="text-muted-foreground">
                    {faq.a}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-4 text-foreground">مخبز الجودية</h3>
              <p className="text-muted-foreground">
                نقدم أفضل أنواع الحلويات والكيك بجودة عالية وطعم استثنائي
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-4 text-foreground">روابط سريعة</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="/products" className="hover:text-primary transition-colors">منتجاتنا</a></li>
                <li><a href="/branches" className="hover:text-primary transition-colors">فروعنا</a></li>
                <li><a href="/about" className="hover:text-primary transition-colors">من نحن</a></li>
                <li><a href="/contact" className="hover:text-primary transition-colors">اتصل بنا</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4 text-foreground">خدماتنا</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>كيك الأعراس</li>
                <li>حلويات المناسبات</li>
                <li>خدمة التوصيل</li>
                <li>طلبات مخصصة</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4 text-foreground">تواصل معنا</h4>
              <div className="space-y-2 text-muted-foreground">
                <div>📞 +966 11 234 5678</div>
                <div>✉️ info@aljodia.com</div>
                <div>📍 الرياض، المملكة العربية السعودية</div>
              </div>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 مخبز الجودية. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Contact;
