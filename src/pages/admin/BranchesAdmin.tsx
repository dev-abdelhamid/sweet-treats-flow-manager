
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Building2, MapPin, Phone, Users, Plus, Edit, Eye } from 'lucide-react';

const BranchesAdmin = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const branches = [
    {
      id: 1,
      name: 'فرع الرياض الرئيسي',
      address: 'طريق الملك فهد، الرياض',
      phone: '011-555-0001',
      manager: 'أحمد محمد',
      employees: 15,
      status: 'active',
      dailyOrders: 45,
      revenue: 15000
    },
    {
      id: 2,
      name: 'فرع جدة',
      address: 'شارع التحلية، جدة',
      phone: '012-555-0002',
      manager: 'فاطمة أحمد',
      employees: 12,
      status: 'active',
      dailyOrders: 32,
      revenue: 12000
    },
    {
      id: 3,
      name: 'فرع الدمام',
      address: 'الكورنيش الشرقي، الدمام',
      phone: '013-555-0003',
      manager: 'خالد عبدالله',
      employees: 10,
      status: 'maintenance',
      dailyOrders: 0,
      revenue: 0
    },
    {
      id: 4,
      name: 'فرع مكة المكرمة',
      address: 'شارع إبراهيم الخليل، مكة',
      phone: '012-555-0004',
      manager: 'عائشة محمد',
      employees: 8,
      status: 'active',
      dailyOrders: 28,
      revenue: 9500
    }
  ];

  const getStatusBadge = (status: string) => {
    const statusMap = {
      active: { label: 'نشط', className: 'bg-green-100 text-green-800' },
      maintenance: { label: 'صيانة', className: 'bg-yellow-100 text-yellow-800' },
      closed: { label: 'مغلق', className: 'bg-red-100 text-red-800' }
    };
    return statusMap[status as keyof typeof statusMap] || statusMap.active;
  };

  const filteredBranches = branches.filter(branch =>
    branch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    branch.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout title="إدارة الفروع" subtitle="عرض وإدارة جميع فروع الشركة">
      <div className="space-y-6">
        {/* الإحصائيات السريعة */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي الفروع</p>
                  <p className="text-2xl font-bold text-emerald-600">{branches.length}</p>
                </div>
                <Building2 className="w-8 h-8 text-emerald-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">الفروع النشطة</p>
                  <p className="text-2xl font-bold text-green-600">
                    {branches.filter(b => b.status === 'active').length}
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
                  <p className="text-sm text-gray-600">إجمالي الموظفين</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {branches.reduce((sum, b) => sum + b.employees, 0)}
                  </p>
                </div>
                <Users className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">الإيرادات اليوم</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {branches.reduce((sum, b) => sum + b.revenue, 0).toLocaleString()} ر.س
                  </p>
                </div>
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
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
                <Input
                  placeholder="البحث في الفروع..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button className="bg-emerald-600 hover:bg-emerald-700">
                <Plus className="w-4 h-4 ml-2" />
                إضافة فرع جديد
              </Button>
            </div>
          </CardHeader>
          
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredBranches.map((branch) => (
                <Card key={branch.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{branch.name}</CardTitle>
                        <p className="text-sm text-gray-600 mt-1">مدير الفرع: {branch.manager}</p>
                      </div>
                      <Badge className={getStatusBadge(branch.status).className}>
                        {getStatusBadge(branch.status).label}
                      </Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{branch.address}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Phone className="w-4 h-4" />
                      <span>{branch.phone}</span>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 py-3 border-t border-gray-100">
                      <div className="text-center">
                        <p className="text-lg font-bold text-emerald-600">{branch.employees}</p>
                        <p className="text-xs text-gray-600">موظف</p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-bold text-blue-600">{branch.dailyOrders}</p>
                        <p className="text-xs text-gray-600">طلب اليوم</p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-bold text-purple-600">
                          {branch.revenue.toLocaleString()}
                        </p>
                        <p className="text-xs text-gray-600">ر.س</p>
                      </div>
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

export default BranchesAdmin;
