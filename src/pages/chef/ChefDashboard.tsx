
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ChefHat, 
  Clock, 
  CheckCircle, 
  Package,
  Calendar,
  Building2,
  Star
} from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { orderService, branchService, productService } from '@/utils/localStorage';

const ChefDashboard = () => {
  const orders = orderService.getByStatus('approved');
  const branches = branchService.getAll();
  const products = productService.getAll();
  
  // فلترة الطلبات للشيف الحالي (تحتاج لتحسين عندما يتم ربط الهوية)
  const chefOrders = orders.filter(order => order.assignedChef === 'chef@branches.com');

  const handleCompleteOrder = (orderId: string) => {
    orderService.update(orderId, { status: 'completed' });
    window.location.reload();
  };

  const stats = [
    { title: 'طلبات اليوم', value: chefOrders.length, color: 'emerald', icon: Package },
    { title: 'طلبات مكتملة', value: orderService.getByStatus('completed').length, color: 'green', icon: CheckCircle },
    { title: 'طلبات في التنفيذ', value: chefOrders.filter(o => o.status === 'approved').length, color: 'yellow', icon: Clock },
    { title: 'تقييم الأداء', value: '4.8', color: 'blue', icon: Star }
  ];

  return (
    <DashboardLayout 
      title="لوحة تحكم الشيف" 
      subtitle="إدارة طلبات الحلويات اليومية"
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

      {/* Welcome Card */}
      <Card className="mb-6 bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center">
              <ChefHat className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-1">مرحباً أحمد الشيف</h2>
              <p className="text-gray-600">لديك {chefOrders.length} طلب جديد في انتظار التنفيذ اليوم</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Today's Orders */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="w-5 h-5 text-emerald-600" />
            طلبات اليوم ({chefOrders.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {chefOrders.length === 0 ? (
            <div className="text-center py-8">
              <ChefHat className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600">لا توجد طلبات جديدة اليوم</p>
            </div>
          ) : (
            <div className="space-y-4">
              {chefOrders.map((order) => {
                const branch = branches.find(b => b.id === order.branchId);
                return (
                  <div key={order.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <Building2 className="w-5 h-5 text-emerald-600" />
                        <h3 className="font-semibold text-gray-900">{branch?.name}</h3>
                        <Badge className="bg-green-100 text-green-800">معتمد</Badge>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">
                          {new Date(order.createdAt).toLocaleDateString('ar-SA')}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <h4 className="font-medium text-gray-700">المنتجات المطلوبة:</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {order.products.map((item, index) => {
                          const product = products.find(p => p.id === item.productId);
                          return (
                            <div key={index} className="flex items-center justify-between bg-white p-3 rounded border">
                              <span className="font-medium">{product?.name}</span>
                              <span className="text-emerald-600 font-semibold">
                                {item.requestedQuantity} {product?.unit}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button 
                        size="sm" 
                        className="bg-emerald-600 hover:bg-emerald-700"
                        onClick={() => handleCompleteOrder(order.id)}
                      >
                        <CheckCircle className="w-4 h-4 ml-2" />
                        تم الانتهاء
                      </Button>
                      <Button size="sm" variant="outline" className="border-gray-300">
                        <Clock className="w-4 h-4 ml-2" />
                        تأجيل
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">سجل الطلبات</h3>
            <p className="text-gray-600 text-sm">عرض جميع الطلبات السابقة</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">جدول العمل</h3>
            <p className="text-gray-600 text-sm">عرض جدول العمل الأسبوعي</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">تقييم الأداء</h3>
            <p className="text-gray-600 text-sm">عرض تقييمات الجودة</p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ChefDashboard;
