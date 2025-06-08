
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Clock, User, Phone } from 'lucide-react';

const NewOrders = () => {
  const orders = [
    {
      id: '#ORD-301',
      customer: 'أحمد محمد علي',
      phone: '0501234567',
      items: [
        { name: 'كنافة بالجبن', quantity: 2, price: 45 },
        { name: 'بقلاوة بالفستق', quantity: 1, price: 35 }
      ],
      total: 125,
      time: 'منذ 5 دقائق',
      status: 'جديد'
    },
    {
      id: '#ORD-302',
      customer: 'فاطمة أحمد',
      phone: '0509876543',
      items: [
        { name: 'معمول بالتمر', quantity: 3, price: 25 }
      ],
      total: 75,
      time: 'منذ 10 دقائق',
      status: 'جديد'
    },
    {
      id: '#ORD-303',
      customer: 'محمد سالم',
      phone: '0551234567',
      items: [
        { name: 'حلويات مشكلة', quantity: 1, price: 150 },
        { name: 'قطايف', quantity: 2, price: 20 }
      ],
      total: 190,
      time: 'منذ 15 دقيقة',
      status: 'قيد المراجعة'
    }
  ];

  return (
    <DashboardLayout 
      title="الطلبات الجديدة" 
      subtitle="إدارة ومعالجة الطلبات الواردة"
    >
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border-green-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-green-700">
                طلبات جديدة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-800">12</div>
            </CardContent>
          </Card>
          
          <Card className="border-blue-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">
                قيد المعالجة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-800">8</div>
            </CardContent>
          </Card>
          
          <Card className="border-orange-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-orange-700">
                إجمالي اليوم
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-800">1,850 ريال</div>
            </CardContent>
          </Card>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {orders.map((order) => (
            <Card key={order.id} className="border-purple-200">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <ShoppingCart className="w-5 h-5 text-purple-600" />
                      {order.id}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-4 mt-2">
                      <span className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {order.customer}
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone className="w-4 h-4" />
                        {order.phone}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {order.time}
                      </span>
                    </CardDescription>
                  </div>
                  <Badge 
                    variant={order.status === 'جديد' ? 'default' : 'secondary'}
                  >
                    {order.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium mb-2">تفاصيل الطلب:</h4>
                    <div className="space-y-1">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex justify-between text-sm">
                          <span>{item.name} x {item.quantity}</span>
                          <span>{item.price * item.quantity} ريال</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center pt-3 border-t">
                    <div className="font-bold text-lg text-purple-800">
                      الإجمالي: {order.total} ريال
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        رفض
                      </Button>
                      <Button size="sm" className="bg-purple-500 hover:bg-purple-600">
                        قبول وإرسال للتحضير
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default NewOrders;
