
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Building2, 
  Package, 
  ShoppingCart, 
  TrendingUp,
  Calendar,
  Plus,
  RotateCcw,
  CheckCircle,
  Clock
} from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { orderService, productService } from '@/utils/localStorage';

const BranchDashboard = () => {
  const [showNewOrderForm, setShowNewOrderForm] = useState(false);
  
  // بيانات تجريبية للفرع الحالي
  const branchId = '1'; // سيتم تحديدها من بيانات المستخدم المسجل
  const branchOrders = orderService.getByBranch(branchId);
  const products = productService.getAll();
  
  const stats = [
    { title: 'طلبات اليوم', value: branchOrders.filter(o => 
      new Date(o.createdAt).toDateString() === new Date().toDateString()
    ).length, color: 'emerald', icon: ShoppingCart },
    { title: 'طلبات معتمدة', value: branchOrders.filter(o => o.status === 'approved').length, color: 'green', icon: CheckCircle },
    { title: 'في الانتظار', value: branchOrders.filter(o => o.status === 'pending').length, color: 'yellow', icon: Clock },
    { title: 'المبيعات اليوم', value: '2,450 ر.س', color: 'blue', icon: TrendingUp }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'approved': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return 'في الانتظار';
      case 'approved': return 'معتمد';
      case 'rejected': return 'مرفوض';
      case 'completed': return 'مكتمل';
      default: return status;
    }
  };

  return (
    <DashboardLayout 
      title="لوحة تحكم الفرع" 
      subtitle="فرع الرياض الرئيسي - إدارة الطلبات اليومية"
    >
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-lg bg-${stat.color}-100`}>
                    <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer border-emerald-200"
              onClick={() => setShowNewOrderForm(true)}>
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-bold text-lg text-gray-900 mb-2">طلب منتجات جديد</h3>
            <p className="text-gray-600">إضافة طلب منتجات يومي للفرع</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <RotateCcw className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-bold text-lg text-gray-900 mb-2">تسجيل مرتجعات</h3>
            <p className="text-gray-600">إدخال المنتجات المرتجعة اليوم</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-bold text-lg text-gray-900 mb-2">تقرير المبيعات</h3>
            <p className="text-gray-600">عرض تقرير المبيعات اليومي</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Package className="w-5 h-5 text-emerald-600" />
              الطلبات الأخيرة
            </span>
            <Button size="sm" variant="outline" className="border-emerald-200 text-emerald-700">
              عرض الكل
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {branchOrders.length === 0 ? (
            <div className="text-center py-8">
              <Package className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">لم تقم بإرسال أي طلبات بعد</p>
              <Button 
                className="bg-emerald-600 hover:bg-emerald-700"
                onClick={() => setShowNewOrderForm(true)}
              >
                <Plus className="w-4 h-4 ml-2" />
                إرسال طلب جديد
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {branchOrders.slice(0, 5).map((order) => (
                <div key={order.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-600">
                          {new Date(order.createdAt).toLocaleDateString('ar-SA')}
                        </span>
                      </div>
                      <Badge className={getStatusColor(order.status)}>
                        {getStatusText(order.status)}
                      </Badge>
                    </div>
                    <span className="text-sm text-gray-500">#{order.id}</span>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-medium text-gray-700">المنتجات:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {order.products.slice(0, 3).map((item, index) => {
                        const product = products.find(p => p.id === item.productId);
                        return (
                          <div key={index} className="flex items-center justify-between bg-white p-2 rounded border text-sm">
                            <span>{product?.name}</span>
                            <span className="font-medium">{item.requestedQuantity} {product?.unit}</span>
                          </div>
                        );
                      })}
                      {order.products.length > 3 && (
                        <div className="text-sm text-gray-500 text-center py-2">
                          و {order.products.length - 3} منتجات أخرى...
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* New Order Form Modal Placeholder */}
      {showNewOrderForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>طلب منتجات جديد</span>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowNewOrderForm(false)}
                >
                  إغلاق
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-center py-8">
                سيتم تطوير نموذج الطلب في المرحلة القادمة
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </DashboardLayout>
  );
};

export default BranchDashboard;
