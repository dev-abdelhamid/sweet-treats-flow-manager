import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, Flame, Crown, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const TrendingProductsSection = () => {
  const { language } = useLanguage();

  const trendingProducts = [
    {
      id: '1',
      name: language === 'ar' ? 'كيك الشوكولاتة الفاخر' : 'Premium Chocolate Cake',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=300&fit=crop',
      price: 150,
      sales: 234,
      badge: 'hot'
    },
    {
      id: '2', 
      name: language === 'ar' ? 'تارت الفراولة' : 'Strawberry Tart',
      image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=300&h=300&fit=crop',
      price: 85,
      sales: 189,
      badge: 'trending'
    },
    {
      id: '3',
      name: language === 'ar' ? 'كب كيك ريد فيلفت' : 'Red Velvet Cupcake',
      image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=300&h=300&fit=crop',
      price: 25,
      sales: 456,
      badge: 'bestseller'
    },
    {
      id: '4',
      name: language === 'ar' ? 'تشيز كيك توت' : 'Berry Cheesecake',
      image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=300&h=300&fit=crop',
      price: 120,
      sales: 178,
      badge: 'new'
    },
  ];

  const getBadgeInfo = (badge: string) => {
    switch (badge) {
      case 'hot':
        return { icon: Flame, text: language === 'ar' ? 'رائج' : 'Hot', color: 'bg-red-500' };
      case 'trending':
        return { icon: TrendingUp, text: language === 'ar' ? 'صاعد' : 'Trending', color: 'bg-blue-500' };
      case 'bestseller':
        return { icon: Crown, text: language === 'ar' ? 'الأكثر مبيعاً' : 'Bestseller', color: 'bg-amber-500' };
      case 'new':
        return { icon: Star, text: language === 'ar' ? 'جديد' : 'New', color: 'bg-green-500' };
      default:
        return { icon: Star, text: '', color: 'bg-primary' };
    }
  };

  return (
    <section className="py-12 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">
              {language === 'ar' ? 'الأكثر طلباً' : 'Most Ordered'}
            </h2>
            <p className="text-sm text-muted-foreground">
              {language === 'ar' ? 'منتجات يحبها عملاؤنا' : 'Products our customers love'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {trendingProducts.map((product, index) => {
            const badgeInfo = getBadgeInfo(product.badge);
            return (
              <Link key={product.id} to={`/products/${product.id}`}>
                <Card className="overflow-hidden hover:shadow-lg transition-all group border-border/50">
                  <div className="relative aspect-square overflow-hidden">
                    <img 
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <Badge className={`absolute top-2 right-2 ${badgeInfo.color} border-0 gap-1`}>
                      <badgeInfo.icon className="w-3 h-3" />
                      {badgeInfo.text}
                    </Badge>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                      <span className="text-white text-xs">
                        {product.sales} {language === 'ar' ? 'طلب' : 'orders'}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-3">
                    <h3 className="font-medium text-foreground text-sm line-clamp-1">{product.name}</h3>
                    <p className="text-primary font-bold mt-1">
                      {product.price} {language === 'ar' ? 'ر.س' : 'SAR'}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrendingProductsSection;