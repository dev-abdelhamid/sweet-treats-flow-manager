import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Heart, Star, Crown, Sparkles, Phone, MessageCircle,
  ChevronRight, Calendar, Users, Award, Check, Palette, Layers, Gift,
  Camera, Clock, Shield, Truck
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const WeddingCakes = () => {
  const { language, dir, t } = useLanguage();

  const cakeStyles = [
    {
      id: 1,
      name: language === 'ar' ? 'كيك كلاسيكي متعدد الطبقات' : 'Classic Multi-Tier Cake',
      image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=600',
      price: language === 'ar' ? 'يبدأ من 1,500 ريال' : 'Starting from 1,500 SAR',
      description: language === 'ar' ? 'تصميم أنيق مع زخارف يدوية رائعة' : 'Elegant design with beautiful handmade decorations',
      tiers: '3-5',
      serves: '50-100',
    },
    {
      id: 2,
      name: language === 'ar' ? 'كيك الورود الطبيعية' : 'Fresh Flowers Cake',
      image: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=600',
      price: language === 'ar' ? 'يبدأ من 2,000 ريال' : 'Starting from 2,000 SAR',
      description: language === 'ar' ? 'مزين بأجمل الورود الطبيعية الطازجة' : 'Decorated with the finest fresh natural flowers',
      tiers: '2-4',
      serves: '40-80',
    },
    {
      id: 3,
      name: language === 'ar' ? 'كيك فاخر بالذهب' : 'Luxury Gold Cake',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600',
      price: language === 'ar' ? 'يبدأ من 3,000 ريال' : 'Starting from 3,000 SAR',
      description: language === 'ar' ? 'لمسات ذهبية فاخرة لأجمل المناسبات' : 'Luxurious gold accents for the most special occasions',
      tiers: '4-7',
      serves: '100-200',
    },
    {
      id: 4,
      name: language === 'ar' ? 'كيك مودرن مينيماليست' : 'Modern Minimalist Cake',
      image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600',
      price: language === 'ar' ? 'يبدأ من 1,800 ريال' : 'Starting from 1,800 SAR',
      description: language === 'ar' ? 'تصميم عصري بسيط وأنيق' : 'Simple and elegant modern design',
      tiers: '2-3',
      serves: '30-60',
    },
    {
      id: 5,
      name: language === 'ar' ? 'كيك ملكي مع كريستال' : 'Royal Crystal Cake',
      image: 'https://images.unsplash.com/photo-1560180474-e8563fd75bab?w=600',
      price: language === 'ar' ? 'يبدأ من 4,000 ريال' : 'Starting from 4,000 SAR',
      description: language === 'ar' ? 'تصميم ملكي مرصع بالكريستال' : 'Royal design studded with crystals',
      tiers: '5-7',
      serves: '150-300',
    },
    {
      id: 6,
      name: language === 'ar' ? 'كيك بوهو رستيك' : 'Boho Rustic Cake',
      image: 'https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?w=600',
      price: language === 'ar' ? 'يبدأ من 1,600 ريال' : 'Starting from 1,600 SAR',
      description: language === 'ar' ? 'طابع ريفي أنيق مع لمسات طبيعية' : 'Elegant rustic style with natural touches',
      tiers: '2-4',
      serves: '40-80',
    },
  ];

  const features = [
    {
      icon: Crown,
      title: language === 'ar' ? 'تصاميم حصرية' : 'Exclusive Designs',
      description: language === 'ar' ? 'تصاميم فريدة مخصصة لكل عروس' : 'Unique designs customized for each bride',
    },
    {
      icon: Award,
      title: language === 'ar' ? 'أفضل المكونات' : 'Premium Ingredients',
      description: language === 'ar' ? 'نستخدم أجود المكونات فقط' : 'We only use the finest ingredients',
    },
    {
      icon: Users,
      title: language === 'ar' ? 'فريق خبراء' : 'Expert Team',
      description: language === 'ar' ? 'شيفات متخصصون في كيك الأعراس' : 'Chefs specialized in wedding cakes',
    },
    {
      icon: Truck,
      title: language === 'ar' ? 'تسليم مضمون' : 'Guaranteed Delivery',
      description: language === 'ar' ? 'توصيل في الموعد المحدد' : 'Delivery on the scheduled date',
    },
  ];

  const customizations = [
    {
      icon: Palette,
      title: language === 'ar' ? 'اختيار الألوان' : 'Color Selection',
      description: language === 'ar' ? 'اختر الألوان التي تتناسب مع ثيم زفافك' : 'Choose colors that match your wedding theme',
    },
    {
      icon: Layers,
      title: language === 'ar' ? 'عدد الطبقات' : 'Number of Tiers',
      description: language === 'ar' ? 'من طبقة واحدة إلى 7 طبقات' : 'From 1 tier to 7 tiers',
    },
    {
      icon: Gift,
      title: language === 'ar' ? 'النكهات المتنوعة' : 'Various Flavors',
      description: language === 'ar' ? 'أكثر من 20 نكهة مختلفة' : 'More than 20 different flavors',
    },
    {
      icon: Sparkles,
      title: language === 'ar' ? 'الزخارف الخاصة' : 'Special Decorations',
      description: language === 'ar' ? 'ورود، ذهب، كريستال، وأكثر' : 'Flowers, gold, crystal, and more',
    },
  ];

  const processSteps = [
    { 
      step: 1, 
      title: language === 'ar' ? 'استشارة' : 'Consultation', 
      desc: language === 'ar' ? 'نناقش رؤيتك وأفكارك ونقدم اقتراحات مخصصة' : 'We discuss your vision and ideas and provide customized suggestions',
      icon: MessageCircle,
    },
    { 
      step: 2, 
      title: language === 'ar' ? 'التصميم' : 'Design', 
      desc: language === 'ar' ? 'نصمم كيكك حسب ذوقك مع رسم تخطيطي مفصل' : 'We design your cake to your taste with a detailed sketch',
      icon: Palette,
    },
    { 
      step: 3, 
      title: language === 'ar' ? 'التذوق' : 'Tasting', 
      desc: language === 'ar' ? 'جلسة تذوق مجانية لاختيار النكهات المفضلة' : 'Free tasting session to choose favorite flavors',
      icon: Camera,
    },
    { 
      step: 4, 
      title: language === 'ar' ? 'التنفيذ والتسليم' : 'Execution & Delivery', 
      desc: language === 'ar' ? 'تحضير وتوصيل في يومك الخاص مع التركيب' : 'Preparation and delivery on your special day with setup',
      icon: Truck,
    },
  ];

  const testimonials = [
    {
      name: language === 'ar' ? 'نورة السعيد' : 'Noura Al-Saeed',
      text: language === 'ar' ? 'كيك زفافي كان أجمل مما تخيلت! شكراً الجودية على الاهتمام بكل التفاصيل. فريق محترف ورائع' : 'My wedding cake was more beautiful than I imagined! Thank you Al-Joudia for the attention to every detail.',
      rating: 5,
      occasion: language === 'ar' ? 'حفل زفاف - بريدة' : 'Wedding - Buraidah',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
    },
    {
      name: language === 'ar' ? 'سارة الأحمد' : 'Sara Al-Ahmed',
      text: language === 'ar' ? 'خدمة ممتازة وطعم لا يُنسى، جميع الضيوف أشادوا بالكيك. سعر ممتاز مقابل الجودة' : 'Excellent service and unforgettable taste, all guests praised the cake.',
      rating: 5,
      occasion: language === 'ar' ? 'حفل زفاف - عنيزة' : 'Wedding - Unaizah',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
    },
    {
      name: language === 'ar' ? 'منى العتيبي' : 'Mona Al-Otaibi',
      text: language === 'ar' ? 'التصميم كان مطابق تماماً لما طلبته، احترافية عالية. أنصح الجميع بالتعامل معهم' : 'The design was exactly what I requested, high professionalism.',
      rating: 5,
      occasion: language === 'ar' ? 'حفل زفاف - الرس' : 'Wedding - Ar Rass',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100',
    },
  ];

  const faqs = [
    {
      question: language === 'ar' ? 'كم يجب أن أحجز مسبقاً؟' : 'How far in advance should I book?',
      answer: language === 'ar' ? 'ننصح بالحجز قبل 4-6 أسابيع من موعد الزفاف لضمان توفر التاريخ والتصميم المطلوب.' : 'We recommend booking 4-6 weeks before the wedding date to ensure date and design availability.',
    },
    {
      question: language === 'ar' ? 'هل يمكنني تذوق الكيك قبل الطلب؟' : 'Can I taste the cake before ordering?',
      answer: language === 'ar' ? 'نعم! نوفر جلسات تذوق مجانية في فروعنا الرئيسية. يرجى الحجز مسبقاً.' : 'Yes! We offer free tasting sessions at our main branches. Please book in advance.',
    },
    {
      question: language === 'ar' ? 'ما هي أحجام الكيك المتاحة؟' : 'What cake sizes are available?',
      answer: language === 'ar' ? 'نوفر أحجام تبدأ من 10 أشخاص وحتى 500 شخص. يمكننا تخصيص الحجم حسب عدد الضيوف.' : 'We offer sizes from 10 to 500 people. We can customize the size based on the number of guests.',
    },
    {
      question: language === 'ar' ? 'هل تشمل الخدمة التوصيل والتركيب؟' : 'Does the service include delivery and setup?',
      answer: language === 'ar' ? 'نعم، جميع طلبات كيك الأعراس تشمل التوصيل والتركيب في مكان الحفل مجاناً داخل المدينة.' : 'Yes, all wedding cake orders include free delivery and setup at the venue within the city.',
    },
    {
      question: language === 'ar' ? 'هل يمكن تغيير التصميم بعد الحجز؟' : 'Can I change the design after booking?',
      answer: language === 'ar' ? 'يمكن إجراء تعديلات طفيفة حتى أسبوعين قبل الموعد. التغييرات الكبيرة تحتاج موافقة مسبقة.' : 'Minor adjustments can be made up to two weeks before. Major changes require prior approval.',
    },
  ];

  return (
    <>
      <Helmet>
        <title>{language === 'ar' ? 'كيك الأعراس الفاخر | الجودية للحلويات' : 'Luxury Wedding Cakes | Al-Joudia Sweets'}</title>
        <meta name="description" content={language === 'ar' ? 
          'اطلب كيك زفافك الفاخر من الجودية. تصاميم حصرية، مكونات فاخرة، وتوصيل لجميع مدن المملكة العربية السعودية.' :
          'Order your luxury wedding cake from Al-Joudia. Exclusive designs, premium ingredients, and delivery to all cities in Saudi Arabia.'
        } />
      </Helmet>

      <div className="min-h-screen bg-background" dir={dir}>
        <Navbar />

        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary/5 via-secondary/20 to-accent/10 py-24 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-20 start-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 end-20 w-48 h-48 bg-accent/15 rounded-full blur-3xl"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge className="mb-6 bg-primary/20 text-primary border-primary/30 px-4 py-2">
                  <Heart className="w-4 h-4 me-2" />
                  {language === 'ar' ? 'خدمة كيك الأعراس الفاخرة' : 'Luxury Wedding Cake Service'}
                </Badge>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                  {language === 'ar' ? 'اجعل يوم زفافك' : 'Make Your Wedding Day'}
                  <span className="block text-primary mt-2">
                    {language === 'ar' ? 'لا يُنسى' : 'Unforgettable'}
                  </span>
                </h1>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  {language === 'ar' 
                    ? 'نصمم لك كيك زفاف أحلامك بأيدي أمهر الشيفات. تصاميم فريدة تعكس ذوقك وتضيف لمسة ساحرة ليومك الخاص. خبرة أكثر من 20 عاماً في صناعة أجمل كيكات الزفاف.'
                    : 'We design your dream wedding cake with the hands of the most skilled chefs. Unique designs that reflect your taste and add a magical touch to your special day.'
                  }
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/custom-order">
                    <Button size="lg" className="gap-2 px-8 bg-primary hover:bg-primary/90">
                      <Sparkles className="w-5 h-5" />
                      {language === 'ar' ? 'صمم كيكك الآن' : 'Design Your Cake Now'}
                    </Button>
                  </Link>
                  <Link to="/contact">
                    <Button size="lg" variant="outline" className="gap-2 px-8 border-primary/30 hover:bg-primary/10">
                      <Phone className="w-5 h-5" />
                      {language === 'ar' ? 'احجز استشارة' : 'Book Consultation'}
                    </Button>
                  </Link>
                </div>
                
                {/* Quick Stats */}
                <div className="flex flex-wrap gap-8 mt-10 pt-8 border-t border-border/50">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-primary">500+</p>
                    <p className="text-sm text-muted-foreground">{language === 'ar' ? 'عروس سعيدة' : 'Happy Brides'}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-primary">20+</p>
                    <p className="text-sm text-muted-foreground">{language === 'ar' ? 'سنة خبرة' : 'Years Experience'}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-primary">100%</p>
                    <p className="text-sm text-muted-foreground">{language === 'ar' ? 'رضا العملاء' : 'Satisfaction'}</p>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=600"
                    alt={language === 'ar' ? 'كيك زفاف فاخر' : 'Luxury Wedding Cake'}
                    className="w-full h-[500px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                </div>
                <Card className="absolute -bottom-6 -start-6 bg-card/95 backdrop-blur-sm shadow-xl p-4 border-primary/20">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-3 rtl:space-x-reverse">
                      {testimonials.slice(0, 3).map((t, i) => (
                        <img key={i} src={t.image} alt={t.name} className="w-10 h-10 rounded-full border-2 border-card object-cover" />
                      ))}
                    </div>
                    <div>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground">{language === 'ar' ? '+500 عروس سعيدة' : '+500 Happy Brides'}</p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="text-center p-8 hover:shadow-xl transition-all duration-300 border-border/50 hover:border-primary/30 group bg-gradient-to-b from-card to-secondary/5">
                  <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg mb-3 text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Cake Gallery */}
        <section className="py-20 bg-gradient-to-b from-background via-secondary/10 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                <Camera className="w-3 h-3 me-1" />
                {language === 'ar' ? 'معرض التصاميم' : 'Design Gallery'}
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                {language === 'ar' ? 'تصاميم كيك الزفاف' : 'Wedding Cake Designs'}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {language === 'ar' 
                  ? 'اختر من مجموعتنا الفاخرة أو صمم كيكك الخاص بمساعدة فريقنا المتخصص'
                  : 'Choose from our luxurious collection or design your own cake with our specialized team'
                }
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {cakeStyles.map((cake) => (
                <Card key={cake.id} className="overflow-hidden group hover:shadow-2xl transition-all duration-300 border-border/50">
                  <div className="relative aspect-[4/5]">
                    <img
                      src={cake.image}
                      alt={cake.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <Badge className="absolute top-4 end-4 bg-primary text-primary-foreground">
                      {cake.price}
                    </Badge>
                    <div className="absolute bottom-0 start-0 end-0 p-6 text-white">
                      <h3 className="font-bold text-xl mb-2">{cake.name}</h3>
                      <p className="text-sm opacity-90 mb-4">{cake.description}</p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="flex items-center gap-1">
                          <Layers className="w-4 h-4" />
                          {cake.tiers} {language === 'ar' ? 'طبقات' : 'Tiers'}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {cake.serves} {language === 'ar' ? 'شخص' : 'People'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <Link to="/custom-order">
                      <Button variant="outline" className="w-full gap-2 hover:bg-primary hover:text-primary-foreground">
                        {language === 'ar' ? 'اطلب هذا التصميم' : 'Order This Design'}
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Customization Options */}
        <section className="py-20 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">
                <Palette className="w-3 h-3 me-1" />
                {language === 'ar' ? 'خصص كيكك' : 'Customize Your Cake'}
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                {language === 'ar' ? 'خيارات التخصيص' : 'Customization Options'}
              </h2>
              <p className="text-muted-foreground">
                {language === 'ar' ? 'كيكك على ذوقك بالكامل - صمم كل تفصيلة' : 'Your cake, your way - design every detail'}
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {customizations.map((item, index) => (
                <Card key={index} className="p-8 text-center border-2 border-dashed border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-lg bg-gradient-to-b from-card to-primary/5">
                  <div className="w-14 h-14 mx-auto mb-6 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center">
                    <item.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg mb-3 text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20 bg-gradient-to-b from-background via-secondary/10 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                {language === 'ar' ? 'كيف نعمل' : 'How We Work'}
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                {language === 'ar' ? 'رحلة كيك أحلامك' : 'Your Dream Cake Journey'}
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {processSteps.map((item) => (
                <div key={item.step} className="text-center relative">
                  <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary to-accent text-primary-foreground flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <item.icon className="w-10 h-10" />
                  </div>
                  <Badge className="mb-4 bg-secondary text-secondary-foreground">{language === 'ar' ? `الخطوة ${item.step}` : `Step ${item.step}`}</Badge>
                  <h3 className="font-bold text-xl mb-3 text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                <Heart className="w-3 h-3 me-1" />
                {language === 'ar' ? 'آراء العملاء' : 'Customer Reviews'}
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                {language === 'ar' ? 'ماذا قالت عرائسنا' : 'What Our Brides Said'}
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="p-8 border-border/50 hover:shadow-xl transition-all">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-foreground mb-6 leading-relaxed">"{testimonial.text}"</p>
                  <div className="flex items-center gap-4">
                    <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                    <div>
                      <p className="font-bold text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.occasion}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-gradient-to-b from-secondary/10 to-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">
                {language === 'ar' ? 'أسئلة شائعة' : 'FAQ'}
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                {language === 'ar' ? 'أسئلة شائعة عن كيك الأعراس' : 'Wedding Cake FAQ'}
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

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary via-primary to-accent text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <div className="w-20 h-20 mx-auto mb-6 bg-primary-foreground/20 rounded-3xl flex items-center justify-center">
              <Heart className="w-10 h-10" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {language === 'ar' ? 'جاهز لتصميم كيك أحلامك؟' : 'Ready to Design Your Dream Cake?'}
            </h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              {language === 'ar' 
                ? 'تواصل معنا اليوم لحجز استشارة مجانية. نحن هنا لنجعل يوم زفافك مميزاً ولا يُنسى!'
                : 'Contact us today to book a free consultation. We are here to make your wedding day special and unforgettable!'
              }
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/custom-order">
                <Button size="lg" variant="secondary" className="gap-2 px-8 bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                  <Sparkles className="w-5 h-5" />
                  {language === 'ar' ? 'ابدأ التصميم' : 'Start Designing'}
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

export default WeddingCakes;
