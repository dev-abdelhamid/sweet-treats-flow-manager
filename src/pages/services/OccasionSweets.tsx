import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Gift, Star, PartyPopper, Cake, Phone, ShoppingBag,
  ChevronRight, Heart, Sparkles, Users, Percent, Clock, CheckCircle
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import TestimonialsSection from '@/components/services/TestimonialsSection';
import FAQSection from '@/components/services/FAQSection';
import GuaranteeSection from '@/components/services/GuaranteeSection';

const OccasionSweets = () => {
  const { language, dir, t } = useLanguage();

  const occasions = [
    {
      id: 1,
      name: language === 'ar' ? 'أعياد الميلاد' : 'Birthdays',
      icon: '🎂',
      image: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=600',
      description: language === 'ar' ? 'كيكات وحلويات لأعياد ميلاد لا تُنسى' : 'Cakes and sweets for unforgettable birthdays',
    },
    {
      id: 2,
      name: language === 'ar' ? 'حفلات التخرج' : 'Graduations',
      icon: '🎓',
      image: 'https://images.unsplash.com/photo-1562777717-dc6984f65a63?w=600',
      description: language === 'ar' ? 'احتفل بإنجازاتك مع أشهى الحلويات' : 'Celebrate achievements with finest sweets',
    },
    {
      id: 3,
      name: language === 'ar' ? 'المواليد' : 'Baby Showers',
      icon: '👶',
      image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600',
      description: language === 'ar' ? 'رحب بمولودك الجديد بأجمل الحلويات' : 'Welcome your new baby with beautiful sweets',
    },
    {
      id: 4,
      name: language === 'ar' ? 'خطوبة وزواج' : 'Engagement & Wedding',
      icon: '💍',
      image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=600',
      description: language === 'ar' ? 'حلويات فاخرة للمناسبات الخاصة' : 'Luxury sweets for special occasions',
    },
    {
      id: 5,
      name: language === 'ar' ? 'الأعياد الدينية' : 'Religious Holidays',
      icon: '🌙',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600',
      description: language === 'ar' ? 'تشكيلات خاصة للعيد ورمضان' : 'Special collections for Eid and Ramadan',
    },
    {
      id: 6,
      name: language === 'ar' ? 'المناسبات الرسمية' : 'Corporate Events',
      icon: '🏢',
      image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=600',
      description: language === 'ar' ? 'حلويات احترافية لمناسبات الشركات' : 'Professional sweets for corporate events',
    },
  ];

  const sweetTypes = [
    { name: language === 'ar' ? 'بقلاوة فاخرة' : 'Premium Baklava', price: '150', unit: language === 'ar' ? 'كيلو' : 'kg' },
    { name: language === 'ar' ? 'كنافة نابلسية' : 'Nabulsi Kunafa', price: '120', unit: language === 'ar' ? 'كيلو' : 'kg' },
    { name: language === 'ar' ? 'معمول بالتمر' : 'Date Maamoul', price: '100', unit: language === 'ar' ? 'كيلو' : 'kg' },
    { name: language === 'ar' ? 'حلى فرنسي' : 'French Pastries', price: '80', unit: language === 'ar' ? 'صندوق' : 'box' },
    { name: language === 'ar' ? 'شوكولاتة فاخرة' : 'Premium Chocolates', price: '200', unit: language === 'ar' ? 'صندوق' : 'box' },
    { name: language === 'ar' ? 'تشيز كيك' : 'Cheesecake', price: '180', unit: language === 'ar' ? 'قطعة' : 'piece' },
  ];

  const packages = [
    {
      name: language === 'ar' ? 'باقة العائلة' : 'Family Package',
      price: '400',
      items: language === 'ar' 
        ? ['كيكة متوسطة', '2 كيلو حلويات مشكلة', 'علبة شوكولاتة'] 
        : ['Medium Cake', '2 kg Assorted Sweets', 'Chocolate Box'],
      popular: false,
    },
    {
      name: language === 'ar' ? 'باقة المناسبات' : 'Occasion Package',
      price: '950',
      items: language === 'ar' 
        ? ['كيكة كبيرة', '5 كيلو حلويات مشكلة', '2 علبة شوكولاتة', 'توصيل مجاني']
        : ['Large Cake', '5 kg Assorted Sweets', '2 Chocolate Boxes', 'Free Delivery'],
      popular: true,
    },
    {
      name: language === 'ar' ? 'باقة VIP' : 'VIP Package',
      price: '1,800',
      items: language === 'ar' 
        ? ['كيكة فاخرة', '10 كيلو حلويات', '4 علب شوكولاتة', 'توصيل مجاني', 'تغليف فاخر']
        : ['Luxury Cake', '10 kg Sweets', '4 Chocolate Boxes', 'Free Delivery', 'Premium Packaging'],
      popular: false,
    },
  ];

  const specialOffers = [
    {
      title: language === 'ar' ? 'خصم الطلب المبكر' : 'Early Bird Discount',
      discount: '15%',
      description: language === 'ar' ? 'احجز قبل أسبوعين واحصل على خصم' : 'Book 2 weeks ahead and get discount',
      icon: Clock,
    },
    {
      title: language === 'ar' ? 'باقة الشركات' : 'Corporate Package',
      discount: '20%',
      description: language === 'ar' ? 'خصم خاص للطلبات الكبيرة' : 'Special discount for bulk orders',
      icon: Users,
    },
    {
      title: language === 'ar' ? 'عميل جديد' : 'New Customer',
      discount: '10%',
      description: language === 'ar' ? 'خصم ترحيبي للعملاء الجدد' : 'Welcome discount for new customers',
      icon: Percent,
    },
  ];

  const testimonials = [
    {
      name: language === 'ar' ? 'أحمد العمري' : 'Ahmed Al-Omari',
      text: language === 'ar' ? 'طلبت باقة VIP لحفل تخرج ابنتي، الجميع أشاد بجودة الحلويات' : 'Ordered VIP package for graduation, everyone praised the quality',
      rating: 5,
      occasion: language === 'ar' ? 'حفل تخرج' : 'Graduation Party',
    },
    {
      name: language === 'ar' ? 'فاطمة الزهراني' : 'Fatima Al-Zahrani',
      text: language === 'ar' ? 'حلويات العيد كانت رائعة، سأطلب منهم دائماً' : 'Eid sweets were amazing, will always order from them',
      rating: 5,
      occasion: language === 'ar' ? 'عيد الفطر' : 'Eid Al-Fitr',
    },
    {
      name: language === 'ar' ? 'خالد السبيعي' : 'Khaled Al-Subaie',
      text: language === 'ar' ? 'خدمة ممتازة وتوصيل في الوقت المحدد' : 'Excellent service and on-time delivery',
      rating: 5,
      occasion: language === 'ar' ? 'مناسبة عمل' : 'Corporate Event',
    },
  ];

  const faqs = [
    {
      question: language === 'ar' ? 'هل يمكن تخصيص الباقات؟' : 'Can packages be customized?',
      answer: language === 'ar' ? 'نعم، يمكنك تعديل محتويات أي باقة حسب رغبتك مع تعديل السعر وفقاً للتغييرات.' : 'Yes, you can modify any package with price adjustments.',
    },
    {
      question: language === 'ar' ? 'ما هي مدة صلاحية الحلويات؟' : 'What is the shelf life?',
      answer: language === 'ar' ? 'تختلف حسب النوع: الحلويات الشرقية 2-3 أسابيع، الكيك 3-5 أيام، الشوكولاتة 3 أشهر.' : 'Varies by type: Oriental sweets 2-3 weeks, cakes 3-5 days, chocolates 3 months.',
    },
    {
      question: language === 'ar' ? 'هل تتوفر خيارات لمرضى السكري؟' : 'Options for diabetics?',
      answer: language === 'ar' ? 'نعم، لدينا تشكيلة من الحلويات بدون سكر مضاف ومحلاة بالستيفيا.' : 'Yes, we have sugar-free sweets sweetened with stevia.',
    },
  ];

  return (
    <>
      <Helmet>
        <title>{language === 'ar' ? 'حلويات المناسبات | الجودية للحلويات' : 'Occasion Sweets | Al-Joudia Sweets'}</title>
        <meta name="description" content={language === 'ar' ? 
          'حلويات فاخرة لجميع المناسبات من الجودية. أعياد ميلاد، تخرج، مواليد، خطوبة وزواج. توصيل لمنطقة القصيم.' :
          'Luxury sweets for all occasions from Al-Joudia. Birthdays, graduations, baby showers, engagements and weddings.'
        } />
      </Helmet>

      <div className="min-h-screen bg-background" dir={dir}>
        <Navbar />

        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary/10 via-secondary/20 to-accent/10 py-20 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-10 start-10 text-6xl">🎉</div>
            <div className="absolute bottom-20 end-20 text-5xl">🍰</div>
            <div className="absolute top-1/2 start-1/4 text-4xl">🎁</div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto">
              <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">
                <Gift className="w-3 h-3 me-1" />
                {language === 'ar' ? 'حلويات المناسبات' : 'Occasion Sweets'}
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                {language === 'ar' ? 'حلويات تصنع ذكريات لا تُنسى' : 'Sweets That Create Memories'}
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                {language === 'ar' 
                  ? 'مهما كانت مناسبتك، لدينا الحلويات المثالية لها. من أعياد الميلاد إلى حفلات الزفاف.'
                  : 'Whatever your occasion, we have the perfect sweets. From birthdays to weddings.'
                }
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/products">
                  <Button size="lg" className="gap-2">
                    <ShoppingBag className="w-5 h-5" />
                    {language === 'ar' ? 'تسوق الآن' : 'Shop Now'}
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="gap-2">
                    <Phone className="w-5 h-5" />
                    {language === 'ar' ? 'اطلب عرض سعر' : 'Get a Quote'}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Occasions Grid */}
        <section className="py-16 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-foreground">
                {language === 'ar' ? 'نغطي جميع مناسباتك' : 'We Cover All Your Occasions'}
              </h2>
              <p className="text-muted-foreground">
                {language === 'ar' ? 'اختر مناسبتك واكتشف تشكيلتنا المميزة' : 'Choose your occasion and discover our collection'}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {occasions.map((occasion) => (
                <Card key={occasion.id} className="overflow-hidden group hover:shadow-xl transition-all cursor-pointer border-border hover:border-primary/30">
                  <div className="relative h-48">
                    <img
                      src={occasion.image}
                      alt={occasion.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute top-4 start-4 text-4xl">{occasion.icon}</div>
                    <div className="absolute bottom-4 start-4 end-4 text-white">
                      <h3 className="font-bold text-lg">{occasion.name}</h3>
                      <p className="text-sm opacity-80">{occasion.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Special Offers */}
        <section className="py-16 bg-gradient-to-r from-primary/5 to-accent/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-foreground">
                {language === 'ar' ? 'عروض خاصة' : 'Special Offers'}
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {specialOffers.map((offer, index) => (
                <Card key={index} className="p-6 text-center border-2 border-primary/20 bg-card hover:shadow-xl transition-all hover:border-primary/40">
                  <offer.icon className="w-12 h-12 mx-auto text-primary mb-4" />
                  <Badge className="mb-3 bg-primary text-primary-foreground text-lg px-4 py-1">{offer.discount}</Badge>
                  <h3 className="font-bold text-lg mb-2 text-foreground">{offer.title}</h3>
                  <p className="text-muted-foreground">{offer.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Sweet Types */}
        <section className="py-16 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-foreground">
                {language === 'ar' ? 'تشكيلتنا المميزة' : 'Our Special Collection'}
              </h2>
            </div>

            <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
              {sweetTypes.map((sweet, index) => (
                <Card key={index} className="text-center p-4 hover:shadow-lg transition-shadow border-border hover:border-primary/30">
                  <p className="font-bold mb-2 text-foreground">{sweet.name}</p>
                  <p className="text-2xl font-bold text-primary">{sweet.price}</p>
                  <p className="text-sm text-muted-foreground">{t('sar')}/{sweet.unit}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Packages */}
        <section className="py-16 bg-gradient-to-b from-card to-secondary/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-foreground">
                {language === 'ar' ? 'باقات المناسبات' : 'Occasion Packages'}
              </h2>
              <p className="text-muted-foreground">
                {language === 'ar' ? 'وفر أكثر مع باقاتنا المميزة' : 'Save more with our special packages'}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {packages.map((pkg, index) => (
                <Card key={index} className={`relative p-6 border-border ${pkg.popular ? 'ring-2 ring-primary shadow-xl' : ''}`}>
                  {pkg.popular && (
                    <Badge className="absolute -top-3 start-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                      {language === 'ar' ? 'الأكثر طلباً' : 'Most Popular'}
                    </Badge>
                  )}
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold mb-2 text-foreground">{pkg.name}</h3>
                    <p className="text-4xl font-bold text-primary">{pkg.price}</p>
                    <p className="text-muted-foreground">{t('sar')}</p>
                  </div>
                  <ul className="space-y-3 mb-6">
                    {pkg.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary" />
                        <span className="text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full" variant={pkg.popular ? 'default' : 'outline'}>
                    {language === 'ar' ? 'اطلب الآن' : 'Order Now'}
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <TestimonialsSection testimonials={testimonials} />

        {/* Guarantees */}
        <GuaranteeSection />

        {/* FAQ */}
        <FAQSection faqs={faqs} />

        {/* CTA */}
        <section className="py-16 bg-gradient-to-r from-primary to-accent text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <PartyPopper className="w-16 h-16 mx-auto mb-4 opacity-80" />
            <h2 className="text-3xl font-bold mb-4">
              {language === 'ar' ? 'لديك مناسبة قادمة؟' : 'Have an Upcoming Occasion?'}
            </h2>
            <p className="text-lg opacity-90 mb-8">
              {language === 'ar' 
                ? 'تواصل معنا الآن واحصل على عرض سعر خاص'
                : 'Contact us now and get a special quote'
              }
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/custom-order">
                <Button size="lg" variant="secondary">
                  {language === 'ar' ? 'اطلب تصميم خاص' : 'Order Custom Design'}
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  <Phone className="w-5 h-5 me-2" />
                  {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default OccasionSweets;
