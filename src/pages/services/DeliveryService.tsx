import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Truck, Clock, MapPin, Shield, Phone, CheckCircle,
  ChevronRight, Package, Timer, Star, Zap, Thermometer, HeadphonesIcon
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import FAQSection from '@/components/services/FAQSection';
import GuaranteeSection from '@/components/services/GuaranteeSection';

const DeliveryService = () => {
  const { language, dir, t } = useLanguage();

  const cities = [
    { name: language === 'ar' ? 'بريدة' : 'Buraidah', time: '1-2', price: language === 'ar' ? 'مجاني' : 'Free' },
    { name: language === 'ar' ? 'عنيزة' : 'Unaizah', time: '1-2', price: language === 'ar' ? 'مجاني' : 'Free' },
    { name: language === 'ar' ? 'الرس' : 'Ar Rass', time: '2-3', price: '15' },
    { name: language === 'ar' ? 'البكيرية' : 'Al Bukayriyah', time: '2-3', price: '15' },
    { name: language === 'ar' ? 'الزلفي' : 'Az Zulfi', time: '3-4', price: '20' },
    { name: language === 'ar' ? 'المجمعة' : 'Al Majmaah', time: '3-4', price: '20' },
    { name: language === 'ar' ? 'الخبراء' : 'Al Khabra', time: '2-3', price: '15' },
    { name: language === 'ar' ? 'القوارة' : 'Al Qawara', time: '2-3', price: '15' },
  ];

  const features = [
    {
      icon: Clock,
      title: language === 'ar' ? 'توصيل سريع' : 'Fast Delivery',
      description: language === 'ar' ? 'توصيل خلال ساعات داخل المنطقة' : 'Delivery within hours in the area',
    },
    {
      icon: Shield,
      title: language === 'ar' ? 'تغليف آمن' : 'Safe Packaging',
      description: language === 'ar' ? 'تغليف خاص يحافظ على الحلويات' : 'Special packaging to preserve sweets',
    },
    {
      icon: Thermometer,
      title: language === 'ar' ? 'تبريد مضمون' : 'Guaranteed Cooling',
      description: language === 'ar' ? 'سيارات مبردة لضمان الجودة' : 'Refrigerated vehicles for quality',
    },
    {
      icon: MapPin,
      title: language === 'ar' ? 'تتبع الطلب' : 'Order Tracking',
      description: language === 'ar' ? 'تتبع طلبك لحظة بلحظة' : 'Track your order in real-time',
    },
  ];

  const deliveryOptions = [
    {
      name: language === 'ar' ? 'توصيل عادي' : 'Standard Delivery',
      time: language === 'ar' ? '2-4 ساعات' : '2-4 hours',
      price: language === 'ar' ? 'مجاني فوق 100 ريال' : 'Free above 100 SAR',
      icon: Truck,
      features: [
        language === 'ar' ? 'توصيل مبرد' : 'Refrigerated delivery',
        language === 'ar' ? 'تغليف آمن' : 'Safe packaging',
        language === 'ar' ? 'تتبع الطلب' : 'Order tracking',
      ],
    },
    {
      name: language === 'ar' ? 'توصيل سريع' : 'Express Delivery',
      time: language === 'ar' ? 'خلال ساعة' : 'Within 1 hour',
      price: '25',
      icon: Zap,
      features: [
        language === 'ar' ? 'أولوية قصوى' : 'Highest priority',
        language === 'ar' ? 'توصيل مبرد' : 'Refrigerated delivery',
        language === 'ar' ? 'تغليف فاخر' : 'Premium packaging',
        language === 'ar' ? 'تتبع مباشر' : 'Live tracking',
      ],
      popular: true,
    },
    {
      name: language === 'ar' ? 'توصيل مجدول' : 'Scheduled Delivery',
      time: language === 'ar' ? 'حسب الموعد' : 'As scheduled',
      price: language === 'ar' ? 'مجاني' : 'Free',
      icon: Timer,
      features: [
        language === 'ar' ? 'اختر الموعد المناسب' : 'Choose your preferred time',
        language === 'ar' ? 'توصيل دقيق' : 'Precise delivery',
        language === 'ar' ? 'تذكير قبل التوصيل' : 'Pre-delivery reminder',
      ],
    },
  ];

  const trackingSteps = [
    { status: 'done', text: language === 'ar' ? 'تم استلام الطلب' : 'Order Received' },
    { status: 'done', text: language === 'ar' ? 'جاري التحضير' : 'Being Prepared' },
    { status: 'done', text: language === 'ar' ? 'في الطريق إليك' : 'On the Way' },
    { status: 'current', text: language === 'ar' ? 'التسليم' : 'Delivery' },
  ];

  const stats = [
    { value: '25K+', label: language === 'ar' ? 'طلب تم توصيله' : 'Orders Delivered' },
    { value: '99%', label: language === 'ar' ? 'معدل الرضا' : 'Satisfaction Rate' },
    { value: '45', label: language === 'ar' ? 'دقيقة متوسط التوصيل' : 'Min Avg. Delivery' },
    { value: '12', label: language === 'ar' ? 'فرع' : 'Branches' },
  ];

  const faqs = [
    {
      question: language === 'ar' ? 'ما هي مناطق التغطية؟' : 'What are the coverage areas?',
      answer: language === 'ar' ? 'نغطي منطقة القصيم بالكامل وما حولها. التوصيل متاح في بريدة، عنيزة، الرس، البكيرية وباقي المدن.' : 'We cover the entire Qassim region. Delivery is available in Buraidah, Unaizah, Ar Rass, Al Bukayriyah and other cities.',
    },
    {
      question: language === 'ar' ? 'كيف أتتبع طلبي؟' : 'How do I track my order?',
      answer: language === 'ar' ? 'ستصلك رسالة SMS برابط التتبع فور خروج الطلب للتوصيل. يمكنك متابعة موقع السائق لحظياً.' : 'You will receive an SMS with a tracking link once the order is out for delivery.',
    },
    {
      question: language === 'ar' ? 'ماذا لو لم أكن موجوداً؟' : 'What if I am not available?',
      answer: language === 'ar' ? 'سيتواصل معك السائق قبل الوصول. يمكنك تحديد شخص بديل لاستلام الطلب أو إعادة جدولة التوصيل.' : 'The driver will contact you before arrival. You can designate someone else to receive the order.',
    },
    {
      question: language === 'ar' ? 'هل يمكن تغيير موعد التوصيل؟' : 'Can I change the delivery time?',
      answer: language === 'ar' ? 'نعم، يمكنك تعديل موعد التوصيل قبل ساعتين من الموعد المحدد عبر التواصل مع خدمة العملاء.' : 'Yes, you can modify the delivery time 2 hours before the scheduled time.',
    },
  ];

  return (
    <>
      <Helmet>
        <title>{language === 'ar' ? 'خدمة التوصيل | الجودية للحلويات' : 'Delivery Service | Al-Joudia Sweets'}</title>
        <meta name="description" content={language === 'ar' ? 
          'خدمة توصيل سريعة وآمنة لجميع منتجات الجودية. توصيل مبرد لجميع مدن منطقة القصيم.' :
          'Fast and safe delivery for all Al-Joudia products. Refrigerated delivery to all Qassim cities.'
        } />
      </Helmet>

      <div className="min-h-screen bg-background" dir={dir}>
        <Navbar />

        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary/10 via-secondary/20 to-accent/10 py-20 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-10 start-10 text-6xl">🚚</div>
            <div className="absolute bottom-20 end-20 text-5xl">📦</div>
            <div className="absolute top-1/2 start-1/3 text-4xl">⏱️</div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">
                  <Truck className="w-3 h-3 me-1" />
                  {language === 'ar' ? 'خدمة التوصيل' : 'Delivery Service'}
                </Badge>
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                  {language === 'ar' ? 'توصيل سريع وآمن لمنطقة القصيم' : 'Fast & Safe Delivery in Qassim'}
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  {language === 'ar' 
                    ? 'نوصل لك الحلويات طازجة ومبردة إلى باب منزلك. سيارات مجهزة خصيصاً للحفاظ على جودة المنتجات.'
                    : 'We deliver fresh and cooled sweets to your doorstep. Specially equipped vehicles to maintain quality.'
                  }
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/products">
                    <Button size="lg" className="gap-2">
                      <Package className="w-5 h-5" />
                      {language === 'ar' ? 'اطلب الآن' : 'Order Now'}
                    </Button>
                  </Link>
                  <Link to="/branches">
                    <Button size="lg" variant="outline" className="gap-2">
                      <MapPin className="w-5 h-5" />
                      {language === 'ar' ? 'فروعنا' : 'Our Branches'}
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="relative">
                <div className="bg-card rounded-2xl shadow-2xl p-8 border border-border">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                      <Truck className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-foreground">{language === 'ar' ? 'تتبع طلبك' : 'Track Your Order'}</h3>
                      <p className="text-muted-foreground">{language === 'ar' ? 'اعرف مكان طلبك لحظياً' : 'Know your order location'}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {trackingSteps.map((step, i) => (
                      <div key={i} className={`flex items-center gap-3 p-3 rounded-lg ${step.status === 'done' ? 'bg-green-500/10 text-green-700' : 'bg-primary/10 text-primary'}`}>
                        <CheckCircle className={`w-5 h-5 ${step.status === 'done' ? 'text-green-500' : 'text-primary'}`} />
                        <span>{step.status === 'done' ? '✓' : '⏳'} {step.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 bg-primary text-primary-foreground">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {stats.map((stat, index) => (
                <div key={index}>
                  <p className="text-4xl font-bold mb-2">{stat.value}</p>
                  <p className="opacity-80">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-foreground">
                {language === 'ar' ? 'مميزات خدمة التوصيل' : 'Delivery Service Features'}
              </h2>
            </div>
            <div className="grid md:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow border-border">
                  <feature.icon className="w-12 h-12 mx-auto text-primary mb-4" />
                  <h3 className="font-bold mb-2 text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Delivery Options */}
        <section className="py-16 bg-gradient-to-b from-card to-secondary/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-foreground">
                {language === 'ar' ? 'خيارات التوصيل' : 'Delivery Options'}
              </h2>
              <p className="text-muted-foreground">
                {language === 'ar' ? 'اختر الخيار المناسب لك' : 'Choose the option that suits you'}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {deliveryOptions.map((option, index) => (
                <Card key={index} className={`relative p-6 border-border ${option.popular ? 'ring-2 ring-primary shadow-xl' : ''}`}>
                  {option.popular && (
                    <Badge className="absolute -top-3 start-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                      {language === 'ar' ? 'الأكثر طلباً' : 'Most Popular'}
                    </Badge>
                  )}
                  <div className="text-center mb-6">
                    <option.icon className="w-12 h-12 mx-auto text-primary mb-4" />
                    <h3 className="text-xl font-bold mb-2 text-foreground">{option.name}</h3>
                    <p className="text-2xl font-bold text-primary">{option.time}</p>
                    <p className="text-muted-foreground">
                      {typeof option.price === 'string' && (option.price.includes('مجاني') || option.price.includes('Free'))
                        ? option.price 
                        : `${option.price} ${t('sar')}`
                      }
                    </p>
                  </div>
                  <ul className="space-y-3 mb-6">
                    {option.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Coverage Areas */}
        <section className="py-16 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-foreground">
                {language === 'ar' ? 'مناطق التغطية' : 'Coverage Areas'}
              </h2>
              <p className="text-muted-foreground">
                {language === 'ar' ? 'نوصل لجميع مدن منطقة القصيم' : 'We deliver to all cities in Qassim region'}
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-4">
              {cities.map((city, index) => (
                <Card key={index} className="p-4 hover:shadow-lg transition-shadow border-border hover:border-primary/30">
                  <div className="flex items-center gap-3 mb-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    <h3 className="font-bold text-foreground">{city.name}</h3>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{city.time} {language === 'ar' ? 'ساعة' : 'hours'}</span>
                    <span className={city.price.includes('مجاني') || city.price.includes('Free') ? 'text-green-600 font-semibold' : ''}>
                      {city.price} {!city.price.includes('مجاني') && !city.price.includes('Free') && t('sar')}
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Guarantees */}
        <GuaranteeSection 
          guarantees={[
            {
              icon: Shield,
              title: language === 'ar' ? 'ضمان الوصول' : 'Arrival Guarantee',
              description: language === 'ar' ? 'نضمن وصول طلبك في الوقت المحدد' : 'We guarantee your order arrives on time',
            },
            {
              icon: Thermometer,
              title: language === 'ar' ? 'ضمان التبريد' : 'Cooling Guarantee',
              description: language === 'ar' ? 'منتجات مبردة طوال الرحلة' : 'Products refrigerated throughout',
            },
            {
              icon: Package,
              title: language === 'ar' ? 'ضمان السلامة' : 'Safety Guarantee',
              description: language === 'ar' ? 'تغليف آمن يحمي منتجاتك' : 'Safe packaging protects products',
            },
            {
              icon: HeadphonesIcon,
              title: language === 'ar' ? 'دعم 24/7' : '24/7 Support',
              description: language === 'ar' ? 'فريق دعم متاح على مدار الساعة' : 'Support team available 24/7',
            },
          ]}
        />

        {/* FAQ */}
        <FAQSection faqs={faqs} />

        {/* CTA */}
        <section className="py-16 bg-gradient-to-r from-primary to-accent text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <Truck className="w-16 h-16 mx-auto mb-4 opacity-80" />
            <h2 className="text-3xl font-bold mb-4">
              {language === 'ar' ? 'جاهز للطلب؟' : 'Ready to Order?'}
            </h2>
            <p className="text-lg opacity-90 mb-8">
              {language === 'ar' 
                ? 'اطلب الآن واستمتع بتوصيل سريع وآمن'
                : 'Order now and enjoy fast and safe delivery'
              }
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/products">
                <Button size="lg" variant="secondary">
                  <Package className="w-5 h-5 me-2" />
                  {language === 'ar' ? 'تسوق الآن' : 'Shop Now'}
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  <Phone className="w-5 h-5 me-2" />
                  {language === 'ar' ? 'اتصل بنا' : 'Contact Us'}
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

export default DeliveryService;
