import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, ArrowLeft, ShoppingCart, Star, Heart, Clock, Thermometer, Calendar, Leaf, ChevronLeft, ChevronRight, Minus, Plus, MapPin, Package, CheckCircle } from 'lucide-react';
import { productService } from '@/utils/localStorage';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCartStore } from '@/store/cartStore';
import { useToast } from '@/hooks/use-toast';

// Mock inventory data based on branches
const branchInventory: Record<string, { branchId: string; branchName: string; branchNameEn: string; stock: number }[]> = {
  // This would come from API in real app
};

// Generate mock inventory for products
const generateMockInventory = (productId: string) => {
  const branches = [
    { branchId: '1', branchName: 'الاسياح', branchNameEn: 'Alassiyah' },
    { branchId: '2', branchName: 'رياض الخبراء', branchNameEn: 'Alkabra' },
    { branchId: '3', branchName: 'القوارة', branchNameEn: 'AlQawara' },
    { branchId: '4', branchName: 'المبيعات - بريدة', branchNameEn: 'Sales - Buraidah' },
    { branchId: '5', branchName: 'بريدة الرئيسي', branchNameEn: 'Buraidah Main' },
    { branchId: '6', branchName: 'عنيزة', branchNameEn: 'Unaizah' },
  ];
  
  // Only show branches with stock >= 10
  return branches
    .map(branch => ({
      ...branch,
      stock: Math.floor(Math.random() * 60) + 5,
    }))
    .filter(branch => branch.stock >= 10);
};

const ProductDetails = () => {
  const { id } = useParams();
  const { t, language, dir } = useLanguage();
  const { toast } = useToast();
  const { addItem } = useCartStore();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const products = productService.getAll();
  const product = products.find(p => p.id === id);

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

  // Get branch availability (only branches with stock >= 10)
  const availableBranches = generateMockInventory(product.id);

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

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
      });
    }
    toast({
      title: language === 'ar' ? 'تمت الإضافة للسلة' : 'Added to Cart',
      description: language === 'ar' 
        ? `تم إضافة ${quantity} ${product.name} إلى سلة التسوق`
        : `${quantity} ${product.name} added to your cart`,
    });
  };

  return (
    <div className="min-h-screen bg-background" dir={dir}>
      <Helmet>
        <title>{product.name} | {language === 'ar' ? 'الجودية للحلويات' : 'Al-Joudia Sweets'}</title>
        <meta name="description" content={product.description || (language === 'ar' ? `${product.name} من الجودية للحلويات - أفضل الحلويات في المملكة` : `${product.name} from Al-Joudia Sweets - Best sweets in Saudi Arabia`)} />
      </Helmet>
      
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
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden bg-secondary/20 relative group">
              <img
                src={productImages[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <Badge className="absolute top-4 start-4 bg-primary text-primary-foreground">{t('featured')}</Badge>
              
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
            </div>
            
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
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <Badge variant="outline" className="mb-3 text-primary border-primary/30">{product.category}</Badge>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{product.name}</h1>
              
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <span className="text-muted-foreground">(4.9) - 125 {t('rating')}</span>
              </div>
              
              <p className="text-muted-foreground leading-relaxed">{product.description}</p>
            </div>

            {/* Price & Add to Cart */}
            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-3xl font-bold text-primary">{product.price}</span>
                    <span className="text-lg text-muted-foreground ms-2">{t('sar')}</span>
                  </div>
                  <Badge variant="secondary" className="text-sm">{t('perUnit')} ({product.unit})</Badge>
                </div>
                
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
                  <span className="text-sm text-muted-foreground">
                    {language === 'ar' ? `الإجمالي: ${(product.price * quantity).toFixed(2)} ر.س` : `Total: ${(product.price * quantity).toFixed(2)} SAR`}
                  </span>
                </div>

                <div className="flex gap-3">
                  <Button size="lg" className="flex-1 gap-2" onClick={handleAddToCart}>
                    <ShoppingCart className="w-5 h-5" />
                    {language === 'ar' ? 'أضف للسلة' : 'Add to Cart'}
                  </Button>
                  <Button 
                    size="lg" 
                    variant={isFavorite ? "default" : "outline"}
                    onClick={() => setIsFavorite(!isFavorite)}
                    className="gap-2"
                  >
                    <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Product Info */}
            <Card className="border-border/50">
              <CardHeader>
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

            {/* Branch Availability - Only shows branches with stock >= 10 */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  {language === 'ar' ? 'متوفر في الفروع' : 'Available in Branches'}
                </CardTitle>
                <p className="text-xs text-muted-foreground">
                  {language === 'ar' ? 'يُعرض المنتج فقط في الفروع التي بها مخزون كافي (10+ قطعة)' : 'Product shown only in branches with sufficient stock (10+ units)'}
                </p>
              </CardHeader>
              <CardContent>
                {availableBranches.length > 0 ? (
                  <div className="space-y-3">
                    {availableBranches.map((branch) => (
                      <Link key={branch.branchId} to={`/branches/${branch.branchId}`}>
                        <div className="flex items-center justify-between p-3 bg-secondary/20 rounded-lg hover:bg-secondary/40 transition-colors cursor-pointer">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span className="text-sm font-medium text-foreground">
                              {language === 'ar' ? branch.branchName : branch.branchNameEn}
                            </span>
                          </div>
                          <Badge variant="default" className="text-xs bg-green-500/20 text-green-700 border-green-500/30">
                            <Package className="w-3 h-3 me-1" />
                            {branch.stock} {language === 'ar' ? 'متوفر' : 'available'}
                          </Badge>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4 text-muted-foreground">
                    <Package className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">{language === 'ar' ? 'المنتج متوفر بالمصنع فقط حالياً' : 'Currently available at factory only'}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-foreground mb-8">{t('similarProducts')}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Link key={relatedProduct.id} to={`/products/${relatedProduct.id}`}>
                  <Card className="overflow-hidden border-border/50 hover:shadow-lg hover:border-primary/30 transition-all duration-300 group">
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={relatedProduct.image || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300'}
                        alt={relatedProduct.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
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
  );
};

export default ProductDetails;
