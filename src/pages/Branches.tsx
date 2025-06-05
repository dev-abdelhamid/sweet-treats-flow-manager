
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Phone, Clock, Star, Eye, Navigation } from 'lucide-react';
import { branchService } from '@/utils/localStorage';
import Navbar from '@/components/Navbar';

const Branches = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const branches = branchService.getAll();
  
  const filteredBranches = branches.filter(branch =>
    branch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    branch.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // إضافة بيانات تسويقية للفروع
  const enhancedBranches = filteredBranches.map(branch => ({
    ...branch,
    rating: 4.8,
    reviewCount: Math.floor(Math.random() * 200) + 50,
    specialties: ['كيك الشوكولاتة', 'تارت الفراولة', 'ماكرون فاخر'],
    workingHours: 'السبت - الخميس: 9:00 ص - 11:00 م',
    fridayHours: 'الجمعة: 2:00 م - 11:00 م',
    services: ['توصيل مجاني', 'طلبات مخصصة', 'خدمة المناسبات']
  }));

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl lg:text-5xl font-bold mb-4 lg:mb-6">
            فروعنا في خدمتكم
          </h1>
          <p className="text-lg lg:text-xl text-emerald-100 mb-8 max-w-3xl mx-auto">
            اكتشفوا أقرب فروعنا إليكم واستمتعوا بأجود أنواع الحلويات والكيك الطازج يومياً
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <Button size="lg" className="bg-white text-emerald-700 hover:bg-emerald-50">
              <Navigation className="w-5 h-5 ml-2" />
              أقرب فرع إليك
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-emerald-700">
              <Phone className="w-5 h-5 ml-2" />
              اتصل بنا
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Search Section */}
        <Card className="p-4 lg:p-6 mb-8 border-emerald-200">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="flex-1 w-full">
              <div className="relative">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="ابحث عن فرع أو منطقة..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pr-10 border-emerald-200 focus:border-emerald-400 text-lg"
                />
              </div>
            </div>
            <div className="flex gap-2 w-full lg:w-auto">
              <Button className="bg-emerald-600 hover:bg-emerald-700 flex-1 lg:flex-none">
                البحث
              </Button>
              <Button variant="outline" className="border-emerald-200 text-emerald-700 flex-1 lg:flex-none">
                عرض الخريطة
              </Button>
            </div>
          </div>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8 lg:mb-12">
          <Card className="p-4 lg:p-6 text-center bg-emerald-50 border-emerald-200">
            <div className="text-2xl lg:text-3xl font-bold text-emerald-600 mb-2">
              {branches.length}
            </div>
            <div className="text-sm lg:text-base text-emerald-700">فرع في المملكة</div>
          </Card>
          <Card className="p-4 lg:p-6 text-center bg-orange-50 border-orange-200">
            <div className="text-2xl lg:text-3xl font-bold text-orange-600 mb-2">24/7</div>
            <div className="text-sm lg:text-base text-orange-700">خدمة العملاء</div>
          </Card>
          <Card className="p-4 lg:p-6 text-center bg-green-50 border-green-200">
            <div className="text-2xl lg:text-3xl font-bold text-green-600 mb-2">98%</div>
            <div className="text-sm lg:text-base text-green-700">رضا العملاء</div>
          </Card>
          <Card className="p-4 lg:p-6 text-center bg-blue-50 border-blue-200">
            <div className="text-2xl lg:text-3xl font-bold text-blue-600 mb-2">50+</div>
            <div className="text-sm lg:text-base text-blue-700">نوع حلويات</div>
          </Card>
        </div>

        {/* Branches Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
          {enhancedBranches.map((branch) => (
            <Card key={branch.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 group border-emerald-100">
              <div className="aspect-[16/10] overflow-hidden relative">
                <img
                  src={branch.image || 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=500&h=300&fit=crop'}
                  alt={branch.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-emerald-500 text-white border-0">
                    مفتوح الآن
                  </Badge>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-2 text-white">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{branch.rating}</span>
                    </div>
                    <span className="text-xs text-white/80">
                      ({branch.reviewCount} تقييم)
                    </span>
                  </div>
                </div>
              </div>
              
              <CardContent className="p-4 lg:p-6">
                <h3 className="font-bold text-lg lg:text-xl text-emerald-800 mb-3">
                  {branch.name}
                </h3>
                
                <div className="space-y-3 mb-4">
                  <div className="flex items-start gap-2 text-gray-600">
                    <MapPin className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{branch.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span className="text-sm">{branch.phone}</span>
                  </div>
                  <div className="flex items-start gap-2 text-gray-600">
                    <Clock className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      <div>{branch.workingHours}</div>
                      <div className="text-xs text-gray-500">{branch.fridayHours}</div>
                    </div>
                  </div>
                </div>

                {/* Specialties */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">التخصصات:</h4>
                  <div className="flex flex-wrap gap-1">
                    {branch.specialties.slice(0, 2).map((specialty, index) => (
                      <Badge key={index} variant="outline" className="text-xs border-emerald-200 text-emerald-700">
                        {specialty}
                      </Badge>
                    ))}
                    {branch.specialties.length > 2 && (
                      <Badge variant="outline" className="text-xs border-gray-200 text-gray-600">
                        +{branch.specialties.length - 2} المزيد
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Services */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">الخدمات:</h4>
                  <div className="flex flex-wrap gap-1">
                    {branch.services.map((service, index) => (
                      <Badge key={index} className="text-xs bg-orange-100 text-orange-700 border-0">
                        {service}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Link to={`/branches/${branch.id}`} className="flex-1">
                    <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                      <Eye className="w-4 h-4 ml-2" />
                      زيارة الفرع
                    </Button>
                  </Link>
                  <Button variant="outline" className="border-emerald-200 text-emerald-700 px-3">
                    <Phone className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredBranches.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🏪</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              لا توجد فروع تطابق البحث
            </h3>
            <p className="text-gray-600 mb-6">
              جرب البحث بكلمات أخرى أو اعرض جميع الفروع
            </p>
            <Button 
              onClick={() => setSearchTerm('')}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              عرض جميع الفروع
            </Button>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-16 lg:mt-24">
          <Card className="p-6 lg:p-12 text-center bg-gradient-to-br from-emerald-50 to-orange-50 border-emerald-200">
            <h2 className="text-2xl lg:text-3xl font-bold text-emerald-800 mb-4">
              لم تجد الفرع المناسب؟
            </h2>
            <p className="text-emerald-700 mb-6 max-w-2xl mx-auto">
              نحن نتوسع باستمرار لنصل إليكم في كل مكان. 
              اقترح موقعاً جديداً أو احصل على خدمة التوصيل المجاني
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700">
                اقترح موقع فرع جديد
              </Button>
              <Button size="lg" variant="outline" className="border-emerald-200 text-emerald-700">
                خدمة التوصيل
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Branches;
