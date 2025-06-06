
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Building2, 
  ShoppingCart, 
  Users, 
  Package,
  TrendingUp,
  DollarSign,
  Calendar,
  AlertTriangle
} from 'lucide-react';

const BranchDashboard = () => {
  return (
    <DashboardLayout 
      title="لوحة تحكم فرع الرياض" 
      subtitle="إدارة العمليات اليومية للفرع"
    >
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-purple-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-700">
                مبيعات اليوم
              </CardTitle>
              <DollarSign className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-800">12,500 ريال</div>
              <p className="text-xs text-purple-600">
                +20% من الأمس
              </p>
            </CardContent>
          </Card>

          <Card className="border-blue-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">
                طلبات جديدة
              </CardTitle>
              <ShoppingCart className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-800">24</div>
              <p className="text-xs text-blue-600">
                12 في انتظار التأكيد
              </p>
            </CardContent>
          </Card>

          <Card className="border-green-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-700">
                العملاء النشطون
              </CardTitle>
              <Users className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-800">45</div>
              <p className="text-xs text-green-600">
                في الفرع الآن
              </p>
            </CardContent>
          </Card>

          <Card className="border-orange-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-700">
                تنبيهات المخزون
              </CardTitle>
              <AlertTriangle className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-800">3</div>
              <p className="text-xs text-orange-600">
                منتجات تحتاج تجديد
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="w-5 h-5" />
              إجراءات سريعة
            </CardTitle>
            <CardDescription>
              العمليات الأساسية لإدارة الفرع
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button className="bg-purple-500 hover:bg-purple-600">
                طلب جديد
              </Button>
              <Button variant="outline" className="border-blue-300 text-blue-700">
                إدارة العملاء
              </Button>
              <Button variant="outline" className="border-green-300 text-green-700">
                تحديث المخزون
              </Button>
              <Button variant="outline" className="border-orange-300 text-orange-700">
                تقرير يومي
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>الطلبات الحديثة</CardTitle>
              <CardDescription>
                آخر الطلبات المستلمة اليوم
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    id: '#ORD-101',
                    customer: 'أحمد محمد',
                    items: 'كنافة + بقلاوة',
                    amount: '150 ريال',
                    status: 'جديد',
                    time: 'منذ 5 دقائق'
                  },
                  {
                    id: '#ORD-102',
                    customer: 'فاطمة أحمد',
                    items: 'معمول بالتمر',
                    amount: '80 ريال',
                    status: 'قيد التحضير',
                    time: 'منذ 15 دقيقة'
                  },
                  {
                    id: '#ORD-103',
                    customer: 'محمد علي',
                    items: 'حلويات مشكلة',
                    amount: '200 ريال',
                    status: 'جاهز',
                    time: 'منذ 30 دقيقة'
                  }
                ].map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{order.customer}</p>
                      <p className="text-sm text-gray-600">{order.id} - {order.items}</p>
                      <p className="text-xs text-gray-500">{order.time}</p>
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-purple-800">{order.amount}</p>
                      <Badge 
                        variant={order.status === 'جديد' ? 'default' : 
                                order.status === 'قيد التحضير' ? 'secondary' : 'outline'}
                      >
                        {order.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>أداء اليوم</CardTitle>
              <CardDescription>
                إحصائيات الفرع لهذا اليوم
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">إجمالي الطلبات</span>
                  <span className="text-lg font-bold">24</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">الطلبات المكتملة</span>
                  <span className="text-lg font-bold text-green-600">18</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">متوسط وقت التحضير</span>
                  <span className="text-lg font-bold">25 دقيقة</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">رضا العملاء</span>
                  <span className="text-lg font-bold text-yellow-600">4.8/5</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default BranchDashboard;
