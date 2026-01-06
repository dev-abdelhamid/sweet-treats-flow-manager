import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowRight, ArrowLeft, MapPin, Phone, Mail, Clock, Users, TrendingUp, 
  Package, ShoppingBag, Search, Star, ChevronRight, Navigation, Heart,
  Truck, Award, Calendar, MessageCircle, Share2, Camera, Gift, Sparkles
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { productService } from '@/utils/localStorage';

const BranchDetails = () => {
  const { id } = useParams();
  const { t, language, dir } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('products');

  const ArrowIcon = language === 'ar' ? ArrowRight : ArrowLeft;

  // بيانات الفروع الكاملة
  const branchesData = [
    { 
      id: 'b1', 
      name: language === 'ar' ? 'الفرع الرئيسي - الرياض' : 'Main Branch - Riyadh', 
      city: language === 'ar' ? 'الرياض' : 'Riyadh', 
      address: language === 'ar' ? 'شارع الملك فهد، حي النخيل، الرياض 12345' : 'King Fahd Road, Al Nakheel District, Riyadh 12345', 
      phone: '+966 11 234 5678', 
      email: 'riyadh@aljodia.com', 
      manager: language === 'ar' ? 'أحمد محمد الغامدي' : 'Ahmed Mohammed Al-Ghamdi', 
      rating: 4.9, 
      reviews: 324, 
      isOpen: true, 
      isMain: true,
      image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800&h=400&fit=crop',
      galleryImages: [
        'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600&h=400&fit=crop',
      ],
      description: language === 'ar' 
        ? 'الفرع الرئيسي للجودية في قلب الرياض، يقدم تجربة فريدة مع أوسع تشكيلة من الحلويات العربية والغربية. يتميز بموقعه الاستراتيجي وخدمته المميزة.'
        : 'The main Al-Joudia branch in the heart of Riyadh, offering a unique experience with the widest selection of Arabic and Western sweets. Distinguished by its strategic location and excellent service.',
      facilities: language === 'ar' 
        ? ['مواقف سيارات مجانية', 'واي فاي مجاني', 'صالة VIP', 'ركن الأطفال', 'خدمة التوصيل']
        : ['Free Parking', 'Free WiFi', 'VIP Lounge', 'Kids Corner', 'Delivery Service'],
      workingHours: language === 'ar' ? {
        weekdays: 'السبت - الخميس: 8 صباحاً - 11 مساءً',
        friday: 'الجمعة: 2 مساءً - 11 مساءً'
      } : {
        weekdays: 'Sat - Thu: 8 AM - 11 PM',
        friday: 'Friday: 2 PM - 11 PM'
      }
    },
    { 
      id: 'b2', 
      name: language === 'ar' ? 'فرع جدة - الحمراء' : 'Jeddah - Al Hamra', 
      city: language === 'ar' ? 'جدة' : 'Jeddah', 
      address: language === 'ar' ? 'حي الحمراء، شارع التحلية، جدة' : 'Al Hamra District, Tahlia Street, Jeddah', 
      phone: '+966 12 345 6789', 
      email: 'jeddah@aljodia.com', 
      manager: language === 'ar' ? 'خالد علي العتيبي' : 'Khalid Ali Al-Otaibi', 
      rating: 4.8, 
      reviews: 256, 
      isOpen: true, 
      isMain: false,
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=400&fit=crop',
      galleryImages: [
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1562440499-64c9a111f713?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=600&h=400&fit=crop',
      ],
      description: language === 'ar' 
        ? 'فرع جدة المميز في حي الحمراء الراقي، يوفر أجواء عصرية وتشكيلة متنوعة من الحلويات الفاخرة.'
        : 'Jeddah\'s distinguished branch in the upscale Al Hamra district, providing a modern atmosphere and diverse selection of premium sweets.',
      facilities: language === 'ar' 
        ? ['مواقف سيارات', 'تكييف مركزي', 'ركن القهوة', 'خدمة التغليف']
        : ['Parking', 'Central AC', 'Coffee Corner', 'Gift Wrapping'],
      workingHours: language === 'ar' ? {
        weekdays: 'السبت - الخميس: 9 صباحاً - 11 مساءً',
        friday: 'الجمعة: 4 مساءً - 11 مساءً'
      } : {
        weekdays: 'Sat - Thu: 9 AM - 11 PM',
        friday: 'Friday: 4 PM - 11 PM'
      }
    },
    { 
      id: 'b3', 
      name: language === 'ar' ? 'فرع الدمام' : 'Dammam Branch', 
      city: language === 'ar' ? 'الدمام' : 'Dammam', 
      address: language === 'ar' ? 'حي الشاطئ، شارع الخليج، الدمام' : 'Al Shatea, Gulf Road, Dammam', 
      phone: '+966 13 456 7890', 
      email: 'dammam@aljodia.com', 
      manager: language === 'ar' ? 'سعد عبدالله الدوسري' : 'Saad Abdullah Al-Dosari', 
      rating: 4.7, 
      reviews: 198, 
      isOpen: true, 
      isMain: false,
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=400&fit=crop',
      galleryImages: [
        'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=600&h=400&fit=crop',
      ],
      description: language === 'ar' 
        ? 'فرع الدمام على الواجهة البحرية، يقدم تجربة استثنائية بإطلالة رائعة وخدمة متميزة.'
        : 'Dammam branch on the waterfront, offering an exceptional experience with a wonderful view and distinguished service.',
      facilities: language === 'ar' 
        ? ['إطلالة بحرية', 'مواقف سيارات', 'واي فاي', 'خدمة التوصيل']
        : ['Sea View', 'Parking', 'WiFi', 'Delivery Service'],
      workingHours: language === 'ar' ? {
        weekdays: 'السبت - الخميس: 9 صباحاً - 10 مساءً',
        friday: 'الجمعة: 3 مساءً - 10 مساءً'
      } : {
        weekdays: 'Sat - Thu: 9 AM - 10 PM',
        friday: 'Friday: 3 PM - 10 PM'
      }
    },
  ];

  const branch = branchesData.find(b => b.id === id) || branchesData[0];

  // مخزون الفرع
  const products = productService.getAll();
  const branchInventory = products.map(product => ({
    ...product,
    stock: Math.floor(Math.random() * 50) + 5,
    status: Math.random() > 0.2 ? 'in_stock' : 'low_stock'
  }));

  const categories = [
    { id: 'all', name: language === 'ar' ? 'الكل' : 'All' },
    { id: 'كيك', name: language === 'ar' ? 'كيك' : 'Cakes' },
    { id: 'حلويات', name: language === 'ar' ? 'حلويات' : 'Sweets' },
    { id: 'معجنات', name: language === 'ar' ? 'معجنات' : 'Pastries' },
  ];

  const filteredProducts = branchInventory.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const stats = [
    { icon: Package, value: branchInventory.length, label: language === 'ar' ? 'منتج متاح' : 'Products', color: 'text-primary' },
    { icon: ShoppingBag, value: Math.floor(Math.random() * 100) + 50, label: language === 'ar' ? 'طلب اليوم' : "Today's Orders", color: 'text-green-600' },
    { icon: Star, value: branch.rating, label: language === 'ar' ? 'التقييم' : 'Rating', color: 'text-yellow-500' },
    { icon: Users, value: branch.reviews, label: language === 'ar' ? 'تقييم' : 'Reviews', color: 'text-blue-600' },
  ];

  const reviews = [
    { id: 1, name: language === 'ar' ? 'سارة أحمد' : 'Sara Ahmed', rating: 5, date: '2024-01-15', comment: language === 'ar' ? 'خدمة ممتازة وحلويات لذيذة جداً! أنصح الجميع بزيارة هذا الفرع.' : 'Excellent service and very delicious sweets! I recommend everyone to visit this branch.' },
    { id: 2, name: language === 'ar' ? 'محمد علي' : 'Mohammed Ali', rating: 5, date: '2024-01-10', comment: language === 'ar' ? 'أفضل كيك تذوقته على الإطلاق. سأعود بالتأكيد!' : 'Best cake I have ever tasted. I will definitely come back!' },
    { id: 3, name: language === 'ar' ? 'نورة السالم' : 'Noura Al-Salem', rating: 4, date: '2024-01-05', comment: language === 'ar' ? 'تشكيلة رائعة والموظفين ودودين جداً.' : 'Great selection and very friendly staff.' },
  ];

  return (
    <>
      <Helmet>
        <title>{branch.name} | {language === 'ar' ? 'الجودية للحلويات' : 'Al-Joudia Sweets'}</title>
        <meta name="description" content={branch.description} />
      </Helmet>
      <div className="min-h-screen bg-background" dir={dir}>
        <Navbar />
        
        {/* Hero Section with Branch Image */}
        <section className="relative h-[300px] md:h-[400px] overflow-hidden">
          <img 
            src={branch.image} 
            alt={branch.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="absolute bottom-0 start-0 end-0 p-6 md:p-10">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center gap-2 text-white/80 text-sm mb-3">
                <Link to="/" className="hover:text-white transition-colors">{t('home')}</Link>
                <ChevronRight className="w-4 h-4" />
                <Link to="/branches" className="hover:text-white transition-colors">{t('branches')}</Link>
                <ChevronRight className="w-4 h-4" />
                <span className="text-white">{branch.city}</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 mb-3">
                {branch.isMain && (
                  <Badge className="bg-primary text-primary-foreground">{language === 'ar' ? 'الفرع الرئيسي' : 'Main Branch'}</Badge>
                )}
                <Badge className={branch.isOpen ? 'bg-green-500' : 'bg-red-500'}>
                  {branch.isOpen ? t('openNow') : (language === 'ar' ? 'مغلق' : 'Closed')}
                </Badge>
                <div className="flex items-center gap-1 text-white">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="font-medium">{branch.rating}</span>
                  <span className="text-white/70">({branch.reviews} {language === 'ar' ? 'تقييم' : 'reviews'})</span>
                </div>
              </div>
              <h1 className="text-2xl md:text-4xl font-bold text-white mb-2">{branch.name}</h1>
              <p className="text-white/80 text-sm md:text-base max-w-2xl">{branch.description}</p>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="bg-secondary/30 border-b border-border/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <Button className="gap-2">
                <Navigation className="w-4 h-4" />
                {language === 'ar' ? 'الاتجاهات' : 'Get Directions'}
              </Button>
              <Button variant="outline" className="gap-2">
                <Phone className="w-4 h-4" />
                {t('callUs')}
              </Button>
              <Button variant="outline" className="gap-2">
                <MessageCircle className="w-4 h-4" />
                {language === 'ar' ? 'واتساب' : 'WhatsApp'}
              </Button>
              <Button variant="outline" className="gap-2">
                <Share2 className="w-4 h-4" />
                {language === 'ar' ? 'مشاركة' : 'Share'}
              </Button>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center p-4 border-border/50 hover:shadow-md transition-all">
                <stat.icon className={`w-8 h-8 mx-auto mb-2 ${stat.color}`} />
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </Card>
            ))}
          </div>

          {/* Tabs Navigation */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="flex flex-wrap bg-secondary/50 p-1">
              <TabsTrigger value="products" className="flex items-center gap-2">
                <Package className="w-4 h-4" />
                {language === 'ar' ? 'المنتجات' : 'Products'}
              </TabsTrigger>
              <TabsTrigger value="gallery" className="flex items-center gap-2">
                <Camera className="w-4 h-4" />
                {language === 'ar' ? 'الصور' : 'Gallery'}
              </TabsTrigger>
              <TabsTrigger value="info" className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                {language === 'ar' ? 'المعلومات' : 'Info'}
              </TabsTrigger>
              <TabsTrigger value="reviews" className="flex items-center gap-2">
                <Star className="w-4 h-4" />
                {language === 'ar' ? 'التقييمات' : 'Reviews'}
              </TabsTrigger>
            </TabsList>

            {/* Products Tab */}
            <TabsContent value="products">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <h2 className="text-xl font-bold text-foreground">
                  {language === 'ar' ? 'منتجات الفرع' : 'Branch Products'}
                </h2>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative">
                    <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder={t('searchProduct')}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="ps-10 w-full sm:w-64"
                    />
                  </div>
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {categories.map((cat) => (
                      <Button
                        key={cat.id}
                        variant={selectedCategory === cat.id ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedCategory(cat.id)}
                        className="whitespace-nowrap"
                      >
                        {cat.name}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {filteredProducts.map((product) => (
                  <Card key={product.id} className="border-border/50 hover:shadow-lg hover:border-primary/30 transition-all duration-300 group overflow-hidden">
                    <div className="aspect-square relative overflow-hidden">
                      <img
                        src={product.image || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300'}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <Badge 
                        className={`absolute top-2 start-2 text-xs ${
                          product.status === 'in_stock' ? 'bg-green-500' : 'bg-yellow-500'
                        }`}
                      >
                        {product.stock} {language === 'ar' ? 'متوفر' : 'in stock'}
                      </Badge>
                      <Button 
                        size="icon" 
                        variant="secondary" 
                        className="absolute top-2 end-2 w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Heart className="w-4 h-4" />
                      </Button>
                    </div>
                    <CardContent className="p-3">
                      <h3 className="font-medium text-foreground text-sm mb-1 line-clamp-1">{product.name}</h3>
                      <p className="text-xs text-muted-foreground mb-2">{product.category}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-primary font-bold text-sm">{product.price} {t('sar')}</span>
                        <Link to={`/products/${product.id}`}>
                          <Button size="sm" variant="ghost" className="h-8 text-xs px-2">
                            {t('viewDetails')}
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Gallery Tab */}
            <TabsContent value="gallery">
              <h2 className="text-xl font-bold text-foreground mb-6">
                {language === 'ar' ? 'صور الفرع' : 'Branch Gallery'}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {branch.galleryImages.map((img, index) => (
                  <Card key={index} className="overflow-hidden group cursor-pointer">
                    <div className="aspect-video relative overflow-hidden">
                      <img 
                        src={img} 
                        alt={`${branch.name} - ${index + 1}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                        <Camera className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Info Tab */}
            <TabsContent value="info">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <MapPin className="w-5 h-5 text-primary" />
                      {language === 'ar' ? 'معلومات الاتصال' : 'Contact Information'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-medium text-foreground">{language === 'ar' ? 'العنوان' : 'Address'}</div>
                        <div className="text-muted-foreground text-sm">{branch.address}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-medium text-foreground">{language === 'ar' ? 'الهاتف' : 'Phone'}</div>
                        <a href={`tel:${branch.phone}`} className="text-muted-foreground text-sm hover:text-primary transition-colors">{branch.phone}</a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-medium text-foreground">{language === 'ar' ? 'البريد الإلكتروني' : 'Email'}</div>
                        <a href={`mailto:${branch.email}`} className="text-muted-foreground text-sm hover:text-primary transition-colors">{branch.email}</a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Users className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-medium text-foreground">{language === 'ar' ? 'مدير الفرع' : 'Branch Manager'}</div>
                        <div className="text-muted-foreground text-sm">{branch.manager}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Clock className="w-5 h-5 text-primary" />
                      {t('workingHours')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between p-3 bg-secondary/30 rounded-lg">
                      <span className="text-muted-foreground">{language === 'ar' ? 'السبت - الخميس' : 'Sat - Thu'}</span>
                      <span className="font-medium text-foreground">{branch.workingHours.weekdays.split(': ')[1]}</span>
                    </div>
                    <div className="flex justify-between p-3 bg-secondary/30 rounded-lg">
                      <span className="text-muted-foreground">{language === 'ar' ? 'الجمعة' : 'Friday'}</span>
                      <span className="font-medium text-foreground">{branch.workingHours.friday.split(': ')[1]}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50 md:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Sparkles className="w-5 h-5 text-primary" />
                      {language === 'ar' ? 'المرافق والخدمات' : 'Facilities & Services'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {branch.facilities.map((facility, index) => (
                        <Badge key={index} variant="secondary" className="text-sm py-1.5 px-3">
                          {facility}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Reviews Tab */}
            <TabsContent value="reviews">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-foreground">
                  {language === 'ar' ? 'آراء العملاء' : 'Customer Reviews'}
                </h2>
                <Button className="gap-2">
                  <Star className="w-4 h-4" />
                  {language === 'ar' ? 'أضف تقييم' : 'Add Review'}
                </Button>
              </div>
              <div className="space-y-4">
                {reviews.map((review) => (
                  <Card key={review.id} className="border-border/50">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-primary font-bold">{review.name[0]}</span>
                          </div>
                          <div>
                            <div className="font-medium text-foreground">{review.name}</div>
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`w-3 h-3 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground'}`} 
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                        <span className="text-xs text-muted-foreground">{review.date}</span>
                      </div>
                      <p className="text-muted-foreground text-sm">{review.comment}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Related Branches */}
          <section className="mt-12">
            <h2 className="text-xl font-bold text-foreground mb-6">
              {language === 'ar' ? 'فروع أخرى قريبة' : 'Other Nearby Branches'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {branchesData.filter(b => b.id !== branch.id).slice(0, 3).map((b) => (
                <Link key={b.id} to={`/branches/${b.id}`}>
                  <Card className="overflow-hidden hover:shadow-lg transition-all group">
                    <div className="aspect-video relative overflow-hidden">
                      <img 
                        src={b.image} 
                        alt={b.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-3 start-3 end-3">
                        <h3 className="text-white font-medium text-sm">{b.name}</h3>
                        <div className="flex items-center gap-1 text-white/80 text-xs">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          {b.rating}
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default BranchDetails;