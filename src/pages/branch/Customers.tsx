
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, Phone, MapPin, Calendar, Star } from 'lucide-react';

const Customers = () => {
  const customers = [
    {
      id: 1,
      name: 'أحمد محمد علي',
      phone: '0501234567',
      address: 'حي النرجس، الرياض',
      totalOrders: 15,
      totalSpent: 2250,
      lastOrder: 'منذ يومين',
      rating: 5,
      status: 'VIP'
    },
    {
      id: 2,
      name: 'فاطمة أحمد السالم',
      phone: '0509876543',
      address: 'حي الملقا، الرياض',
      totalOrders: 8,
      totalSpent: 980,
      lastOrder: 'منذ أسبوع',
      rating: 4,
      status: 'عادي'
    },
    {
      id: 3,
      name: 'محمد سالم الدوسري',
      phone: '0551234567',
      address: 'حي العليا، الرياض',
      totalOrders: 22,
      totalSpent: 3500,
      lastOrder: 'اليوم',
      rating: 5,
      status: 'VIP'
    },
    {
      id: 4,
      name: 'نورا عبدالله',
      phone: '0556789012',
      address: 'حي الياسمين، الرياض',
      totalOrders: 5,
      totalSpent: 650,
      lastOrder: 'منذ 3 أيام',
      rating: 4,
      status: 'جديد'
    }
  ];

  return (
    <DashboardLayout 
      title="إدارة العملاء" 
      subtitle="متابعة وإدارة قاعدة العملاء"
    >
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-purple-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-purple-700">
                إجمالي العملاء
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-800">156</div>
            </CardContent>
          </Card>
          
          <Card className="border-blue-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">
                عملاء VIP
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-800">23</div>
            </CardContent>
          </Card>
          
          <Card className="border-green-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-green-700">
                عملاء جدد
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-800">12</div>
            </CardContent>
          </Card>
          
          <Card className="border-orange-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-orange-700">
                متوسط الإنفاق
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-800">145 ريال</div>
            </CardContent>
          </Card>
        </div>

        {/* Customers List */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-purple-600" />
                  قائمة العملاء
                </CardTitle>
                <CardDescription>
                  إدارة ومتابعة العملاء المسجلين
                </CardDescription>
              </div>
              <Button className="bg-purple-500 hover:bg-purple-600">
                إضافة عميل جديد
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {customers.map((customer) => (
                <Card key={customer.id} className="border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-lg">{customer.name}</h3>
                          <Badge 
                            variant={customer.status === 'VIP' ? 'default' : 
                                   customer.status === 'جديد' ? 'secondary' : 'outline'}
                          >
                            {customer.status}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <Phone className="w-4 h-4" />
                            {customer.phone}
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {customer.address}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            آخر طلب: {customer.lastOrder}
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            التقييم: {customer.rating}/5
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-left space-y-2">
                        <div className="text-sm text-gray-600">
                          إجمالي الطلبات: <span className="font-bold">{customer.totalOrders}</span>
                        </div>
                        <div className="text-sm text-gray-600">
                          إجمالي الإنفاق: <span className="font-bold text-purple-600">{customer.totalSpent} ريال</span>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            عرض التفاصيل
                          </Button>
                          <Button size="sm" className="bg-purple-500 hover:bg-purple-600">
                            طلب جديد
                          </Button>
                        </div>
                      </div>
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

export default Customers;
