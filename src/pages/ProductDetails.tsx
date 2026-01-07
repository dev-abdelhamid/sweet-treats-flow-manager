import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowRight, ArrowLeft, ShoppingCart, Star, Heart, Clock, 
  Thermometer, Calendar, Leaf, ChevronLeft, ChevronRight, 
  Minus, Plus, MapPin, Share2, Truck, Award, Gift, 
  MessageCircle, Sparkles
} from 'lucide-react';
import { productService } from '@/utils/localStorage';
import { useLanguage } from '@/contexts/LanguageContext';
import ProductReviews from '@/components/products/ProductReviews';
import NutritionInfo from '@/components/products/NutritionInfo';
import ProductHighlights from '@/components/products/ProductHighlights';

const ProductDetails = () => {
  const { id } = useParams();
  const { t, language, dir } = useLanguage();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const products = productService.getAll();
  const product = products.find(p => p.id === id);

  // صور المنتج (محاكاة معرض الصور)
  const productImages = product ? [
    product.image || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600',
    'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600',
    'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=600',
    'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=600',
  ] : [];

  const ArrowIcon = language === 'ar' ? ArrowRight : ArrowLeft;

  if (!product) {
    return (
      <div className="min-h-screen bg-background" dir={dir}>
        <Navbar />
        <div className="flex items-center justify-center py-32">
          <Card className="p-8 text-center border-border/50">
            <h2 className="text-2xl font-bold text-foreground mb-4">{t('productNotFound')}</h2>
            <Link to="/products">
              <Button className="gap-2">
                <ArrowIcon className="w-4 h-4" />
                {t('backToProducts')}
              </Button>
            </Link>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  const relatedProducts = products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4);

  const productInfo = language === 'ar' ? [
    { icon: Clock, label: 'وقت التحضير', value: '2-3 ساعات' },
    { icon: Calendar, label: 'مدة الصلاحية', value: '3 أيام' },
    { icon: Thermometer, label: 'درجة الحرارة', value: 'حفظ بارد' },
    { icon: Leaf, label: 'المكونات', value: 'طبيعية 100%' },
  ] : [
    { icon: Clock, label: 'Prep Time', value: '2-3 hours' },
    { icon: Calendar, label: 'Shelf Life', value: '3 days' },
    { icon: Thermometer, label: 'Temperature', value: 'Cold Storage' },
    { icon: Leaf, label: 'Ingredients', value: '100% Natural' },
  ];

  // فروع متاحة للمنتج (محاكاة)
  const availableBranches = [
    { id: '1', name: language === 'ar' ? 'فرع الرياض - العليا' : 'Riyadh - Olaya', stock: 25 },
    { id: '2', name: language === 'ar' ? 'فرع جدة - الكورنيش' : 'Jeddah - Corniche', stock: 18 },
    { id: '3', name: language === 'ar' ? 'فرع الدمام - الفيصلية' : 'Dammam - Faisaliah', stock: 12 },
  ];

  const features = language === 'ar' ? [
    { icon: Award, text: 'أفضل جودة مضمونة' },
    { icon: Truck, text: 'توصيل سريع لكل المملكة' },
    { icon: Gift, text: 'تغليف هدايا مجاني' },
  ] : [
    { icon: Award, text: 'Best Quality Guaranteed' },
    { icon: Truck, text: 'Fast Delivery All KSA' },
    { icon: Gift, text: 'Free Gift Wrapping' },
  ];

  // JSON-LD Schema for Product (SEO)
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "description": product.description,
    "image": productImages[0],
    "brand": {
      "@type": "Brand",
      "name": "Al-Joudia"
    },
    "offers": {
      "@type": "Offer",
      "priceCurrency": "SAR",
      "price": product.price,
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "name": "Al-Joudia Sweets"
      }
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "125"
    }
  };

  return (
    <>
      <Helmet>
        <title>{product.name} | {language === 'ar' ? 'الجودية للحلويات' : 'Al-Joudia Sweets'}</title>
        <meta name="description" content={product.description} />
        <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
      </Helmet>
      <div className="min-h-screen bg-background" dir={dir}>
        <Navbar />
        
        {/* Breadcrumb */}
        <div className="bg-secondary/20 border-b border-border/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-primary transition-colors">{t('home')}</Link>
              <ChevronRight className="w-4 h-4" />
              <Link to="/products" className="hover:text-primary transition-colors">{t('products')}</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground font-medium">{product.name}</span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* معرض الصور */}
            <div className="space-y-4">
              <div className="aspect-square rounded-2xl overflow-hidden bg-secondary/20 relative group">
                <img
                  src={productImages[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <Badge className="absolute top-4 start-4 bg-primary text-primary-foreground">{t('featured')}</Badge>
                
                {/* Share & Favorite Buttons */}
                <div className="absolute top-4 end-4 flex gap-2">
                  <Button 
                    size="icon" 
                    variant="secondary" 
                    className="w-10 h-10 rounded-full bg-background/80"
                    onClick={() => setIsFavorite(!isFavorite)}
                  >
                    <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
                  </Button>
                  <Button size="icon" variant="secondary" className="w-10 h-10 rounded-full bg-background/80">
                    <Share2 className="w-5 h-5" />
                  </Button>
                </div>
                
                {/* Navigation Arrows */}
                <button 
                  onClick={() => setSelectedImage(prev => prev === 0 ? productImages.length - 1 : prev - 1)}
                  className="absolute start-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setSelectedImage(prev => prev === productImages.length - 1 ? 0 : prev + 1)}
                  className="absolute end-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Discount Badge */}
                <Badge className="absolute bottom-4 start-4 bg-red-500 text-white gap-1">
                  <Sparkles className="w-3 h-3" />
                  {language === 'ar' ? 'خصم 20%' : '20% OFF'}
                </Badge>
              </div>
              
              {/* Thumbnails */}
              <div className="grid grid-cols-4 gap-3">
                {productImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImage === i ? 'border-primary shadow-lg' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>

              {/* Trust Features */}
              <div className="flex flex-wrap gap-3 mt-4">
                {features.map((feature, index) => (
                  <Badge key={index} variant="outline" className="gap-2 py-2 px-4">
                    <feature.icon className="w-4 h-4 text-primary" />
                    {feature.text}
                  </Badge>
                ))}
              </div>
            </div>

            {/* تفاصيل المنتج */}
            <div className="space-y-6">
              <div>
                <Badge variant="outline" className="mb-3 text-primary border-primary/30">{product.category}</Badge>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{product.name}</h1>
                
                {/* Rating */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <span className="text-muted-foreground">(4.9) - 125 {t('rating')}</span>
                  <Button variant="link" size="sm" className="text-primary p-0 h-auto">
                    <MessageCircle className="w-4 h-4 me-1" />
                    {language === 'ar' ? 'اكتب تقييم' : 'Write Review'}
                  </Button>
                </div>
                
                <p className="text-muted-foreground leading-relaxed text-lg">{product.description}</p>
              </div>

              {/* Price & Quantity */}
              <Card className="border-primary/20 bg-gradient-to-r from-primary/5 to-accent/5">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-3xl font-bold text-primary">{product.price}</span>
                        <span className="text-lg text-muted-foreground">{t('sar')}</span>
                        <span className="text-lg text-muted-foreground line-through ms-2">
                          {Math.round(product.price * 1.2)}
                        </span>
                      </div>
                      <Badge variant="secondary" className="mt-1 text-xs">
                        {language === 'ar' ? 'وفر 20%' : 'Save 20%'}
                      </Badge>
                    </div>
                    <Badge variant="secondary" className="text-sm">{t('perUnit')} ({product.unit})</Badge>
                  </div>
                  
                  {/* Quantity Selector */}
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-sm font-medium text-foreground">{language === 'ar' ? 'الكمية:' : 'Quantity:'}</span>
                    <div className="flex items-center border border-border rounded-lg">
                      <button 
                        onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                        className="w-10 h-10 flex items-center justify-center hover:bg-secondary/50 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-12 text-center font-medium">{quantity}</span>
                      <button 
                        onClick={() => setQuantity(prev => prev + 1)}
                        className="w-10 h-10 flex items-center justify-center hover:bg-secondary/50 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="text-sm text-primary font-bold">
                      {language === 'ar' ? `الإجمالي: ${(product.price * quantity).toFixed(2)} ر.س` : `Total: ${(product.price * quantity).toFixed(2)} SAR`}
                    </span>
                  </div>

                  <div className="flex gap-3">
                    <Button size="lg" className="flex-1 gap-2">
                      <ShoppingCart className="w-5 h-5" />
                      {t('orderProduct')}
                    </Button>
                    <Link to="/custom-cake">
                      <Button size="lg" variant="outline" className="gap-2">
                        <Gift className="w-5 h-5" />
                        {language === 'ar' ? 'تخصيص' : 'Customize'}
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>

              {/* Product Info */}
              <Card className="border-border/50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{t('productInfo')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {productInfo.map((info, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-secondary/20 rounded-lg">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <info.icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">{info.label}</p>
                          <p className="text-sm font-medium text-foreground">{info.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Available in Branches */}
              <Card className="border-border/50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    {language === 'ar' ? 'متوفر في الفروع' : 'Available in Branches'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {availableBranches.map((branch) => (
                      <Link 
                        key={branch.id} 
                        to={`/branches/${branch.id}`}
                        className="flex items-center justify-between p-3 bg-secondary/20 rounded-lg hover:bg-secondary/30 transition-colors"
                      >
                        <span className="text-sm font-medium text-foreground">{branch.name}</span>
                        <Badge variant={branch.stock > 10 ? "default" : "secondary"} className="text-xs">
                          {branch.stock} {language === 'ar' ? 'متوفر' : 'available'}
                        </Badge>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Product Highlights */}
          <div className="mt-12">
            <ProductHighlights category={product.category} />
          </div>

          {/* Tabs for Reviews and Nutrition */}
          <div className="mt-12">
            <Tabs defaultValue="reviews" className="w-full">
              <TabsList className="grid w-full grid-cols-2 lg:w-96">
                <TabsTrigger value="reviews" className="gap-2">
                  <MessageCircle className="w-4 h-4" />
                  {language === 'ar' ? 'التقييمات' : 'Reviews'}
                </TabsTrigger>
                <TabsTrigger value="info" className="gap-2">
                  <Leaf className="w-4 h-4" />
                  {language === 'ar' ? 'معلومات المنتج' : 'Product Info'}
                </TabsTrigger>
              </TabsList>
              <TabsContent value="reviews" className="mt-6">
                <ProductReviews />
              </TabsContent>
              <TabsContent value="info" className="mt-6">
                <NutritionInfo productCategory={product.category} />
              </TabsContent>
            </Tabs>
          </div>

          {/* منتجات مشابهة */}
          {relatedProducts.length > 0 && (
            <div className="mt-16">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-foreground">{t('similarProducts')}</h2>
                <Link to="/products">
                  <Button variant="ghost" className="gap-2">
                    {language === 'ar' ? 'عرض الكل' : 'View All'}
                    <ArrowIcon className="w-4 h-4 rotate-180" />
                  </Button>
                </Link>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {relatedProducts.map((relatedProduct) => (
                  <Link key={relatedProduct.id} to={`/products/${relatedProduct.id}`}>
                    <Card className="overflow-hidden border-border/50 hover:shadow-lg hover:border-primary/30 transition-all duration-300 group">
                      <div className="aspect-square overflow-hidden relative">
                        <img
                          src={relatedProduct.image || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300'}
                          alt={relatedProduct.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-foreground mb-2 line-clamp-1">{relatedProduct.name}</h3>
                        <div className="flex items-center justify-between">
                          <span className="text-primary font-bold">{relatedProduct.price} {t('sar')}</span>
                          <Button size="sm" variant="ghost" className="text-xs">
                            {t('viewDetails')}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        <Footer />
      </div>
    </>
  );
};

export default ProductDetails;
