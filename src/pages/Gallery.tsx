import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Camera, Heart, Eye, Download, Share2, 
  Sparkles, Star, Calendar, Award, ChevronRight,
  Grid3X3, LayoutGrid, Cake, Gift, Users, PartyPopper,
  Search, Filter, X, ChevronLeft
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Gallery = () => {
  const { language, dir, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedOccasion, setSelectedOccasion] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'masonry'>('grid');
  const [likedImages, setLikedImages] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const categories = [
    { id: 'all', name: language === 'ar' ? 'الكل' : 'All', icon: Grid3X3 },
    { id: 'cakes', name: language === 'ar' ? 'كيك' : 'Cakes', icon: Cake },
    { id: 'sweets', name: language === 'ar' ? 'حلويات' : 'Sweets', icon: Gift },
    { id: 'pastries', name: language === 'ar' ? 'معجنات' : 'Pastries', icon: Star },
    { id: 'chocolate', name: language === 'ar' ? 'شوكولاتة' : 'Chocolate', icon: Heart },
  ];

  const occasions = [
    { id: 'all', name: language === 'ar' ? 'كل المناسبات' : 'All Occasions' },
    { id: 'wedding', name: language === 'ar' ? 'أعراس' : 'Weddings' },
    { id: 'birthday', name: language === 'ar' ? 'أعياد ميلاد' : 'Birthdays' },
    { id: 'graduation', name: language === 'ar' ? 'تخرج' : 'Graduation' },
    { id: 'baby', name: language === 'ar' ? 'مواليد' : 'Baby Shower' },
    { id: 'corporate', name: language === 'ar' ? 'شركات' : 'Corporate' },
    { id: 'ramadan', name: language === 'ar' ? 'رمضان' : 'Ramadan' },
    { id: 'eid', name: language === 'ar' ? 'العيد' : 'Eid' },
    { id: 'national', name: language === 'ar' ? 'اليوم الوطني' : 'National Day' },
  ];

  const galleryImages = [
    { id: '1', src: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=600&fit=crop', category: 'cakes', occasion: 'wedding', title: language === 'ar' ? 'كيك زفاف فاخر' : 'Luxury Wedding Cake', likes: 234, views: 1250, event: language === 'ar' ? 'زفاف العائلة المالكية' : 'Royal Family Wedding', date: '2024-01-15', branch: language === 'ar' ? 'فرع الرياض' : 'Riyadh Branch' },
    { id: '2', src: 'https://images.unsplash.com/photo-1562440499-64c9a111f713?w=600&h=600&fit=crop', category: 'cakes', occasion: 'birthday', title: language === 'ar' ? 'كيك عيد ميلاد' : 'Birthday Cake', likes: 189, views: 890, event: language === 'ar' ? 'عيد ميلاد محمد' : 'Mohamed Birthday', date: '2024-01-10', branch: language === 'ar' ? 'فرع جدة' : 'Jeddah Branch' },
    { id: '3', src: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600&h=800&fit=crop', category: 'cakes', occasion: 'wedding', title: language === 'ar' ? 'كيك أبيض كلاسيكي' : 'Classic White Cake', likes: 312, views: 1680, event: language === 'ar' ? 'حفل زفاف الرياض' : 'Riyadh Wedding', date: '2024-01-08', branch: language === 'ar' ? 'فرع الرياض' : 'Riyadh Branch' },
    { id: '4', src: 'https://images.unsplash.com/photo-1535141192574-5d4897c12f8f?w=600&h=400&fit=crop', category: 'sweets', occasion: 'graduation', title: language === 'ar' ? 'حلويات المناسبات' : 'Occasion Sweets', likes: 156, views: 720, event: language === 'ar' ? 'حفل تخرج' : 'Graduation Party', date: '2024-01-05', branch: language === 'ar' ? 'فرع الدمام' : 'Dammam Branch' },
    { id: '5', src: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&h=600&fit=crop', category: 'cakes', occasion: 'birthday', title: language === 'ar' ? 'كيك شوكولاتة' : 'Chocolate Cake', likes: 278, views: 1340, event: language === 'ar' ? 'حفل عائلي' : 'Family Party', date: '2024-01-03', branch: language === 'ar' ? 'فرع الرياض' : 'Riyadh Branch' },
    { id: '6', src: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&h=800&fit=crop', category: 'cakes', occasion: 'wedding', title: language === 'ar' ? 'كيك زفاف وردي' : 'Pink Wedding Cake', likes: 198, views: 1090, event: language === 'ar' ? 'زفاف جدة' : 'Jeddah Wedding', date: '2024-01-01', branch: language === 'ar' ? 'فرع جدة' : 'Jeddah Branch' },
    { id: '7', src: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600&h=600&fit=crop', category: 'cakes', occasion: 'baby', title: language === 'ar' ? 'كيك مولود' : 'Baby Shower Cake', likes: 245, views: 980, event: language === 'ar' ? 'استقبال مولود' : 'Baby Shower', date: '2023-12-28', branch: language === 'ar' ? 'فرع الرياض' : 'Riyadh Branch' },
    { id: '8', src: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=600&h=400&fit=crop', category: 'cakes', occasion: 'corporate', title: language === 'ar' ? 'كيك شركات' : 'Corporate Cake', likes: 167, views: 650, event: language === 'ar' ? 'افتتاح فرع جديد' : 'New Branch Opening', date: '2023-12-25', branch: language === 'ar' ? 'فرع الدمام' : 'Dammam Branch' },
    { id: '9', src: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=600&h=600&fit=crop', category: 'cakes', occasion: 'birthday', title: language === 'ar' ? 'كيك ملون' : 'Colorful Cake', likes: 289, views: 1420, event: language === 'ar' ? 'حفل أطفال' : 'Kids Party', date: '2023-12-22', branch: language === 'ar' ? 'فرع جدة' : 'Jeddah Branch' },
    { id: '10', src: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=600&h=800&fit=crop', category: 'cakes', occasion: 'wedding', title: language === 'ar' ? 'كيك زفاف ذهبي' : 'Golden Wedding Cake', likes: 356, views: 1890, event: language === 'ar' ? 'زفاف فاخر' : 'Luxury Wedding', date: '2023-12-20', branch: language === 'ar' ? 'فرع الرياض' : 'Riyadh Branch' },
    { id: '11', src: 'https://images.unsplash.com/photo-1562777717-dc6984f65a63?w=600&h=600&fit=crop', category: 'cakes', occasion: 'graduation', title: language === 'ar' ? 'كيك تخرج' : 'Graduation Cake', likes: 178, views: 760, event: language === 'ar' ? 'حفل تخرج جامعي' : 'University Graduation', date: '2023-12-18', branch: language === 'ar' ? 'فرع الدمام' : 'Dammam Branch' },
    { id: '12', src: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=600&h=400&fit=crop', category: 'sweets', occasion: 'ramadan', title: language === 'ar' ? 'حلويات رمضان' : 'Ramadan Sweets', likes: 423, views: 2100, event: language === 'ar' ? 'شهر رمضان' : 'Ramadan Season', date: '2023-12-15', branch: language === 'ar' ? 'فرع الرياض' : 'Riyadh Branch' },
    { id: '13', src: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=600&h=600&fit=crop', category: 'sweets', occasion: 'eid', title: language === 'ar' ? 'ماكرون العيد' : 'Eid Macarons', likes: 298, views: 1450, event: language === 'ar' ? 'عيد الفطر' : 'Eid Al-Fitr', date: '2023-12-12', branch: language === 'ar' ? 'فرع جدة' : 'Jeddah Branch' },
    { id: '14', src: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&h=600&fit=crop', category: 'pastries', occasion: 'corporate', title: language === 'ar' ? 'كرواسون ذهبي' : 'Golden Croissant', likes: 187, views: 890, event: language === 'ar' ? 'فطور عمل' : 'Business Breakfast', date: '2023-12-10', branch: language === 'ar' ? 'فرع الرياض' : 'Riyadh Branch' },
    { id: '15', src: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=600&h=600&fit=crop', category: 'sweets', occasion: 'national', title: language === 'ar' ? 'حلويات اليوم الوطني' : 'National Day Sweets', likes: 412, views: 2300, event: language === 'ar' ? 'اليوم الوطني السعودي' : 'Saudi National Day', date: '2023-09-23', branch: language === 'ar' ? 'فرع الرياض' : 'Riyadh Branch' },
    { id: '16', src: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600&h=600&fit=crop', category: 'chocolate', occasion: 'wedding', title: language === 'ar' ? 'شوكولاتة فاخرة' : 'Premium Chocolate', likes: 234, views: 1120, event: language === 'ar' ? 'هدايا زفاف' : 'Wedding Gifts', date: '2023-12-05', branch: language === 'ar' ? 'فرع جدة' : 'Jeddah Branch' },
  ];

  // Filtering logic
  const filteredImages = galleryImages.filter(img => {
    const matchesCategory = selectedCategory === 'all' || img.category === selectedCategory;
    const matchesOccasion = selectedOccasion === 'all' || img.occasion === selectedOccasion;
    const matchesSearch = img.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          img.event.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesOccasion && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'newest') return new Date(b.date).getTime() - new Date(a.date).getTime();
    if (sortBy === 'oldest') return new Date(a.date).getTime() - new Date(b.date).getTime();
    if (sortBy === 'popular') return b.likes - a.likes;
    if (sortBy === 'views') return b.views - a.views;
    return 0;
  });

  const toggleLike = (id: string) => {
    setLikedImages(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const clearFilters = () => {
    setSelectedCategory('all');
    setSelectedOccasion('all');
    setSearchQuery('');
    setSortBy('newest');
  };

  const stats = [
    { value: '500+', label: language === 'ar' ? 'مناسبة ناجحة' : 'Successful Events' },
    { value: '10K+', label: language === 'ar' ? 'عميل سعيد' : 'Happy Customers' },
    { value: '50+', label: language === 'ar' ? 'تصميم حصري' : 'Exclusive Designs' },
    { value: '15+', label: language === 'ar' ? 'سنة خبرة' : 'Years Experience' },
  ];

  const Arrow = language === 'ar' ? ChevronLeft : ChevronRight;

  return (
    <>
      <Helmet>
        <title>{language === 'ar' ? 'معرض الصور | الجودية للحلويات' : 'Gallery | Al-Joudia Sweets'}</title>
        <meta name="description" content={language === 'ar' ? 
          'استعرض أجمل تصاميمنا ومنتجاتنا من المناسبات والأحداث السابقة. كيك أعراس، حلويات مناسبات، وأكثر.' :
          'Browse our most beautiful designs and products from previous events. Wedding cakes, occasion sweets, and more.'
        } />
      </Helmet>
      <div className="min-h-screen bg-background" dir={dir}>
        <Navbar />
        
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/20 py-20 overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-10 start-10 text-8xl">📸</div>
            <div className="absolute bottom-10 end-10 text-8xl">🎂</div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">
              <Camera className="w-3 h-3 me-1" />
              {language === 'ar' ? 'معرض الصور' : 'Photo Gallery'}
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {language === 'ar' ? 'من إبداعاتنا' : 'Our Creations'}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              {language === 'ar' 
                ? 'استعرض أجمل تصاميمنا ومنتجاتنا من المناسبات والأحداث السابقة'
                : 'Browse our most beautiful designs and products from previous events'}
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Breadcrumb */}
        <div className="bg-secondary/20 border-b border-border/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-primary transition-colors">{t('home')}</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground font-medium">{language === 'ar' ? 'المعرض' : 'Gallery'}</span>
            </div>
          </div>
        </div>

        {/* Gallery Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Advanced Filters */}
            <Card className="mb-8 border-border/50">
              <CardContent className="p-4">
                <div className="flex flex-col lg:flex-row gap-4">
                  {/* Search */}
                  <div className="relative flex-1">
                    <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder={language === 'ar' ? 'ابحث في المعرض...' : 'Search gallery...'}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="ps-10"
                    />
                  </div>
                  
                  {/* Occasion Filter */}
                  <Select value={selectedOccasion} onValueChange={setSelectedOccasion}>
                    <SelectTrigger className="w-full lg:w-48">
                      <SelectValue placeholder={language === 'ar' ? 'المناسبة' : 'Occasion'} />
                    </SelectTrigger>
                    <SelectContent>
                      {occasions.map((occasion) => (
                        <SelectItem key={occasion.id} value={occasion.id}>
                          {occasion.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {/* Sort */}
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-full lg:w-48">
                      <SelectValue placeholder={language === 'ar' ? 'ترتيب حسب' : 'Sort by'} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">{language === 'ar' ? 'الأحدث' : 'Newest'}</SelectItem>
                      <SelectItem value="oldest">{language === 'ar' ? 'الأقدم' : 'Oldest'}</SelectItem>
                      <SelectItem value="popular">{language === 'ar' ? 'الأكثر إعجاباً' : 'Most Liked'}</SelectItem>
                      <SelectItem value="views">{language === 'ar' ? 'الأكثر مشاهدة' : 'Most Viewed'}</SelectItem>
                    </SelectContent>
                  </Select>

                  {/* View Mode */}
                  <div className="flex items-center gap-2">
                    <Button
                      variant={viewMode === 'grid' ? 'default' : 'outline'}
                      size="icon"
                      onClick={() => setViewMode('grid')}
                    >
                      <Grid3X3 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant={viewMode === 'masonry' ? 'default' : 'outline'}
                      size="icon"
                      onClick={() => setViewMode('masonry')}
                    >
                      <LayoutGrid className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Clear Filters */}
                  {(selectedCategory !== 'all' || selectedOccasion !== 'all' || searchQuery) && (
                    <Button variant="ghost" onClick={clearFilters} className="gap-2">
                      <X className="w-4 h-4" />
                      {language === 'ar' ? 'مسح' : 'Clear'}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Category Tabs */}
            <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-8">
              <TabsList className="flex flex-wrap justify-center bg-secondary/50 p-1">
                {categories.map((cat) => (
                  <TabsTrigger 
                    key={cat.id} 
                    value={cat.id}
                    className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  >
                    <cat.icon className="w-4 h-4" />
                    {cat.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>

            {/* Results Count */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted-foreground">
                {language === 'ar' ? `${filteredImages.length} صورة` : `${filteredImages.length} images`}
              </p>
            </div>

            {/* Gallery Grid */}
            <div className={viewMode === 'grid' 
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
              : 'columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6'
            }>
              {filteredImages.map((image) => (
                <Dialog key={image.id}>
                  <DialogTrigger asChild>
                    <Card className={`group cursor-pointer overflow-hidden border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl ${viewMode === 'masonry' ? 'break-inside-avoid' : ''}`}>
                      <CardContent className="p-0 relative">
                        <div className={`overflow-hidden ${viewMode === 'grid' ? 'aspect-square' : ''}`}>
                          <img 
                            src={image.src} 
                            alt={image.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                        
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="absolute bottom-0 start-0 end-0 p-4">
                            <h3 className="text-white font-bold text-lg mb-1">{image.title}</h3>
                            <p className="text-white/80 text-sm mb-1">{image.event}</p>
                            <p className="text-white/60 text-xs mb-3">{image.branch}</p>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-4 text-white/80 text-sm">
                                <span className="flex items-center gap-1">
                                  <Heart className={`w-4 h-4 ${likedImages.includes(image.id) ? 'fill-red-500 text-red-500' : ''}`} />
                                  {image.likes + (likedImages.includes(image.id) ? 1 : 0)}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Eye className="w-4 h-4" />
                                  {image.views}
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Button 
                                  size="icon" 
                                  variant="ghost" 
                                  className="text-white hover:bg-white/20 w-8 h-8"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleLike(image.id);
                                  }}
                                >
                                  <Heart className={`w-4 h-4 ${likedImages.includes(image.id) ? 'fill-red-500 text-red-500' : ''}`} />
                                </Button>
                                <Button size="icon" variant="ghost" className="text-white hover:bg-white/20 w-8 h-8">
                                  <Share2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Category Badge */}
                        <Badge className="absolute top-3 start-3 bg-primary/90 text-primary-foreground">
                          {categories.find(c => c.id === image.category)?.name}
                        </Badge>
                        
                        {/* Occasion Badge */}
                        <Badge variant="secondary" className="absolute top-3 end-3">
                          {occasions.find(o => o.id === image.occasion)?.name}
                        </Badge>
                      </CardContent>
                    </Card>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl p-0 overflow-hidden">
                    <img src={image.src} alt={image.title} className="w-full h-auto" />
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold mb-2">{image.title}</h3>
                          <p className="text-muted-foreground mb-1">{image.event}</p>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            {image.date}
                            <span className="mx-2">•</span>
                            {image.branch}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge>{categories.find(c => c.id === image.category)?.name}</Badge>
                          <Badge variant="secondary">{occasions.find(o => o.id === image.occasion)?.name}</Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Button variant="outline" className="gap-2" onClick={() => toggleLike(image.id)}>
                          <Heart className={`w-4 h-4 ${likedImages.includes(image.id) ? 'fill-red-500 text-red-500' : ''}`} />
                          {image.likes + (likedImages.includes(image.id) ? 1 : 0)}
                        </Button>
                        <Button variant="outline" className="gap-2">
                          <Share2 className="w-4 h-4" />
                          {language === 'ar' ? 'مشاركة' : 'Share'}
                        </Button>
                        <Button className="gap-2 ms-auto" asChild>
                          <Link to="/custom-order">
                            <Sparkles className="w-4 h-4" />
                            {language === 'ar' ? 'اطلب مثله' : 'Order Similar'}
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              ))}
            </div>

            {/* No Results */}
            {filteredImages.length === 0 && (
              <div className="text-center py-16">
                <Camera className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {language === 'ar' ? 'لا توجد نتائج' : 'No Results'}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {language === 'ar' ? 'جرب تغيير معايير البحث' : 'Try changing your search criteria'}
                </p>
                <Button variant="outline" onClick={clearFilters}>
                  {language === 'ar' ? 'مسح الفلاتر' : 'Clear Filters'}
                </Button>
              </div>
            )}

            {/* Load More */}
            {filteredImages.length > 0 && (
              <div className="text-center mt-12">
                <Button variant="outline" size="lg" className="gap-2">
                  {language === 'ar' ? 'تحميل المزيد' : 'Load More'}
                  <Arrow className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-primary/10 to-accent/10">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">
              {language === 'ar' ? 'هل أعجبك ما رأيت؟' : 'Like What You See?'}
            </h2>
            <p className="text-muted-foreground mb-8">
              {language === 'ar' 
                ? 'اطلب تصميمك الخاص الآن واجعل مناسبتك لا تُنسى'
                : 'Order your custom design now and make your event unforgettable'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="gap-2">
                <Link to="/custom-order">
                  <Sparkles className="w-4 h-4" />
                  {language === 'ar' ? 'اطلب تصميمك الخاص' : 'Order Custom Design'}
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="gap-2">
                <Link to="/contact">
                  {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default Gallery;
