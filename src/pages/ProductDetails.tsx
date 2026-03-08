import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, ArrowLeft, ShoppingCart, Star, Heart, Clock, Calendar, ChevronLeft, ChevronRight, Minus, Plus, MapPin, Package, CheckCircle, Store, Globe, Truck } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCartStore } from '@/store/cartStore';
import { useToast } from '@/hooks/use-toast';
import { useAljoudiaStore } from '@/store/aljoudiaStore';
import { initialDepartments } from '@/data/departments';

const ProductDetails = () => {
  const { id } = useParams();
  const { t, language, dir } = useLanguage();
  const { toast } = useToast();
  const { addItem } = useCartStore();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const products = useAljoudiaStore(s => s.products);
  const factoryInventory = useAljoudiaStore(s => s.factoryInventory);
  const branchInventory = useAljoudiaStore(s => s.branchInventory);
  const branches = useAljoudiaStore(s => s.branches);
  const departments = useAljoudiaStore(s => s.departments);

  const product = products.find(p => p.id === id);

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

  const factoryStock = factoryInventory.find(fi => fi.productId === product.id)?.quantity ?? 0;

  // Get real branch availability
  const availableBranches = branches
    .filter(b => b.isActive)
    .map(branch => {
      const inv = branchInventory.find(bi => bi.branchId === branch.id && bi.productId === product.id);
      return {
        branchId: branch.id,
        branchName: branch.name,
        stock: inv?.quantity ?? 0,
      };
    })
    .filter(b => b.stock >= 10);

  const dept = initialDepartments.find(d => d.id === product.departmentId);
  const deptName = language === 'ar' ? dept?.name : dept?.nameEn;

  const productImages = [
    product.image || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600',
  ];

  const relatedProducts = products
    .filter(p => p.id !== product.id && p.departmentId === product.departmentId && p.isActive)
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.departmentId || '',
      });
    }
    toast({
      title: language === 'ar' ? 'تمت الإضافة للسلة' : 'Added to Cart',
      description: language === 'ar'
        ? `تم إضافة ${quantity} ${product.name} إلى سلة التسوق`
        : `${quantity} ${product.name} added to your cart`,
    });
  };

  const unitLabel = product.unit || (language === 'ar' ? 'قطعة' : 'Piece');

  // Allow decimal for kg
  const isKg = product.unit === 'كيلو' || product.unitEn === 'Kilo';
  const step = isKg ? 0.25 : 1;
  const minQty = isKg ? 0.25 : 1;

  return (
    <div className="min-h-screen bg-background" dir={dir}>
      <Helmet>
        <title>{product.name} | {language === 'ar' ? 'الجودية للحلويات' : 'Al-Joudia Sweets'}</title>
        <meta name="description" content={product.description || ''} />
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
            {deptName && (
              <>
                <span className="text-muted-foreground">{deptName}</span>
                <ChevronRight className="w-4 h-4" />
              </>
            )}
            <span className="text-foreground font-medium">{language === 'ar' ? product.name : (product.nameEn || product.name)}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Image */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden bg-secondary/20 relative group">
              <img
                src={productImages[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {!product.isActive && (
                <Badge className="absolute top-4 start-4 bg-destructive text-destructive-foreground">
                  {language === 'ar' ? 'متوقف' : 'Inactive'}
                </Badge>
              )}
              {product.code && (
                <Badge className="absolute top-4 end-4 bg-primary/80 text-primary-foreground">
                  {product.code}
                </Badge>
              )}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              {deptName && (
                <Badge variant="outline" className="mb-3 text-primary border-primary/30">{deptName}</Badge>
              )}
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                {language === 'ar' ? product.name : (product.nameEn || product.name)}
              </h1>
              {product.code && (
                <p className="text-sm text-muted-foreground mb-3">
                  {language === 'ar' ? 'كود المنتج:' : 'Code:'} {product.code}
                </p>
              )}

              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <span className="text-muted-foreground">(4.9)</span>
              </div>

              <p className="text-muted-foreground leading-relaxed">
                {language === 'ar' ? product.description : (product.descriptionEn || product.description)}
              </p>
            </div>

            {/* Pricing */}
            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-3 bg-primary/5 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">{language === 'ar' ? 'سعر التجزئة' : 'Retail'}</p>
                    <span className="text-xl font-bold text-primary">{product.price}</span>
                    <span className="text-xs text-muted-foreground ms-1">{t('sar')}</span>
                  </div>
                  {product.priceInternal && (
                    <div className="text-center p-3 bg-secondary/30 rounded-lg">
                      <p className="text-xs text-muted-foreground mb-1">{language === 'ar' ? 'سعر الفرع' : 'Branch'}</p>
                      <span className="text-xl font-bold text-foreground">{product.priceInternal}</span>
                      <span className="text-xs text-muted-foreground ms-1">{t('sar')}</span>
                    </div>
                  )}
                  {product.priceWholesale && (
                    <div className="text-center p-3 bg-secondary/30 rounded-lg">
                      <p className="text-xs text-muted-foreground mb-1">{language === 'ar' ? 'سعر الجملة' : 'Wholesale'}</p>
                      <span className="text-xl font-bold text-foreground">{product.priceWholesale}</span>
                      <span className="text-xs text-muted-foreground ms-1">{t('sar')}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <Badge variant="secondary">{unitLabel}</Badge>
                  {isKg && (
                    <span className="text-xs text-muted-foreground">
                      {language === 'ar' ? '(يدعم الكسور: 0.25, 0.5, 0.75)' : '(supports fractions: 0.25, 0.5, 0.75)'}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <span className="text-sm font-medium text-foreground">{language === 'ar' ? 'الكمية:' : 'Quantity:'}</span>
                  <div className="flex items-center border border-border rounded-lg">
                    <button
                      onClick={() => setQuantity(prev => Math.max(minQty, +(prev - step).toFixed(2)))}
                      className="w-10 h-10 flex items-center justify-center hover:bg-secondary/50 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-14 text-center font-medium">{quantity}</span>
                    <button
                      onClick={() => setQuantity(prev => +(prev + step).toFixed(2))}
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
                  <Button size="lg" className="flex-1 gap-2" onClick={handleAddToCart} disabled={!product.isActive}>
                    <ShoppingCart className="w-5 h-5" />
                    {language === 'ar' ? 'أضف للسلة' : 'Add to Cart'}
                  </Button>
                  <Button
                    size="lg"
                    variant={isFavorite ? "default" : "outline"}
                    onClick={() => setIsFavorite(!isFavorite)}
                  >
                    <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Product Info */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">{language === 'ar' ? 'معلومات المنتج' : 'Product Info'}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-3 bg-secondary/20 rounded-lg">
                    <Clock className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">{language === 'ar' ? 'وقت التحضير' : 'Prep Time'}</p>
                      <p className="text-sm font-medium">{product.preparationTime ? `${product.preparationTime} ${language === 'ar' ? 'دقيقة' : 'min'}` : '-'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-secondary/20 rounded-lg">
                    <Calendar className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">{language === 'ar' ? 'مدة الصلاحية' : 'Shelf Life'}</p>
                      <p className="text-sm font-medium">{product.expiryDays ? `${product.expiryDays} ${language === 'ar' ? 'يوم' : 'days'}` : '-'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-secondary/20 rounded-lg">
                    <Package className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">{language === 'ar' ? 'مخزون المصنع' : 'Factory Stock'}</p>
                      <p className="text-sm font-medium">{factoryStock} {unitLabel}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-secondary/20 rounded-lg">
                    <Store className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">{language === 'ar' ? 'الحالة' : 'Status'}</p>
                      <p className={`text-sm font-medium ${product.isActive ? 'text-green-600' : 'text-red-500'}`}>
                        {product.isActive ? (language === 'ar' ? 'مفعّل' : 'Active') : (language === 'ar' ? 'متوقف' : 'Inactive')}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Channel Availability */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Globe className="w-5 h-5 text-primary" />
                  {language === 'ar' ? 'قنوات البيع' : 'Sales Channels'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-3">
                  <Badge variant={product.availableForWebsite ? "default" : "secondary"} className={product.availableForWebsite ? 'bg-green-500/20 text-green-700 border-green-500/30' : ''}>
                    <Globe className="w-3 h-3 me-1" />
                    {language === 'ar' ? 'الموقع' : 'Website'}
                  </Badge>
                  <Badge variant={product.availableForBranches ? "default" : "secondary"} className={product.availableForBranches ? 'bg-blue-500/20 text-blue-700 border-blue-500/30' : ''}>
                    <Store className="w-3 h-3 me-1" />
                    {language === 'ar' ? 'الفروع' : 'Branches'}
                  </Badge>
                  <Badge variant={product.availableForWholesale ? "default" : "secondary"} className={product.availableForWholesale ? 'bg-amber-500/20 text-amber-700 border-amber-500/30' : ''}>
                    <Truck className="w-3 h-3 me-1" />
                    {language === 'ar' ? 'الجملة' : 'Wholesale'}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Branch Availability */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  {language === 'ar' ? 'متوفر في الفروع' : 'Available in Branches'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {availableBranches.length > 0 ? (
                  <div className="space-y-3">
                    {availableBranches.map((branch) => (
                      <Link key={branch.branchId} to={`/branches/${branch.branchId}`}>
                        <div className="flex items-center justify-between p-3 bg-secondary/20 rounded-lg hover:bg-secondary/40 transition-colors cursor-pointer">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span className="text-sm font-medium text-foreground">{branch.branchName}</span>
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
            <h2 className="text-2xl font-bold text-foreground mb-8">
              {language === 'ar' ? 'منتجات مشابهة' : 'Similar Products'}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((rp) => (
                <Link key={rp.id} to={`/products/${rp.id}`}>
                  <Card className="overflow-hidden border-border/50 hover:shadow-lg transition-all duration-300 group">
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={rp.image || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300'}
                        alt={rp.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-foreground mb-2 line-clamp-1">
                        {language === 'ar' ? rp.name : (rp.nameEn || rp.name)}
                      </h3>
                      <div className="flex items-center justify-between">
                        <span className="text-primary font-bold">{rp.price} {t('sar')}</span>
                        <Badge variant="outline" className="text-xs">{rp.unit || 'قطعة'}</Badge>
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
