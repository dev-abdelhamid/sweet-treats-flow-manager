
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Phone, User, Eye, Plus } from 'lucide-react';
import { branchService } from '@/utils/localStorage';
import Navbar from '@/components/Navbar';

const Branches = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const branches = branchService.getAll();
  
  const filteredBranches = branches.filter(branch =>
    branch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    branch.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />
      
      {/* Header */}
      <div className="bg-emerald-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">فروعنا المنتشرة</h1>
          <p className="text-xl text-emerald-100">اكتشف أقرب فرع إليك واستمتع بأجود الحلويات</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* أدوات البحث */}
        <Card className="p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="البحث عن فرع أو موقع..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pr-10 border-emerald-200 focus:border-emerald-400"
                />
              </div>
            </div>
            
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <Plus className="w-4 h-4 ml-2" />
              إضافة فرع جديد
            </Button>
          </div>
        </Card>

        {/* إحصائيات الفروع */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 text-center">
            <div className="text-3xl font-bold text-emerald-600">{branches.length}</div>
            <div className="text-gray-600">إجمالي الفروع</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-3xl font-bold text-green-600">
              {branches.filter(b => b.status === 'active').length}
            </div>
            <div className="text-gray-600">فروع نشطة</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-3xl font-bold text-blue-600">15</div>
            <div className="text-gray-600">متوسط الطلبات اليومية</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-3xl font-bold text-orange-600">98%</div>
            <div className="text-gray-600">مستوى الرضا</div>
          </Card>
        </div>

        {/* شبكة الفروع */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBranches.map((branch) => (
            <Card key={branch.id} className="overflow-hidden hover:shadow-lg transition-all duration-300 group">
              <div className="aspect-[16/9] overflow-hidden relative">
                <img
                  src={branch.image || 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=400'}
                  alt={branch.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                  <Link to={`/branches/${branch.id}`}>
                    <Button className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white text-gray-900 hover:bg-gray-100">
                      <Eye className="w-4 h-4 ml-2" />
                      عرض التفاصيل
                    </Button>
                  </Link>
                </div>
                <Badge className={`absolute top-3 right-3 ${
                  branch.status === 'active' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-red-500 text-white'
                }`}>
                  {branch.status === 'active' ? 'نشط' : 'غير نشط'}
                </Badge>
              </div>
              
              <CardContent className="p-6">
                <h3 className="font-bold text-xl text-gray-900 mb-3">{branch.name}</h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="w-4 h-4 text-emerald-500" />
                    <span className="text-sm">{branch.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <User className="w-4 h-4 text-emerald-500" />
                    <span className="text-sm">مدير الفرع: {branch.manager}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone className="w-4 h-4 text-emerald-500" />
                    <span className="text-sm">{branch.phone}</span>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Link to={`/branches/${branch.id}`} className="flex-1">
                    <Button className="w-full bg-emerald-500 hover:bg-emerald-600">
                      <Eye className="w-4 h-4 ml-2" />
                      عرض التفاصيل
                    </Button>
                  </Link>
                  <Button variant="outline" className="border-emerald-200 text-emerald-700">
                    <Phone className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* رسالة عدم وجود فروع */}
        {filteredBranches.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 text-6xl mb-4">🏪</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">لا توجد فروع</h3>
            <p className="text-gray-600 mb-6">لم يتم العثور على فروع تطابق البحث الحالي</p>
            <Button 
              onClick={() => setSearchTerm('')}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              إعادة تعيين البحث
            </Button>
          </div>
        )}

        {/* خريطة الفروع */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">خريطة الفروع</h2>
          <Card className="p-8 text-center bg-emerald-50">
            <div className="text-emerald-600 text-6xl mb-4">🗺️</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">خريطة تفاعلية</h3>
            <p className="text-gray-600 mb-6">
              ستكون هنا خريطة تفاعلية تعرض جميع فروعنا مع إمكانية العثور على أقرب فرع إليك
            </p>
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              عرض الخريطة التفاعلية
            </Button>
          </Card>
        </div>

        {/* معلومات إضافية */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">ساعات العمل</h3>
            <div className="space-y-2 text-gray-600">
              <div className="flex justify-between">
                <span>السبت - الخميس</span>
                <span>9:00 ص - 11:00 م</span>
              </div>
              <div className="flex justify-between">
                <span>الجمعة</span>
                <span>2:00 م - 11:00 م</span>
              </div>
            </div>
          </Card>
          
          <Card className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">خدمات الفروع</h3>
            <div className="space-y-2 text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <span>طلبات مخصصة</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <span>توصيل مجاني</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <span>خدمة المناسبات</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Branches;
