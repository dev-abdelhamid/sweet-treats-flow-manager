import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, Eye } from 'lucide-react';
import { useWebsiteProducts } from '@/hooks/useStoreProducts';
import { productCategories } from '@/data/products';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import TrendingProductsSection from '@/components/products/TrendingProductsSection';
import CategoriesSection from '@/components/products/CategoriesSection';
import ChefSpecialsSection from '@/components/products/ChefSpecialsSection';
import SeasonalProductsSection from '@/components/products/SeasonalProductsSection';
import ProductComparisonSection from '@/components/products/ProductComparisonSection';

const Products = () => {
  const { t, language, dir } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  
  // Now using store-linked products filtered for website visibility
  const products = useWebsiteProducts();
  
  const filteredProducts = products
    .filter(product => {
      const name = language === 'ar' ? product.name : product.nameEn;
      const matchesSearch = name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low': return a.price - b.price;
        case 'price-high': return b.price - a.price;
        default: return a.name.localeCompare(b.name);
      }
    });

  return (
    <>
      <Helmet>
        <title>{language === 'ar' ? 'منتجاتنا | الجودية للحلويات' : 'Our Products | Al-Joudia Sweets'}</title>
        <meta name="description" content={language === 'ar' ? 
          'تصفح مجموعتنا الواسعة من الحلويات الفاخرة. كيك، بسكويت، شوكولاتة، وحلويات عربية أصيلة.' :
          'Browse our wide collection of premium sweets. Cakes, cookies, chocolate, and authentic Arabic sweets.'
        } />
      </Helmet>
      <div className="min-h-screen bg-background" dir={dir}>
        <Navbar />
        
        {/* Header */}
        <div className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-2xl md:text-4xl font-bold text-foreground mb-3">{t('premiumProducts')}</h1>
            <p className="text-sm md:text-base text-muted-foreground">{t('discoverSweets')}</p>
          </div>
        </div>

        <CategoriesSection />
        <TrendingProductsSection />
        <ChefSpecialsSection />
        <SeasonalProductsSection />
        <ProductComparisonSection />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {/* Filters */}
        <Card className="p-4 mb-6 border-border/50">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder={t('searchProduct')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-9 text-sm"
              />
            </div>
            <div className="flex gap-2">
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-36 text-sm">
                  <Filter className="w-3 h-3 ml-1" />
                  <SelectValue placeholder={t('allCategories')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('allCategories')}</SelectItem>
                  {productCategories.map(cat => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {language === 'ar' ? cat.name : cat.nameEn}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-36 text-sm">
                  <SelectValue placeholder={t('sortBy')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">{t('name')}</SelectItem>
                  <SelectItem value="price-low">{t('priceLow')}</SelectItem>
                  <SelectItem value="price-high">{t('priceHigh')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        <div className="text-xs text-muted-foreground mb-4">
          {t('showing')} {filteredProducts.length} {t('of')} {products.length} {t('productWord')}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden group hover:shadow-lg transition-all border-border/50">
              <div className="aspect-square overflow-hidden relative bg-secondary/20">
                <img
                  src={product.image}
                  alt={language === 'ar' ? product.name : product.nameEn}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center">
                  <Link to={`/products/${product.id}`}>
                    <Button size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity text-xs">
                      <Eye className="w-3 h-3 mr-1" />
                      {t('viewDetails')}
                    </Button>
                  </Link>
                </div>
                <Badge className="absolute top-2 right-2 text-xs bg-primary/90">
                  {language === 'ar' 
                    ? productCategories.find(c => c.id === product.category)?.name || product.category
                    : productCategories.find(c => c.id === product.category)?.nameEn || product.category
                  }
                </Badge>
                {!product.inStock && (
                  <Badge className="absolute bottom-2 right-2 text-xs bg-destructive">
                    {language === 'ar' ? 'نفذ المخزون' : 'Out of stock'}
                  </Badge>
                )}
              </div>
              <CardContent className="p-3">
                <h3 className="font-medium text-foreground text-sm mb-1 line-clamp-1">
                  {language === 'ar' ? product.name : product.nameEn}
                </h3>
                <p className="text-muted-foreground text-xs mb-2 line-clamp-1">
                  {language === 'ar' ? product.description : product.descriptionEn}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-primary font-bold text-sm">{product.price} {t('sar')}</span>
                  <Link to={`/products/${product.id}`}>
                    <Button size="sm" variant="outline" className="h-7 text-xs px-2">
                      <Eye className="w-3 h-3" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-4xl mb-3">🔍</div>
            <h3 className="text-lg font-semibold text-foreground mb-1">{t('noProducts')}</h3>
            <p className="text-muted-foreground text-sm mb-4">{t('noProductsDesc')}</p>
            <Button onClick={() => { setSearchTerm(''); setCategoryFilter('all'); }} size="sm">
              {t('resetSearch')}
            </Button>
          </div>
          )}
        </div>
        
        <Footer />
      </div>
    </>
  );
};

export default Products;
