
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, MapPin, Phone, Mail, Clock, Users, TrendingUp } from 'lucide-react';
import { branchService, orderService } from '@/utils/localStorage';

const BranchDetails = () => {
  const { id } = useParams();
  const branches = branchService.getAll();
  const branch = branches.find(b => b.id === id);
  const orders = orderService.getByBranch(id || '');

  if (!branch) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">الفرع غير موجود</h2>
          <Link to="/branches">
            <Button className="bg-emerald-500 hover:bg-emerald-600">
              العودة للفروع
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  const stats = {
    todayOrders: orders.filter(o => {
      const orderDate = new Date(o.createdAt);
      const today = new Date();
      return orderDate.toDateString() === today.toDateString();
    }).length,
    totalOrders: orders.length,
    completedOrders: orders.filter(o => o.status === 'completed').length,
    pendingOrders: orders.filter(o => o.status === 'pending').length
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-4">
              <Link to="/branches">
                <Button variant="outline" size="sm" className="border-emerald-200">
                  <ArrowRight className="w-4 h-4 ml-2" />
                  العودة للفروع
                </Button>
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">تفاصيل الفرع</h1>
            </div>
            <Badge className={branch.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
              {branch.status === 'active' ? 'نشط' : 'غير نشط'}
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* معلومات الفرع الأساسية */}
          <div className="lg:col-span-2 space-y-6">
            {/* بطاقة معلومات الفرع */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-24 h-24 rounded-xl overflow-hidden bg-emerald-100">
                      <img
                        src={branch.image || 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=200'}
                        alt={branch.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">{branch.name}</h2>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-gray-600">
                        <MapPin className="w-5 h-5 text-emerald-500" />
                        <span>{branch.location}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-600">
                        <Users className="w-5 h-5 text-emerald-500" />
                        <span>مدير الفرع: {branch.manager}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-600">
                        <Phone className="w-5 h-5 text-emerald-500" />
                        <span>{branch.phone}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-600">
                        <Mail className="w-5 h-5 text-emerald-500" />
                        <span>{branch.email}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* إحصائيات الأداء */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-emerald-500" />
                  إحصائيات الأداء
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-emerald-50 rounded-lg">
                    <div className="text-2xl font-bold text-emerald-600">{stats.todayOrders}</div>
                    <div className="text-sm text-gray-600">طلبات اليوم</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{stats.totalOrders}</div>
                    <div className="text-sm text-gray-600">إجمالي الطلبات</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{stats.completedOrders}</div>
                    <div className="text-sm text-gray-600">طلبات مكتملة</div>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600">{stats.pendingOrders}</div>
                    <div className="text-sm text-gray-600">قيد الانتظار</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* الطلبات الحديثة */}
            <Card>
              <CardHeader>
                <CardTitle>الطلبات الحديثة</CardTitle>
              </CardHeader>
              <CardContent>
                {orders.length > 0 ? (
                  <div className="space-y-4">
                    {orders.slice(0, 5).map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <div className="font-medium text-gray-900">طلب #{order.id.slice(-6)}</div>
                          <div className="text-sm text-gray-600">
                            {new Date(order.createdAt).toLocaleDateString('ar-SA')}
                          </div>
                        </div>
                        <Badge className={
                          order.status === 'completed' ? 'bg-green-100 text-green-800' :
                          order.status === 'approved' ? 'bg-blue-100 text-blue-800' :
                          order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }>
                          {order.status === 'completed' ? 'مكتمل' :
                           order.status === 'approved' ? 'معتمد' :
                           order.status === 'pending' ? 'قيد المراجعة' : 'مرفوض'}
                        </Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">لا توجد طلبات بعد</p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* الشريط الجانبي */}
          <div className="space-y-6">
            {/* ساعات العمل */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-emerald-500" />
                  ساعات العمل
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">السبت - الخميس</span>
                  <span className="font-medium">9:00 ص - 11:00 م</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">الجمعة</span>
                  <span className="font-medium">2:00 م - 11:00 م</span>
                </div>
                <div className="pt-2 border-t border-gray-200">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-sm text-green-600 font-medium">مفتوح الآن</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* إجراءات سريعة */}
            <Card>
              <CardHeader>
                <CardTitle>إجراءات سريعة</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                  طلب منتج جديد
                </Button>
                <Button variant="outline" className="w-full border-emerald-200 text-emerald-700">
                  عرض التقارير
                </Button>
                <Button variant="outline" className="w-full border-emerald-200 text-emerald-700">
                  إدارة المخزون
                </Button>
              </CardContent>
            </Card>

            {/* معلومات الاتصال */}
            <Card>
              <CardHeader>
                <CardTitle>تواصل مع الفرع</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full" variant="outline">
                  <Phone className="w-4 h-4 ml-2" />
                  اتصال
                </Button>
                <Button className="w-full" variant="outline">
                  <Mail className="w-4 h-4 ml-2" />
                  إرسال بريد
                </Button>
                <Button className="w-full" variant="outline">
                  <MapPin className="w-4 h-4 ml-2" />
                  عرض الموقع
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BranchDetails;
