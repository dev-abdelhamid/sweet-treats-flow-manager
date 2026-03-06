import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ArrowLeft, ArrowRight, Eye } from 'lucide-react';
import { useWebsiteProducts } from '@/hooks/useStoreProducts';
import { useLanguage } from '@/contexts/LanguageContext';

const FeaturedProducts = () => {
  const { t, language } = useLanguage();
  const products = useWebsiteProducts().slice(0, 4);
  const Arrow = language === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              {t('featuredProducts')}
            </h2>
            <p className="text-sm text-muted-foreground">
              {t('discoverSweets')}
            </p>
          </div>
          <Link to="/products">
            <Button variant="outline" size="sm" className="text-sm">
              {t('viewMore')}
              <Arrow className={`h-4 w-4 ${language === 'ar' ? 'mr-2' : 'ml-2'}`} />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden group hover:shadow-lg transition-all duration-300 border-border/50">
              <div className="aspect-square overflow-hidden relative bg-secondary/20">
                <img
                  src={product.image}
                  alt={language === 'ar' ? product.name : product.nameEn}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                  <Link to={`/products/${product.id}`}>
                    <Button 
                      size="sm"
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs"
                    >
                      <Eye className="w-3 h-3 mr-1" />
                      {t('viewDetails')}
                    </Button>
                  </Link>
                </div>
                <Badge className="absolute top-2 right-2 text-xs bg-primary/90">
                  {product.category}
                </Badge>
                {!product.inStock && (
                  <Badge className="absolute bottom-2 right-2 text-xs bg-destructive">
                    {language === 'ar' ? 'نفذ' : 'Out of stock'}
                  </Badge>
                )}
              </div>
              
              <CardContent className="p-3">
                <h3 className="font-medium text-foreground text-sm mb-1 line-clamp-1">
                  {language === 'ar' ? product.name : product.nameEn}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-primary font-bold text-sm">{product.price} {t('sar')}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
