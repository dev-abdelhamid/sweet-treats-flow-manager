import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { ArrowRight, ArrowLeft, MapPin, Phone, Mail, Clock, Users, TrendingUp, Package, ShoppingBag, Search, Star, ChevronRight, Navigation } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { productService } from '@/utils/localStorage';

const BranchDetails = () => {
  const { id } = useParams();
  const { t, language, dir } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const ArrowIcon = language === 'ar' ? ArrowRight : ArrowLeft;

  // بيانات الفروع (محاكاة)
  const branchesData = [
    { id: '1', name: language === 'ar' ? 'فرع الرياض - العليا' : 'Riyadh - Olaya', city: language === 'ar' ? 'الرياض' : 'Riyadh', address: language === 'ar' ? 'شارع العليا، حي العليا' : 'Olaya Street, Olaya District', phone: '+966 11 234 5678', email: 'olaya@aljodia.com', manager: language === 'ar' ? 'أحمد محمد' : 'Ahmed Mohammed', rating: 4.8, reviews: 245, isOpen: true, isMain: true },
    { id: '2', name: language === 'ar' ? 'فرع جدة - الكورنيش' : 'Jeddah - Corniche', city: language === 'ar' ? 'جدة' : 'Jeddah', address: language === 'ar' ? 'طريق الكورنيش، حي الشاطئ' : 'Corniche Road, Shati District', phone: '+966 12 345 6789', email: 'corniche@aljodia.com', manager: language === 'ar' ? 'خالد علي' : 'Khalid Ali', rating: 4.7, reviews: 189, isOpen: true, isMain: false },
    { id: '3', name: language === 'ar' ? 'فرع الدمام - الفيصلية' : 'Dammam - Faisaliah', city: language === 'ar' ? 'الدمام' : 'Dammam', address: language === 'ar' ? 'شارع الملك فيصل' : 'King Faisal Street', phone: '+966 13 456 7890', email: 'faisaliah@aljodia.com', manager: language === 'ar' ? 'سعد عبدالله' : 'Saad Abdullah', rating: 4.9, reviews: 156, isOpen: true, isMain: false },
  ];

  const branch = branchesData.find(b => b.id === id) || branchesData[0];

  // مخزون الفرع (محاكاة)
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
    { icon: Package, value: branchInventory.length, label: language === 'ar' ? 'منتج متاح' : 'Products Available', color: 'text-primary' },
    { icon: ShoppingBag, value: Math.floor(Math.random() * 100) + 50, label: language === 'ar' ? 'طلب اليوم' : "Today's Orders", color: 'text-green-600' },
    { icon: Star, value: branch.rating, label: language === 'ar' ? 'التقييم' : 'Rating', color: 'text-yellow-500' },
    { icon: Users, value: branch.reviews, label: language === 'ar' ? 'تقييم' : 'Reviews', color: 'text-blue-600' },
  ];

  return (
    <div className="min-h-screen bg-background" dir={dir}>
      <Navbar />
      
      {/* Breadcrumb */}
      <div className="bg-secondary/20 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary transition-colors">{t('home')}</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/branches" className="hover:text-primary transition-colors">{t('branches')}</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground font-medium">{branch.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Branch Header */}
        <div className="grid lg:grid-cols-3 gap-8 mb-10">
          <div className="lg:col-span-2">
            <Card className="border-border/50 overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl">🏪</span>
                </div>
                {branch.isMain && (
                  <Badge className="absolute top-4 start-4 bg-primary">{language === 'ar' ? 'الفرع الرئيسي' : 'Main Branch'}</Badge>
                )}
                <Badge className={`absolute top-4 end-4 ${branch.isOpen ? 'bg-green-500' : 'bg-red-500'}`}>
                  {branch.isOpen ? t('openNow') : (language === 'ar' ? 'مغلق' : 'Closed')}
                </Badge>
              </div>
              <CardContent className="p-6">
                <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4">{branch.name}</h1>
                <div className="grid sm:grid-cols-2 gap-4 text-muted-foreground">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>{branch.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                    <a href={`tel:${branch.phone}`} className="hover:text-primary transition-colors">{branch.phone}</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                    <a href={`mailto:${branch.email}`} className="hover:text-primary transition-colors">{branch.email}</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>{language === 'ar' ? 'مدير الفرع:' : 'Manager:'} {branch.manager}</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-3 mt-6">
                  <Button className="gap-2">
                    <Navigation className="w-4 h-4" />
                    {language === 'ar' ? 'الاتجاهات' : 'Directions'}
                  </Button>
                  <Button variant="outline" className="gap-2">
                    <Phone className="w-4 h-4" />
                    {t('callUs')}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Stats & Hours */}
          <div className="space-y-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  {language === 'ar' ? 'إحصائيات الفرع' : 'Branch Stats'}
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center p-3 bg-secondary/20 rounded-lg">
                    <stat.icon className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
                    <div className="text-xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Clock className="w-5 h-5 text-primary" />
                  {t('workingHours')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{language === 'ar' ? 'السبت - الخميس' : 'Sat - Thu'}</span>
                  <span className="font-medium text-foreground">{language === 'ar' ? '8 ص - 11 م' : '8 AM - 11 PM'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{language === 'ar' ? 'الجمعة' : 'Friday'}</span>
                  <span className="font-medium text-foreground">{language === 'ar' ? '2 م - 11 م' : '2 PM - 11 PM'}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Branch Inventory */}
        <div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <h2 className="text-2xl font-bold text-foreground">
              {t('branchInventory')}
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

          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">{t('noProducts')}</h3>
              <p className="text-muted-foreground mb-4">{t('noProductsDesc')}</p>
              <Button variant="outline" onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}>
                {t('resetSearch')}
              </Button>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BranchDetails;
