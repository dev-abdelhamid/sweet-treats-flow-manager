import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { 
  Camera, Heart, Eye, Download, Share2, 
  Sparkles, Star, Calendar, Award, ChevronRight,
  Grid3X3, LayoutGrid, Cake, Gift, Users, PartyPopper
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Gallery = () => {
  const { language, dir, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'masonry'>('grid');
  const [likedImages, setLikedImages] = useState<string[]>([]);

  const categories = [
    { id: 'all', name: language === 'ar' ? 'الكل' : 'All', icon: Grid3X3 },
    { id: 'wedding', name: language === 'ar' ? 'أعراس' : 'Weddings', icon: Heart },
    { id: 'birthday', name: language === 'ar' ? 'أعياد ميلاد' : 'Birthdays', icon: Cake },
    { id: 'occasions', name: language === 'ar' ? 'مناسبات' : 'Occasions', icon: PartyPopper },
    { id: 'corporate', name: language === 'ar' ? 'شركات' : 'Corporate', icon: Award },
    { id: 'seasonal', name: language === 'ar' ? 'موسمية' : 'Seasonal', icon: Gift },
  ];

  const galleryImages = [
    { id: '1', src: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=600&fit=crop', category: 'wedding', title: language === 'ar' ? 'كيك زفاف فاخر' : 'Luxury Wedding Cake', likes: 234, views: 1250, event: language === 'ar' ? 'زفاف العائلة المالكية' : 'Royal Family Wedding' },
    { id: '2', src: 'https://images.unsplash.com/photo-1562440499-64c9a111f713?w=600&h=600&fit=crop', category: 'birthday', title: language === 'ar' ? 'كيك عيد ميلاد' : 'Birthday Cake', likes: 189, views: 890, event: language === 'ar' ? 'عيد ميلاد محمد' : 'Mohamed Birthday' },
    { id: '3', src: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600&h=800&fit=crop', category: 'wedding', title: language === 'ar' ? 'كيك أبيض كلاسيكي' : 'Classic White Cake', likes: 312, views: 1680, event: language === 'ar' ? 'حفل زفاف الرياض' : 'Riyadh Wedding' },
    { id: '4', src: 'https://images.unsplash.com/photo-1535141192574-5d4897c12f8f?w=600&h=400&fit=crop', category: 'occasions', title: language === 'ar' ? 'حلويات المناسبات' : 'Occasion Sweets', likes: 156, views: 720, event: language === 'ar' ? 'حفل تخرج' : 'Graduation Party' },
    { id: '5', src: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&h=600&fit=crop', category: 'birthday', title: language === 'ar' ? 'كيك شوكولاتة' : 'Chocolate Cake', likes: 278, views: 1340, event: language === 'ar' ? 'حفل عائلي' : 'Family Party' },
    { id: '6', src: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&h=800&fit=crop', category: 'wedding', title: language === 'ar' ? 'كيك زفاف وردي' : 'Pink Wedding Cake', likes: 198, views: 1090, event: language === 'ar' ? 'زفاف جدة' : 'Jeddah Wedding' },
    { id: '7', src: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600&h=600&fit=crop', category: 'occasions', title: language === 'ar' ? 'كيك مولود' : 'Baby Shower Cake', likes: 245, views: 980, event: language === 'ar' ? 'استقبال مولود' : 'Baby Shower' },
    { id: '8', src: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=600&h=400&fit=crop', category: 'corporate', title: language === 'ar' ? 'كيك شركات' : 'Corporate Cake', likes: 167, views: 650, event: language === 'ar' ? 'افتتاح فرع جديد' : 'New Branch Opening' },
    { id: '9', src: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=600&h=600&fit=crop', category: 'birthday', title: language === 'ar' ? 'كيك ملون' : 'Colorful Cake', likes: 289, views: 1420, event: language === 'ar' ? 'حفل أطفال' : 'Kids Party' },
    { id: '10', src: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=600&h=800&fit=crop', category: 'wedding', title: language === 'ar' ? 'كيك زفاف ذهبي' : 'Golden Wedding Cake', likes: 356, views: 1890, event: language === 'ar' ? 'زفاف فاخر' : 'Luxury Wedding' },
    { id: '11', src: 'https://images.unsplash.com/photo-1562777717-dc6984f65a63?w=600&h=600&fit=crop', category: 'occasions', title: language === 'ar' ? 'كيك تخرج' : 'Graduation Cake', likes: 178, views: 760, event: language === 'ar' ? 'حفل تخرج جامعي' : 'University Graduation' },
    { id: '12', src: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=600&h=400&fit=crop', category: 'seasonal', title: language === 'ar' ? 'حلويات رمضان' : 'Ramadan Sweets', likes: 423, views: 2100, event: language === 'ar' ? 'شهر رمضان' : 'Ramadan Season' },
  ];

  const filteredImages = selectedCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const toggleLike = (id: string) => {
    setLikedImages(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const stats = [
    { value: '500+', label: language === 'ar' ? 'مناسبة ناجحة' : 'Successful Events' },
    { value: '10K+', label: language === 'ar' ? 'عميل سعيد' : 'Happy Customers' },
    { value: '50+', label: language === 'ar' ? 'تصميم حصري' : 'Exclusive Designs' },
    { value: '15+', label: language === 'ar' ? 'سنة خبرة' : 'Years Experience' },
  ];

  return (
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
          {/* Filters */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
            <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full md:w-auto">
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
                          <p className="text-white/80 text-sm mb-3">{image.event}</p>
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
                    </CardContent>
                  </Card>
                </DialogTrigger>
                <DialogContent className="max-w-4xl p-0 overflow-hidden">
                  <img src={image.src} alt={image.title} className="w-full h-auto" />
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{image.title}</h3>
                    <p className="text-muted-foreground mb-4">{image.event}</p>
                    <div className="flex items-center gap-4">
                      <Button variant="outline" className="gap-2">
                        <Heart className="w-4 h-4" />
                        {image.likes}
                      </Button>
                      <Button variant="outline" className="gap-2">
                        <Share2 className="w-4 h-4" />
                        {language === 'ar' ? 'مشاركة' : 'Share'}
                      </Button>
                      <Button className="gap-2 ms-auto">
                        <Sparkles className="w-4 h-4" />
                        {language === 'ar' ? 'اطلب مثله' : 'Order Similar'}
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg" className="gap-2">
              {language === 'ar' ? 'تحميل المزيد' : 'Load More'}
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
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
  );
};

export default Gallery;
