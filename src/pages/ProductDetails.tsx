
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, ShoppingCart, Star } from 'lucide-react';
import { productService } from '@/utils/localStorage';

const ProductDetails = () => {
  const { id } = useParams();
  const products = productService.getAll();
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">المنتج غير موجود</h2>
          <Link to="/products">
            <Button className="bg-emerald-500 hover:bg-emerald-600">
              العودة للمنتجات
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-4">
              <Link to="/products">
                <Button variant="outline" size="sm" className="border-emerald-200">
                  <ArrowRight className="w-4 h-4 ml-2" />
                  العودة للمنتجات
                </Button>
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">تفاصيل المنتج</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* صورة المنتج */}
          <div className="space-y-4">
            <div className="aspect-square rounded-xl overflow-hidden bg-white shadow-lg">
              <img
                src={product.image || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600'}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="aspect-square rounded-lg overflow-hidden bg-white shadow-md">
                  <img
                    src={product.image || `https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200&q=${80 + i}`}
                    alt={`${product.name} ${i}`}
                    className="w-full h-full object-cover opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* تفاصيل المنتج */}
          <div className="space-y-6">
            <div>
              <Badge className="bg-emerald-100 text-emerald-800 mb-4">{product.category}</Badge>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <span className="text-gray-600">(4.9) - 125 تقييم</span>
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>
            </div>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-emerald-600">{product.price} ر.س</span>
                  <span className="text-gray-600">للوحدة ({product.unit})</span>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">الوحدة</span>
                    <span className="font-medium">{product.unit}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">الفئة</span>
                    <span className="font-medium">{product.category}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">التوفر</span>
                    <Badge className="bg-green-100 text-green-800">متوفر</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3">
                <ShoppingCart className="w-5 h-5 ml-2" />
                طلب المنتج
              </Button>
              <Button variant="outline" className="w-full border-emerald-200 text-emerald-700 hover:bg-emerald-50">
                إضافة للمفضلة
              </Button>
            </div>

            {/* معلومات إضافية */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">معلومات المنتج</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600 block">وقت التحضير</span>
                    <span className="font-medium">2-3 ساعات</span>
                  </div>
                  <div>
                    <span className="text-gray-600 block">مدة الصلاحية</span>
                    <span className="font-medium">3 أيام</span>
                  </div>
                  <div>
                    <span className="text-gray-600 block">درجة الحرارة</span>
                    <span className="font-medium">حفظ بارد</span>
                  </div>
                  <div>
                    <span className="text-gray-600 block">المكونات</span>
                    <span className="font-medium">طبيعية 100%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* منتجات مشابهة */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">منتجات مشابهة</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 3).map((relatedProduct) => (
              <Card key={relatedProduct.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={relatedProduct.image || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300'}
                    alt={relatedProduct.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform"
                  />
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">{relatedProduct.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-600 font-bold">{relatedProduct.price} ر.س</span>
                    <Link to={`/products/${relatedProduct.id}`}>
                      <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600">
                        عرض التفاصيل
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

export default ProductDetails;
