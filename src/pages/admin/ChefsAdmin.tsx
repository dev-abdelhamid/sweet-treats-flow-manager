
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ChefHat, Plus, Search, Edit, Trash2, Eye, Phone, Mail, Clock } from 'lucide-react';

const ChefsAdmin = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const chefs = [
    {
      id: 1,
      name: 'أحمد محمد',
      email: 'ahmed.chef@branches.com',
      phone: '0550123456',
      specialty: 'حلويات شرقية',
      experience: 8,
      branch: 'فرع الرياض الرئيسي',
      status: 'active',
      completedOrders: 156,
      avgRating: 4.8,
      workingHours: '08:00 - 16:00'
    },
    {
      id: 2,
      name: 'فاطمة أحمد',
      email: 'fatima.chef@branches.com',
      phone: '0551234567',
      specialty: 'كيك وحلويات غربية',
      experience: 6,
      branch: 'فرع جدة',
      status: 'active',
      completedOrders: 134,
      avgRating: 4.7,
      workingHours: '09:00 - 17:00'
    },
    {
      id: 3,
      name: 'خالد عبدالله',
      email: 'khalid.chef@branches.com',
      phone: '0552345678',
      specialty: 'معمول وحلويات تراثية',
      experience: 12,
      branch: 'فرع مكة المكرمة',
      status: 'on_leave',
      completedOrders: 289,
      avgRating: 4.9,
      workingHours: '07:00 - 15:00'
    },
    {
      id: 4,
      name: 'عائشة محمد',
      email: 'aisha.chef@branches.com',
      phone: '0553456789',
      specialty: 'شوكولاتة وترافل',
      experience: 4,
      branch: 'فرع الدمام',
      status: 'active',
      completedOrders: 78,
      avgRating: 4.5,
      workingHours: '10:00 - 18:00'
    }
  ];

  const getStatusBadge = (status: string) => {
    const statusMap = {
      active: { label: 'نشط', className: 'bg-green-100 text-green-800' },
      on_leave: { label: 'في إجازة', className: 'bg-yellow-100 text-yellow-800' },
      inactive: { label: 'غير نشط', className: 'bg-red-100 text-red-800' }
    };
    return statusMap[status as keyof typeof statusMap] || statusMap.active;
  };

  const getExperienceLevel = (years: number) => {
    if (years >= 10) return { label: 'خبير', className: 'bg-purple-100 text-purple-800' };
    if (years >= 5) return { label: 'متقدم', className: 'bg-blue-100 text-blue-800' };
    return { label: 'مبتدئ', className: 'bg-orange-100 text-orange-800' };
  };

  const filteredChefs = chefs.filter(chef =>
    chef.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    chef.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
    chef.branch.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout title="إدارة الشيفات" subtitle="عرض وإدارة جميع الشيفات في النظام">
      <div className="space-y-6">
        {/* الإحصائيات السريعة */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي الشيفات</p>
                  <p className="text-2xl font-bold text-emerald-600">{chefs.length}</p>
                </div>
                <ChefHat className="w-8 h-8 text-emerald-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">الشيفات النشطة</p>
                  <p className="text-2xl font-bold text-green-600">
                    {chefs.filter(c => c.status === 'active').length}
                  </p>
                </div>
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">الطلبات المكتملة</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {chefs.reduce((sum, c) => sum + c.completedOrders, 0)}
                  </p>
                </div>
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">متوسط التقييم</p>
                  <p className="text-2xl font-bold text-yellow-600">
                    {(chefs.reduce((sum, c) => sum + c.avgRating, 0) / chefs.length).toFixed(1)}
                  </p>
                </div>
                <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* البحث والإضافة */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="البحث في الشيفات..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pr-10"
                  />
                </div>
              </div>
              <Button className="bg-emerald-600 hover:bg-emerald-700">
                <Plus className="w-4 h-4 ml-2" />
                إضافة شيف جديد
              </Button>
            </div>
          </CardHeader>
          
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredChefs.map((chef) => (
                <Card key={chef.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                          <ChefHat className="w-6 h-6 text-emerald-600" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{chef.name}</CardTitle>
                          <p className="text-sm text-gray-600">{chef.specialty}</p>
                        </div>
                      </div>
                      <div className="flex flex-col gap-1 items-end">
                        <Badge className={getStatusBadge(chef.status).className}>
                          {getStatusBadge(chef.status).label}
                        </Badge>
                        <Badge className={getExperienceLevel(chef.experience).className}>
                          {getExperienceLevel(chef.experience).label}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Mail className="w-4 h-4" />
                        <span>{chef.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Phone className="w-4 h-4" />
                        <span>{chef.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>{chef.workingHours}</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 py-3 border-t border-gray-100">
                      <div className="text-center">
                        <p className="text-lg font-bold text-emerald-600">{chef.experience}</p>
                        <p className="text-xs text-gray-600">سنوات خبرة</p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-bold text-blue-600">{chef.completedOrders}</p>
                        <p className="text-xs text-gray-600">طلب مكتمل</p>
                      </div>
                    </div>
                    
                    <div className="text-center py-2 border-t border-gray-100">
                      <div className="flex items-center justify-center gap-1">
                        <span className="text-lg font-bold text-yellow-600">{chef.avgRating}</span>
                        <span className="text-yellow-500">⭐</span>
                        <span className="text-sm text-gray-600">متوسط التقييم</span>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">{chef.branch}</p>
                    </div>
                    
                    <div className="flex gap-2 pt-3 border-t border-gray-100">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="w-4 h-4 ml-1" />
                        عرض التفاصيل
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Edit className="w-4 h-4 ml-1" />
                        تعديل
                      </Button>
                      <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ChefsAdmin;
