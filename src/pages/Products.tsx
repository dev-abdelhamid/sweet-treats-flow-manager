
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, Plus, Eye } from 'lucide-react';
import { productService } from '@/utils/localStorage';
import Navbar from '@/components/Navbar';

const Products = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  
  const products = productService.getAll();
  
  const categories = [...new Set(products.map(p => p.category))];
  
  const filteredProducts = products
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />
      
      {/* Header */}
      <div className="bg-emerald-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">منتجاتنا الفاخرة</h1>
          <p className="text-xl text-emerald-100">اكتشف أجود أنواع الحلويات والكيك والتارت</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* أدوات التصفية */}
        <Card className="p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="البحث عن منتج..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pr-10 border-emerald-200 focus:border-emerald-400"
                />
              </div>
            </div>
            
            <div className="flex gap-4">
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-48 border-emerald-200">
                  <Filter className="w-4 h-4 ml-2" />
                  <SelectValue placeholder="الفئة" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">جميع الفئات</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48 border-emerald-200">
                  <SelectValue placeholder="ترتيب حسب" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">الاسم</SelectItem>
                  <SelectItem value="price-low">السعر (من الأقل)</SelectItem>
                  <SelectItem value="price-high">السعر (من الأعلى)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* إحصائيات المنتجات */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-gray-600">
            عرض {filteredProducts.length} من {products.length} منتج
          </div>
          <Button className="bg-emerald-600 hover:bg-emerald-700">
            <Plus className="w-4 h-4 ml-2" />
            إضافة منتج جديد
          </Button>
        </div>

        {/* شبكة المنتجات */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-all duration-300 group">
              <div className="aspect-square overflow-hidden relative">
                <img
                  src={product.image || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400'}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                  <Link to={`/products/${product.id}`}>
                    <Button className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white text-gray-900 hover:bg-gray-100">
                      <Eye className="w-4 h-4 ml-2" />
                      عرض التفاصيل
                    </Button>
                  </Link>
                </div>
                <Badge className="absolute top-3 right-3 bg-emerald-500 text-white">
                  {product.category}
                </Badge>
              </div>
              
              <CardContent className="p-4">
                <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {product.description || 'وصف المنتج غير متوفر'}
                </p>
                
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xl font-bold text-emerald-600">{product.price} ر.س</span>
                    <span className="text-gray-500 text-sm block">{product.unit}</span>
                  </div>
                  
                  <div className="flex gap-2">
                    <Link to={`/products/${product.id}`}>
                      <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Button size="sm" variant="outline" className="border-emerald-200 text-emerald-700">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* رسالة عدم وجود منتجات */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">لا توجد منتجات</h3>
            <p className="text-gray-600 mb-6">لم يتم العثور على منتجات تطابق البحث الحالي</p>
            <Button 
              onClick={() => {
                setSearchTerm('');
                setCategoryFilter('all');
              }}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              إعادة تعيين البحث
            </Button>
          </div>
        )}

        {/* منتجات مميزة */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">منتجات مميزة</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.slice(0, 3).map((product) => (
              <Card key={product.id} className="overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={product.image || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400'}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform"
                  />
                </div>
                <CardContent className="p-6">
                  <Badge className="bg-yellow-100 text-yellow-800 mb-3">مميز</Badge>
                  <h3 className="font-bold text-xl text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {product.description || 'منتج مميز من أجود المواد الطبيعية'}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-emerald-600">{product.price} ر.س</span>
                    <Link to={`/products/${product.id}`}>
                      <Button className="bg-emerald-500 hover:bg-emerald-600">
                        اطلب الآن
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
