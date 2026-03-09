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
  Truck, Award, Calendar, MessageCircle, Share2, Camera, Gift, Sparkles,
  CheckCircle2, ShoppingCart
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBranchProducts } from '@/hooks/useStoreProducts';
import { initialDepartments } from '@/data/departments';
import { realBranches, getBranchById } from '@/data/realBranches';
import { useCartStore } from '@/store/cartStore';
import { useToast } from '@/hooks/use-toast';

const BranchDetails = () => {
  const { id } = useParams();
  const { t, language, dir } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('products');
  const { addItem, setCartContext, getItemCount } = useCartStore();
  const { toast } = useToast();

  const ArrowIcon = language === 'ar' ? ArrowRight : ArrowLeft;

  // Get branch from real data
  const branch = getBranchById(id || '') || realBranches[0];

  // Branch products linked to factory/store inventory
  const branchProducts = useBranchProducts(id || '');
  const branchInventory = branchProducts.map(product => ({
    ...product,
    stock: product.branchStock,
    status: product.branchStock > 5 ? 'in_stock' : 'low_stock'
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

  const openInGoogleMaps = () => {
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${branch.lat},${branch.lng}`, '_blank');
  };

  return (
    <>
      <Helmet>
        <title>{language === 'ar' ? branch.name : branch.nameEn} | {language === 'ar' ? 'الجودية للحلويات' : 'Al-Joudia Sweets'}</title>
        <meta name="description" content={language === 'ar' ? branch.description : branch.descriptionEn} />
      </Helmet>
      <div className="min-h-screen bg-background" dir={dir}>
        <Navbar />
        
        {/* Hero Section */}
        <section className="relative h-[300px] md:h-[400px] overflow-hidden">
          <img 
            src={branch.image} 
            alt={language === 'ar' ? branch.name : branch.nameEn}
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
                <span className="text-white">{language === 'ar' ? branch.city : branch.cityEn}</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 mb-3">
                {branch.isMain && (
                  <Badge className="bg-primary text-primary-foreground">{language === 'ar' ? 'الفرع الرئيسي' : 'Main Branch'}</Badge>
                )}
                <Badge className={branch.isActive ? 'bg-green-500' : 'bg-red-500'}>
                  {branch.isActive ? t('openNow') : (language === 'ar' ? 'مغلق' : 'Closed')}
                </Badge>
                <div className="flex items-center gap-1 text-white">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="font-medium">{branch.rating}</span>
                  <span className="text-white/70">({branch.reviews} {language === 'ar' ? 'تقييم' : 'reviews'})</span>
                </div>
              </div>
              <h1 className="text-2xl md:text-4xl font-bold text-white mb-2">
                {language === 'ar' ? branch.name : branch.nameEn}
              </h1>
              <p className="text-white/80 text-sm md:text-base max-w-2xl">
                {language === 'ar' ? branch.description : branch.descriptionEn}
              </p>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="bg-secondary/30 border-b border-border/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <Button className="gap-2" onClick={openInGoogleMaps}>
                <Navigation className="w-4 h-4" />
                {language === 'ar' ? 'الاتجاهات' : 'Get Directions'}
              </Button>
              <Button variant="outline" className="gap-2" asChild>
                <a href={`tel:${branch.phone}`}>
                  <Phone className="w-4 h-4" />
                  {t('callUs')}
                </a>
              </Button>
              <Button variant="outline" className="gap-2" asChild>
                <a href={`https://wa.me/966${branch.phone.replace(/^0/, '')}`} target="_blank">
                  <MessageCircle className="w-4 h-4" />
                  {language === 'ar' ? 'واتساب' : 'WhatsApp'}
                </a>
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

          {/* Branch Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Contact Info */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Phone className="w-5 h-5 text-primary" />
                  {language === 'ar' ? 'معلومات التواصل' : 'Contact Info'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">{language === 'ar' ? `${branch.city} - ${branch.address}` : `${branch.cityEn} - ${branch.addressEn}`}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm" dir="ltr">{branch.phone}</span>
                </div>
              </CardContent>
            </Card>

            {/* Working Hours */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  {language === 'ar' ? 'ساعات العمل' : 'Working Hours'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">{language === 'ar' ? branch.workingHours.weekdays : branch.workingHours.weekdaysEn}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">{language === 'ar' ? branch.workingHours.friday : branch.workingHours.fridayEn}</span>
                </div>
              </CardContent>
            </Card>

            {/* Facilities */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  {language === 'ar' ? 'المميزات' : 'Facilities'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {(language === 'ar' ? branch.facilities : branch.facilitiesEn).map((facility, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      <CheckCircle2 className="w-3 h-3 ml-1" />
                      {facility}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Map Section */}
          <Card className="mb-8 overflow-hidden border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                {language === 'ar' ? 'الموقع على الخريطة' : 'Location on Map'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="aspect-video bg-secondary/20 relative">
                <iframe
                  src={`https://www.google.com/maps?q=${branch.lat},${branch.lng}&z=15&output=embed`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                ></iframe>
              </div>
            </CardContent>
          </Card>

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
                        <Button size="sm" className="h-7 text-xs" onClick={() => {
                          setCartContext({ channel: 'branch_online', branchId: id, branchName: language === 'ar' ? branch.name : branch.nameEn });
                          addItem({ id: product.id, name: product.name, price: product.price, image: product.image, category: product.category });
                          toast({ title: language === 'ar' ? 'تمت الإضافة' : 'Added', description: product.name });
                        }}>
                          <ShoppingCart className="w-3 h-3 ml-1" />
                          {language === 'ar' ? 'أضف' : 'Add'}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Gallery Tab */}
            <TabsContent value="gallery">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {branch.galleryImages.map((image, index) => (
                  <div key={index} className="aspect-square rounded-lg overflow-hidden group cursor-pointer">
                    <img
                      src={image}
                      alt={`${branch.name} - ${index + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Reviews Tab */}
            <TabsContent value="reviews">
              <div className="space-y-4">
                {reviews.map((review) => (
                  <Card key={review.id} className="border-border/50">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                            <span className="text-primary font-bold">{review.name.charAt(0)}</span>
                          </div>
                          <div>
                            <h4 className="font-medium text-foreground">{review.name}</h4>
                            <p className="text-xs text-muted-foreground">{review.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground/30'}`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{review.comment}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
        
        <Footer />
      </div>
    </>
  );
};

export default BranchDetails;
