
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  ChefHat, 
  Clock, 
  CheckCircle, 
  Package,
  TrendingUp,
  AlertCircle
} from 'lucide-react';

const ChefDashboard = () => {
  return (
    <DashboardLayout 
      title="لوحة تحكم الشيف" 
      subtitle="إدارة وتنفيذ طلبات الحلويات"
    >
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-orange-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-700">
                طلبات جديدة
              </CardTitle>
              <CheckCircle className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-800">5</div>
              <p className="text-xs text-orange-600">
                في انتظار التحضير
              </p>
            </CardContent>
          </Card>

          <Card className="border-blue-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">
                قيد التحضير
              </CardTitle>
              <Clock className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-800">3</div>
              <p className="text-xs text-blue-600">
                طلبات نشطة
              </p>
            </CardContent>
          </Card>

          <Card className="border-green-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-700">
                مكتملة اليوم
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-800">12</div>
              <p className="text-xs text-green-600">
                +15% من الأمس
              </p>
            </CardContent>
          </Card>

          <Card className="border-red-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-red-700">
                تحتاج انتباه
              </CardTitle>
              <AlertCircle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-800">2</div>
              <p className="text-xs text-red-600">
                طلبات عاجلة
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ChefHat className="w-5 h-5" />
              إجراءات سريعة
            </CardTitle>
            <CardDescription>
              الإجراءات الأكثر استخداماً في المطبخ
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button className="bg-orange-500 hover:bg-orange-600">
                بدء طلب جديد
              </Button>
              <Button variant="outline" className="border-blue-300 text-blue-700">
                مراجعة الوصفات
              </Button>
              <Button variant="outline" className="border-green-300 text-green-700">
                تحديث المخزون
              </Button>
              <Button variant="outline" className="border-purple-300 text-purple-700">
                تقرير يومي
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Active Orders */}
        <Card>
          <CardHeader>
            <CardTitle>الطلبات النشطة</CardTitle>
            <CardDescription>
              الطلبات التي تحتاج لاهتمامك الآن
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  id: '#ORD-001',
                  item: 'كنافة نابلسية',
                  quantity: '2 كيلو',
                  time: '45 دقيقة',
                  status: 'قيد التحضير',
                  priority: 'عالية'
                },
                {
                  id: '#ORD-002',
                  item: 'بقلاوة مشكلة',
                  quantity: '1 كيلو',
                  time: '30 دقيقة',
                  status: 'في انتظار',
                  priority: 'متوسطة'
                },
                {
                  id: '#ORD-003',
                  item: 'معمول بالتمر',
                  quantity: '3 كيلو',
                  time: '60 دقيقة',
                  status: 'جديد',
                  priority: 'عالية'
                }
              ].map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4 space-x-reverse">
                    <div>
                      <p className="font-medium">{order.item}</p>
                      <p className="text-sm text-gray-600">{order.id} - {order.quantity}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge 
                      variant={order.priority === 'عالية' ? 'destructive' : 'secondary'}
                    >
                      {order.priority}
                    </Badge>
                    <Badge 
                      variant={order.status === 'قيد التحضير' ? 'default' : 'outline'}
                    >
                      {order.status}
                    </Badge>
                    <span className="text-sm text-gray-500">{order.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ChefDashboard;
