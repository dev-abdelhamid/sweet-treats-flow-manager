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
  ChevronRight, Package, Timer, Star, Zap, Thermometer, HeadphonesIcon,
  ArrowRight, MapPinned, Route, Warehouse
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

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
    { name: language === 'ar' ? 'الأسياح' : 'Alassiyah', time: '2-3', price: '15' },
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
      color: 'from-primary/10 to-primary/5',
      iconColor: 'text-primary',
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
      color: 'from-accent/20 to-accent/5',
      iconColor: 'text-accent',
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
      color: 'from-secondary/30 to-secondary/10',
      iconColor: 'text-primary',
      features: [
        language === 'ar' ? 'اختر الموعد المناسب' : 'Choose your preferred time',
        language === 'ar' ? 'توصيل دقيق' : 'Precise delivery',
        language === 'ar' ? 'تذكير قبل التوصيل' : 'Pre-delivery reminder',
      ],
    },
  ];

  const trackingSteps = [
    { status: 'done', text: language === 'ar' ? 'تم استلام الطلب' : 'Order Received', icon: Package },
    { status: 'done', text: language === 'ar' ? 'جاري التحضير' : 'Being Prepared', icon: Warehouse },
    { status: 'current', text: language === 'ar' ? 'في الطريق إليك' : 'On the Way', icon: Route },
    { status: 'pending', text: language === 'ar' ? 'التسليم' : 'Delivery', icon: MapPinned },
  ];

  const stats = [
    { value: '25K+', label: language === 'ar' ? 'طلب تم توصيله' : 'Orders Delivered', icon: Package },
    { value: '99%', label: language === 'ar' ? 'معدل الرضا' : 'Satisfaction Rate', icon: Star },
    { value: '45', label: language === 'ar' ? 'دقيقة متوسط التوصيل' : 'Min Avg. Delivery', icon: Clock },
    { value: '12', label: language === 'ar' ? 'فرع' : 'Branches', icon: MapPin },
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

  const guarantees = [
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
        <section className="relative bg-gradient-to-br from-primary/10 via-secondary/30 to-accent/10 py-24 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-20 start-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 end-20 w-40 h-40 bg-accent/10 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 start-1/3 w-24 h-24 bg-secondary/20 rounded-full blur-2xl"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge className="mb-6 bg-primary/20 text-primary border-primary/30 px-4 py-2">
                  <Truck className="w-4 h-4 me-2" />
                  {language === 'ar' ? 'خدمة التوصيل المبردة' : 'Refrigerated Delivery Service'}
                </Badge>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                  {language === 'ar' ? 'توصيل سريع وآمن' : 'Fast & Safe Delivery'}
                  <span className="block text-primary mt-2">
                    {language === 'ar' ? 'لمنطقة القصيم' : 'in Qassim Region'}
                  </span>
                </h1>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  {language === 'ar' 
                    ? 'نوصل لك الحلويات طازجة ومبردة إلى باب منزلك. سيارات مجهزة خصيصاً للحفاظ على جودة المنتجات وضمان وصولها بأفضل حال.'
                    : 'We deliver fresh and cooled sweets to your doorstep. Specially equipped vehicles to maintain quality and ensure the best condition on arrival.'
                  }
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/products">
                    <Button size="lg" className="gap-2 px-8 bg-primary hover:bg-primary/90">
                      <Package className="w-5 h-5" />
                      {language === 'ar' ? 'اطلب الآن' : 'Order Now'}
                    </Button>
                  </Link>
                  <Link to="/branches">
                    <Button size="lg" variant="outline" className="gap-2 px-8 border-primary/30 hover:bg-primary/10">
                      <MapPin className="w-5 h-5" />
                      {language === 'ar' ? 'فروعنا' : 'Our Branches'}
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="relative">
                <Card className="bg-card/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-primary/20">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-lg">
                      <Truck className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-bold text-xl text-foreground">{language === 'ar' ? 'تتبع طلبك' : 'Track Your Order'}</h3>
                      <p className="text-muted-foreground">{language === 'ar' ? 'اعرف مكان طلبك لحظياً' : 'Know your order location'}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {trackingSteps.map((step, i) => (
                      <div 
                        key={i} 
                        className={`flex items-center gap-4 p-4 rounded-xl transition-all ${
                          step.status === 'done' 
                            ? 'bg-green-500/10 border border-green-500/20' 
                            : step.status === 'current'
                            ? 'bg-primary/10 border border-primary/30 shadow-md'
                            : 'bg-muted/50 border border-border/50'
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          step.status === 'done' 
                            ? 'bg-green-500 text-white' 
                            : step.status === 'current'
                            ? 'bg-primary text-primary-foreground animate-pulse'
                            : 'bg-muted text-muted-foreground'
                        }`}>
                          {step.status === 'done' ? <CheckCircle className="w-5 h-5" /> : <step.icon className="w-5 h-5" />}
                        </div>
                        <span className={`font-medium ${
                          step.status === 'done' ? 'text-green-700' : step.status === 'current' ? 'text-primary' : 'text-muted-foreground'
                        }`}>
                          {step.text}
                        </span>
                        {step.status === 'current' && (
                          <Badge className="ms-auto bg-primary/20 text-primary border-0 animate-pulse">
                            {language === 'ar' ? 'الآن' : 'Now'}
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-gradient-to-r from-primary via-primary to-accent">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="w-14 h-14 mx-auto mb-4 bg-primary-foreground/20 rounded-2xl flex items-center justify-center">
                    <stat.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <p className="text-4xl font-bold text-primary-foreground mb-2">{stat.value}</p>
                  <p className="text-primary-foreground/80 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                {language === 'ar' ? 'لماذا نحن؟' : 'Why Us?'}
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                {language === 'ar' ? 'مميزات خدمة التوصيل' : 'Delivery Service Features'}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {language === 'ar' ? 'نحرص على تقديم أفضل خدمة توصيل لضمان وصول منتجاتك بأفضل حال' : 'We strive to provide the best delivery service to ensure your products arrive in the best condition'}
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="text-center p-8 hover:shadow-xl transition-all duration-300 border-border/50 hover:border-primary/30 group bg-gradient-to-b from-card to-secondary/10">
                  <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg mb-3 text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Delivery Options */}
        <section className="py-20 bg-gradient-to-b from-background via-secondary/10 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">
                {language === 'ar' ? 'اختر ما يناسبك' : 'Choose What Suits You'}
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                {language === 'ar' ? 'خيارات التوصيل' : 'Delivery Options'}
              </h2>
              <p className="text-muted-foreground">
                {language === 'ar' ? 'اختر الخيار المناسب لك واستمتع بخدمة مميزة' : 'Choose the option that suits you and enjoy premium service'}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {deliveryOptions.map((option, index) => (
                <Card key={index} className={`relative p-8 border-border/50 hover:shadow-2xl transition-all duration-300 overflow-hidden ${option.popular ? 'ring-2 ring-primary shadow-xl scale-105' : ''}`}>
                  {option.popular && (
                    <Badge className="absolute -top-0 start-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-accent text-primary-foreground px-6 py-1 rounded-b-lg">
                      {language === 'ar' ? '⭐ الأكثر طلباً' : '⭐ Most Popular'}
                    </Badge>
                  )}
                  <div className={`absolute inset-0 bg-gradient-to-b ${option.color} opacity-50`}></div>
                  <div className="relative z-10">
                    <div className="text-center mb-8 pt-4">
                      <div className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl flex items-center justify-center`}>
                        <option.icon className={`w-10 h-10 ${option.iconColor}`} />
                      </div>
                      <h3 className="text-2xl font-bold mb-3 text-foreground">{option.name}</h3>
                      <p className="text-3xl font-bold text-primary mb-2">{option.time}</p>
                      <p className="text-muted-foreground">
                        {typeof option.price === 'string' && (option.price.includes('مجاني') || option.price.includes('Free'))
                          ? option.price 
                          : `${option.price} ${t('sar')}`
                        }
                      </p>
                    </div>
                    <ul className="space-y-4 mb-8">
                      {option.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3">
                          <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          </div>
                          <span className="text-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to="/products">
                      <Button className="w-full gap-2" variant={option.popular ? "default" : "outline"}>
                        {language === 'ar' ? 'اطلب الآن' : 'Order Now'}
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Coverage Areas */}
        <section className="py-20 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                <MapPin className="w-3 h-3 me-1" />
                {language === 'ar' ? 'مناطق الخدمة' : 'Service Areas'}
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                {language === 'ar' ? 'مناطق التغطية' : 'Coverage Areas'}
              </h2>
              <p className="text-muted-foreground">
                {language === 'ar' ? 'نوصل لجميع مدن منطقة القصيم بسرعة وأمان' : 'We deliver to all cities in Qassim region quickly and safely'}
              </p>
            </div>

            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
              {cities.map((city, index) => (
                <Card key={index} className="p-5 hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/50 group cursor-pointer bg-gradient-to-br from-card to-secondary/5">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-bold text-lg text-foreground">{city.name}</h3>
                  </div>
                  <div className="flex justify-between items-center text-sm ps-14">
                    <span className="text-muted-foreground flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {city.time} {language === 'ar' ? 'ساعة' : 'hours'}
                    </span>
                    <Badge variant={city.price.includes('مجاني') || city.price.includes('Free') ? 'default' : 'secondary'} className={city.price.includes('مجاني') || city.price.includes('Free') ? 'bg-green-500 hover:bg-green-600' : ''}>
                      {city.price} {!city.price.includes('مجاني') && !city.price.includes('Free') && t('sar')}
                    </Badge>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Guarantees */}
        <section className="py-20 bg-gradient-to-b from-secondary/20 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">
                <Shield className="w-3 h-3 me-1" />
                {language === 'ar' ? 'ضماناتنا' : 'Our Guarantees'}
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                {language === 'ar' ? 'ضمانات التوصيل' : 'Delivery Guarantees'}
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {guarantees.map((guarantee, index) => (
                <Card key={index} className="p-6 text-center border-border/50 hover:shadow-lg transition-all bg-card">
                  <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center">
                    <guarantee.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg mb-2 text-foreground">{guarantee.title}</h3>
                  <p className="text-sm text-muted-foreground">{guarantee.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-card">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                {language === 'ar' ? 'أسئلة شائعة' : 'FAQ'}
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                {language === 'ar' ? 'الأسئلة الشائعة عن التوصيل' : 'Delivery FAQ'}
              </h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <Card key={index} className="p-6 border-border/50 hover:border-primary/30 transition-colors">
                  <h3 className="font-bold text-lg mb-3 text-foreground flex items-start gap-3">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 text-sm text-primary font-bold">
                      {index + 1}
                    </span>
                    {faq.question}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed ps-11">{faq.answer}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gradient-to-r from-primary via-primary to-accent text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <div className="w-20 h-20 mx-auto mb-6 bg-primary-foreground/20 rounded-3xl flex items-center justify-center">
              <Truck className="w-10 h-10" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {language === 'ar' ? 'جاهز للطلب؟' : 'Ready to Order?'}
            </h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              {language === 'ar' 
                ? 'اطلب الآن واستمتع بتوصيل سريع ومضمون. حلوياتك طازجة على بابك خلال ساعات!'
                : 'Order now and enjoy fast and guaranteed delivery. Your sweets fresh at your doorstep within hours!'
              }
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/products">
                <Button size="lg" variant="secondary" className="gap-2 px-8 bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                  <Package className="w-5 h-5" />
                  {language === 'ar' ? 'تصفح المنتجات' : 'Browse Products'}
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="gap-2 px-8 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  <Phone className="w-5 h-5" />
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

export default DeliveryService;
