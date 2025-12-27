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
  ChevronRight, Calendar, Users, Award, Check, Palette, Layers, Gift
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import TestimonialsSection from '@/components/services/TestimonialsSection';
import FAQSection from '@/components/services/FAQSection';
import GuaranteeSection from '@/components/services/GuaranteeSection';

const WeddingCakes = () => {
  const { language, dir, t } = useLanguage();

  const cakeStyles = [
    {
      id: 1,
      name: language === 'ar' ? 'كيك كلاسيكي متعدد الطبقات' : 'Classic Multi-Tier Cake',
      image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=600',
      price: language === 'ar' ? 'يبدأ من 1,500 ريال' : 'Starting from 1,500 SAR',
      description: language === 'ar' ? 'تصميم أنيق مع زخارف يدوية رائعة' : 'Elegant design with beautiful handmade decorations',
    },
    {
      id: 2,
      name: language === 'ar' ? 'كيك الورود الطبيعية' : 'Fresh Flowers Cake',
      image: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=600',
      price: language === 'ar' ? 'يبدأ من 2,000 ريال' : 'Starting from 2,000 SAR',
      description: language === 'ar' ? 'مزين بأجمل الورود الطبيعية الطازجة' : 'Decorated with the finest fresh natural flowers',
    },
    {
      id: 3,
      name: language === 'ar' ? 'كيك فاخر بالذهب' : 'Luxury Gold Cake',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600',
      price: language === 'ar' ? 'يبدأ من 3,000 ريال' : 'Starting from 3,000 SAR',
      description: language === 'ar' ? 'لمسات ذهبية فاخرة لأجمل المناسبات' : 'Luxurious gold accents for the most special occasions',
    },
    {
      id: 4,
      name: language === 'ar' ? 'كيك مودرن مينيماليست' : 'Modern Minimalist Cake',
      image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600',
      price: language === 'ar' ? 'يبدأ من 1,800 ريال' : 'Starting from 1,800 SAR',
      description: language === 'ar' ? 'تصميم عصري بسيط وأنيق' : 'Simple and elegant modern design',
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
      icon: Calendar,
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

  const testimonials = [
    {
      name: language === 'ar' ? 'نورة السعيد' : 'Noura Al-Saeed',
      text: language === 'ar' ? 'كيك زفافي كان أجمل مما تخيلت! شكراً الجودية على الاهتمام بكل التفاصيل' : 'My wedding cake was more beautiful than I imagined! Thank you Al-Joudia for the attention to every detail',
      rating: 5,
      occasion: language === 'ar' ? 'حفل زفاف - الرياض' : 'Wedding - Riyadh',
    },
    {
      name: language === 'ar' ? 'سارة الأحمد' : 'Sara Al-Ahmed',
      text: language === 'ar' ? 'خدمة ممتازة وطعم لا يُنسى، جميع الضيوف أشادوا بالكيك' : 'Excellent service and unforgettable taste, all guests praised the cake',
      rating: 5,
      occasion: language === 'ar' ? 'حفل زفاف - جدة' : 'Wedding - Jeddah',
    },
    {
      name: language === 'ar' ? 'منى العتيبي' : 'Mona Al-Otaibi',
      text: language === 'ar' ? 'التصميم كان مطابق تماماً لما طلبته، احترافية عالية' : 'The design was exactly what I requested, high professionalism',
      rating: 5,
      occasion: language === 'ar' ? 'حفل زفاف - الدمام' : 'Wedding - Dammam',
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
        <section className="relative bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50 py-20 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-10 start-10 text-6xl">💒</div>
            <div className="absolute bottom-20 end-20 text-5xl">💍</div>
            <div className="absolute top-1/2 start-1/3 text-4xl">🎂</div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge className="mb-4 bg-pink-100 text-pink-700 border-pink-200">
                  <Heart className="w-3 h-3 me-1" />
                  {language === 'ar' ? 'خدمة كيك الأعراس' : 'Wedding Cake Service'}
                </Badge>
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                  {language === 'ar' ? 'اجعل يوم زفافك لا يُنسى' : 'Make Your Wedding Day Unforgettable'}
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  {language === 'ar' 
                    ? 'نصمم لك كيك زفاف أحلامك بأيدي أمهر الشيفات. تصاميم فريدة تعكس ذوقك وتضيف لمسة ساحرة ليومك الخاص.'
                    : 'We design your dream wedding cake with the hands of the most skilled chefs. Unique designs that reflect your taste and add a magical touch to your special day.'
                  }
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/custom-order">
                    <Button size="lg" className="gap-2">
                      <Sparkles className="w-5 h-5" />
                      {language === 'ar' ? 'صمم كيكك الآن' : 'Design Your Cake Now'}
                    </Button>
                  </Link>
                  <Button size="lg" variant="outline" className="gap-2">
                    <Phone className="w-5 h-5" />
                    {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                  </Button>
                </div>
              </div>

              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=600"
                  alt={language === 'ar' ? 'كيك زفاف فاخر' : 'Luxury Wedding Cake'}
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-4 -start-4 bg-white rounded-xl shadow-lg p-4">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="w-8 h-8 rounded-full bg-pink-200 border-2 border-white" />
                      ))}
                    </div>
                    <div>
                      <p className="font-bold text-sm">+500</p>
                      <p className="text-xs text-muted-foreground">{language === 'ar' ? 'عروس سعيدة' : 'Happy Brides'}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                  <feature.icon className="w-12 h-12 mx-auto text-pink-500 mb-4" />
                  <h3 className="font-bold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Cake Gallery */}
        <section className="py-16 bg-gradient-to-b from-white to-pink-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">
                {language === 'ar' ? 'تصاميم كيك الزفاف' : 'Wedding Cake Designs'}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {language === 'ar' 
                  ? 'اختر من مجموعتنا الفاخرة أو صمم كيكك الخاص'
                  : 'Choose from our luxurious collection or design your own cake'
                }
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {cakeStyles.map((cake) => (
                <Card key={cake.id} className="overflow-hidden group hover:shadow-xl transition-all">
                  <div className="relative aspect-square">
                    <img
                      src={cake.image}
                      alt={cake.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <Badge className="absolute top-4 end-4 bg-white/90 text-foreground">
                      {cake.price}
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-bold mb-2">{cake.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{cake.description}</p>
                    <Link to="/custom-order">
                      <Button variant="outline" size="sm" className="w-full">
                        {language === 'ar' ? 'اطلب الآن' : 'Order Now'}
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Customization Options */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">
                {language === 'ar' ? 'خيارات التخصيص' : 'Customization Options'}
              </h2>
              <p className="text-muted-foreground">
                {language === 'ar' ? 'كيكك على ذوقك بالكامل' : 'Your cake, your way'}
              </p>
            </div>
            <div className="grid md:grid-cols-4 gap-6">
              {customizations.map((item, index) => (
                <Card key={index} className="p-6 text-center border-2 border-dashed border-pink-200 hover:border-pink-400 transition-colors">
                  <item.icon className="w-10 h-10 mx-auto text-pink-500 mb-4" />
                  <h3 className="font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-16 bg-gradient-to-b from-white to-pink-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">
                {language === 'ar' ? 'كيف نعمل' : 'How We Work'}
              </h2>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: 1, title: language === 'ar' ? 'استشارة' : 'Consultation', desc: language === 'ar' ? 'نناقش رؤيتك وأفكارك' : 'We discuss your vision and ideas' },
                { step: 2, title: language === 'ar' ? 'تصميم' : 'Design', desc: language === 'ar' ? 'نصمم كيكك حسب ذوقك' : 'We design your cake to your taste' },
                { step: 3, title: language === 'ar' ? 'تجربة' : 'Tasting', desc: language === 'ar' ? 'تذوق قبل الموافقة' : 'Taste before approval' },
                { step: 4, title: language === 'ar' ? 'تسليم' : 'Delivery', desc: language === 'ar' ? 'توصيل في يومك الخاص' : 'Delivery on your special day' },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="w-16 h-16 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <TestimonialsSection 
          testimonials={testimonials}
          title={language === 'ar' ? 'ماذا قالت عرائسنا' : 'What Our Brides Said'}
        />

        {/* Guarantees */}
        <GuaranteeSection />

        {/* FAQ */}
        <FAQSection 
          faqs={faqs}
          title={language === 'ar' ? 'أسئلة شائعة عن كيك الأعراس' : 'Wedding Cake FAQ'}
        />

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-pink-500 to-rose-500 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">
              {language === 'ar' ? 'جاهز لتصميم كيك أحلامك؟' : 'Ready to Design Your Dream Cake?'}
            </h2>
            <p className="text-lg opacity-90 mb-8">
              {language === 'ar' 
                ? 'تواصل معنا اليوم واحصل على استشارة مجانية'
                : 'Contact us today and get a free consultation'
              }
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/custom-order">
                <Button size="lg" variant="secondary" className="gap-2">
                  {language === 'ar' ? 'ابدأ الآن' : 'Start Now'}
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10 gap-2">
                  <MessageCircle className="w-5 h-5" />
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
