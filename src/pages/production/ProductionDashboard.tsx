
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Package, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  TrendingUp,
  Users,
  BarChart3,
  ShoppingCart
} from 'lucide-react';
import { aljoudiaStore } from '@/store/aljoudiaStore';

const ProductionDashboard = () => {
  const [orders, setOrders] = useState(aljoudiaStore.getOrders());
  const [tasks, setTasks] = useState(aljoudiaStore.getTasks());
  const [returns, setReturns] = useState(aljoudiaStore.getReturns());

  useEffect(() => {
    const interval = setInterval(() => {
      setOrders(aljoudiaStore.getOrders());
      setTasks(aljoudiaStore.getTasks());
      setReturns(aljoudiaStore.getReturns());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const pendingOrders = orders.filter(o => o.status === 'pending');
  const approvedOrders = orders.filter(o => o.status === 'approved');
  const inProgressOrders = orders.filter(o => o.status === 'in_progress');
  const completedOrders = orders.filter(o => o.status === 'completed');

  const activeTasks = tasks.filter(t => t.status === 'in_progress');
  const reviewTasks = tasks.filter(t => t.status === 'reviewed');
  const completedTasks = tasks.filter(t => t.status === 'completed');

  const pendingReturns = returns.filter(r => r.status === 'pending');

  const stats = [
    {
      title: 'طلبات في الانتظار',
      value: pendingOrders.length,
      icon: Clock,
      color: 'yellow',
      description: 'تحتاج للمراجعة'
    },
    {
      title: 'مهام نشطة',
      value: activeTasks.length,
      icon: Package,
      color: 'blue',
      description: 'قيد التنفيذ'
    },
    {
      title: 'مهام للمراجعة',
      value: reviewTasks.length,
      icon: CheckCircle,
      color: 'green',
      description: 'جاهزة للتسليم'
    },
    {
      title: 'مرتجعات للمراجعة',
      value: pendingReturns.length,
      icon: AlertCircle,
      color: 'red',
      description: 'تحتاج للفحص'
    }
  ];

  return (
    <DashboardLayout title="لوحة تحكم مدير الإنتاج" subtitle="إدارة ومراجعة عمليات الإنتاج">
      <div className="space-y-6" dir="rtl">
        {/* الإحصائيات الرئيسية */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">{stat.title}</p>
                      <p className={`text-2xl font-bold text-${stat.color}-600`}>{stat.value}</p>
                      <p className="text-xs text-gray-500">{stat.description}</p>
                    </div>
                    <Icon className={`w-8 h-8 text-${stat.color}-600`} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* الإجراءات السريعة */}
        <Card>
          <CardHeader>
            <CardTitle>الإجراءات السريعة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                className="h-20 flex flex-col gap-2 bg-blue-600 hover:bg-blue-700"
                onClick={() => window.location.href = '/production/orders'}
              >
                <ShoppingCart className="w-6 h-6" />
                مراجعة الطلبات
              </Button>
              <Button 
                className="h-20 flex flex-col gap-2" 
                variant="outline"
                onClick={() => window.location.href = '/production/returns'}
              >
                <AlertCircle className="w-6 h-6" />
                مراجعة المرتجعات
              </Button>
              <Button 
                className="h-20 flex flex-col gap-2" 
                variant="outline"
                onClick={() => window.location.href = '/production/inventory'}
              >
                <Package className="w-6 h-6" />
                إدارة المخزون
              </Button>
              <Button 
                className="h-20 flex flex-col gap-2" 
                variant="outline"
              >
                <BarChart3 className="w-6 h-6" />
                تقارير الإنتاج
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* الطلبات المعلقة */}
        <Card>
          <CardHeader>
            <CardTitle>الطلبات في انتظار المراجعة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingOrders.slice(0, 5).map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">{order.id}</p>
                    <p className="text-sm text-gray-600">{order.branchName}</p>
                    <p className="text-sm text-gray-500">{order.products.length} منتج</p>
                  </div>
                  <div className="text-center">
                    <p className="font-medium">{order.totalAmount} ر.س</p>
                    <Badge className={
                      order.priority === 'high' ? 'bg-red-100 text-red-800' :
                      order.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }>
                      {order.priority === 'high' ? 'عاجل' :
                       order.priority === 'medium' ? 'متوسط' : 'عادي'}
                    </Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-green-600 hover:bg-green-700">
                      موافقة
                    </Button>
                    <Button size="sm" variant="outline">
                      تفاصيل
                    </Button>
                  </div>
                </div>
              ))}
              
              {pendingOrders.length === 0 && (
                <div className="text-center py-8">
                  <CheckCircle className="w-16 h-16 text-green-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد طلبات معلقة</h3>
                  <p className="text-gray-600">جميع الطلبات تم مراجعتها</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* المهام قيد المراجعة */}
        <Card>
          <CardHeader>
            <CardTitle>المهام الجاهزة للمراجعة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reviewTasks.slice(0, 5).map((task) => (
                <div key={task.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">{task.productName}</p>
                    <p className="text-sm text-gray-600">الكمية: {task.quantity}</p>
                    <p className="text-sm text-gray-500">الطلب: {task.orderId}</p>
                  </div>
                  <div className="text-center">
                    <Badge className={
                      task.priority === 'high' ? 'bg-red-100 text-red-800' :
                      task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }>
                      {task.priority === 'high' ? 'عاجل' :
                       task.priority === 'medium' ? 'متوسط' : 'عادي'}
                    </Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-green-600 hover:bg-green-700">
                      اعتماد
                    </Button>
                    <Button size="sm" variant="outline">
                      مراجعة
                    </Button>
                  </div>
                </div>
              ))}
              
              {reviewTasks.length === 0 && (
                <div className="text-center py-8">
                  <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد مهام للمراجعة</h3>
                  <p className="text-gray-600">جميع المهام تم مراجعتها أو لا تزال قيد التنفيذ</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* المرتجعات المعلقة */}
        {pendingReturns.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>المرتجعات في انتظار المراجعة</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingReturns.slice(0, 3).map((returnItem) => (
                  <div key={returnItem.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">{returnItem.id}</p>
                      <p className="text-sm text-gray-600">{returnItem.branchName}</p>
                      <p className="text-sm text-gray-500">السبب: {returnItem.reason}</p>
                    </div>
                    <div className="text-center">
                      <p className="font-medium text-red-600">{returnItem.totalAmount} ر.س</p>
                      <p className="text-sm text-gray-600">{returnItem.products.length} منتج</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-green-600 hover:bg-green-700">
                        موافقة
                      </Button>
                      <Button size="sm" variant="outline" className="text-red-600">
                        رفض
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ProductionDashboard;
