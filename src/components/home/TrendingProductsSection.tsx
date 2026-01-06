import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { TrendingUp, Star, Heart, ShoppingCart, Eye, ChevronRight, ChevronLeft, Flame } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';

const TrendingProductsSection = () => {
  const { language } = useLanguage();
  const Arrow = language === 'ar' ? ChevronLeft : ChevronRight;

  const trendingProducts = [
    {
      id: '1',
      name: language === 'ar' ? 'كيك الشوكولاتة الفاخر' : 'Premium Chocolate Cake',
      price: 180,
      oldPrice: 220,
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop',
      rating: 4.9,
      reviews: 234,
      sold: 1250,
      trending: true
    },
    {
      id: '2',
      name: language === 'ar' ? 'تشيز كيك التوت' : 'Berry Cheesecake',
      price: 150,
      oldPrice: null,
      image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=400&fit=crop',
      rating: 4.8,
      reviews: 189,
      sold: 980,
      trending: true
    },
    {
      id: '3',
      name: language === 'ar' ? 'كيك ريد فيلفت' : 'Red Velvet Cake',
      price: 160,
      oldPrice: 200,
      image: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=400&h=400&fit=crop',
      rating: 4.9,
      reviews: 312,
      sold: 1450,
      trending: true
    },
    {
      id: '4',
      name: language === 'ar' ? 'كرواسون بالشوكولاتة' : 'Chocolate Croissant',
      price: 25,
      oldPrice: null,
      image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=400&fit=crop',
      rating: 4.7,
      reviews: 156,
      sold: 2100,
      trending: true
    },
    {
      id: '5',
      name: language === 'ar' ? 'تارت الفواكه' : 'Fruit Tart',
      price: 95,
      oldPrice: 120,
      image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=400&h=400&fit=crop',
      rating: 4.8,
      reviews: 178,
      sold: 890,
      trending: false
    },
    {
      id: '6',
      name: language === 'ar' ? 'ماكرون فرنسي' : 'French Macarons',
      price: 85,
      oldPrice: null,
      image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=400&h=400&fit=crop',
      rating: 4.9,
      reviews: 267,
      sold: 1780,
      trending: true
    },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <Badge className="mb-3 bg-orange-100 text-orange-700 border-orange-200">
              <Flame className="w-3 h-3 ml-1" />
              {language === 'ar' ? 'الأكثر طلباً' : 'Best Sellers'}
            </Badge>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              {language === 'ar' ? 'المنتجات الرائجة' : 'Trending Products'}
            </h2>
            <p className="text-muted-foreground text-sm">
              {language === 'ar' ? 'اكتشف ما يحبه عملاؤنا' : 'Discover what our customers love'}
            </p>
          </div>
          <Link to="/products">
            <Button variant="outline" className="gap-2">
              {language === 'ar' ? 'عرض الكل' : 'View All'}
              <Arrow className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {trendingProducts.map((product, index) => (
            <Card key={product.id} className="group overflow-hidden border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                
                {/* Badges */}
                <div className="absolute top-2 start-2 flex flex-col gap-1">
                  {product.trending && (
                    <Badge className="bg-orange-500 text-white text-xs">
                      <TrendingUp className="w-3 h-3 ml-1" />
                      {language === 'ar' ? 'رائج' : 'Hot'}
                    </Badge>
                  )}
                  {product.oldPrice && (
                    <Badge className="bg-red-500 text-white text-xs">
                      {Math.round((1 - product.price / product.oldPrice) * 100)}%-
                    </Badge>
                  )}
                </div>

                {/* Actions */}
                <div className="absolute top-2 end-2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button size="icon" variant="secondary" className="w-7 h-7">
                    <Heart className="w-3 h-3" />
                  </Button>
                  <Button size="icon" variant="secondary" className="w-7 h-7">
                    <Eye className="w-3 h-3" />
                  </Button>
                </div>

                {/* Quick Add */}
                <div className="absolute bottom-2 start-2 end-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button size="sm" className="w-full text-xs gap-1">
                    <ShoppingCart className="w-3 h-3" />
                    {language === 'ar' ? 'أضف للسلة' : 'Add to Cart'}
                  </Button>
                </div>
              </div>
              
              <CardContent className="p-3">
                <h3 className="font-medium text-foreground text-sm mb-1 line-clamp-1">{product.name}</h3>
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span className="text-xs text-foreground font-medium">{product.rating}</span>
                  <span className="text-xs text-muted-foreground">({product.reviews})</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <span className="text-primary font-bold text-sm">{product.price}</span>
                    {product.oldPrice && (
                      <span className="text-muted-foreground text-xs line-through">{product.oldPrice}</span>
                    )}
                    <span className="text-xs text-muted-foreground">{language === 'ar' ? 'ر.س' : 'SAR'}</span>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  {product.sold}+ {language === 'ar' ? 'مبيع' : 'sold'}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingProductsSection;