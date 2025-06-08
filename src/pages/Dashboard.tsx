
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Building2, 
  Users, 
  TrendingUp, 
  Package,
  ShoppingCart,
  CheckCircle,
  Clock,
  AlertTriangle,
  Factory,
  ChefHat
} from 'lucide-react';

const Dashboard = () => {
  return (
    <DashboardLayout 
      title="لوحة التحكم الرئيسية" 
      subtitle="نظرة شاملة على أداء النظام والعمليات"
    >
      <div className="space-y-6">
        {/* الإحصائيات الرئيسية */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-blue-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">
                إجمالي الطلبات اليوم
              </CardTitle>
              <ShoppingCart className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-800">42</div>
              <p className="text-xs text-blue-600">
                +12% من الأمس
              </p>
            </CardContent>
          </Card>

          <Card className="border-green-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-700">
                المبيعات اليومية
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-800">24,500 ر.س</div>
              <p className="text-xs text-green-600">
                +8% من الأمس
              </p>
            </CardContent>
          </Card>

          <Card className="border-orange-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-700">
                الفروع النشطة
              </CardTitle>
              <Building2 className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-800">12</div>
              <p className="text-xs text-orange-600">
                من أصل 15 فرع
              </p>
            </CardContent>
          </Card>

          <Card className="border-purple-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-700">
                كفاءة الإنتاج
              </CardTitle>
              <Factory className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-800">94%</div>
              <p className="text-xs text-purple-600">
                +2% من الأمس
              </p>
            </CardContent>
          </Card>
        </div>

        {/* حالة الطلبات */}
        <Card>
          <CardHeader>
            <CardTitle>حالة الطلبات الحالية</CardTitle>
            <CardDescription>
              نظرة سريعة على تقدم الطلبات في النظام
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 border rounded-lg">
                <Clock className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                <div className="text-2xl font-bold">8</div>
                <p className="text-sm text-gray-600">في الانتظار</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <Factory className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                <div className="text-2xl font-bold">15</div>
                <p className="text-sm text-gray-600">قيد التحضير</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
                <div className="text-2xl font-bold">12</div>
                <p className="text-sm text-gray-600">مكتملة</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <AlertTriangle className="w-8 h-8 text-red-500 mx-auto mb-2" />
                <div className="text-2xl font-bold">3</div>
                <p className="text-sm text-gray-600">تحتاج انتباه</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* أداء الأقسام */}
          <Card>
            <CardHeader>
              <CardTitle>أداء أقسام الإنتاج</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: 'قسم الكيك', orders: 18, efficiency: 96, status: 'excellent' },
                  { name: 'قسم التارت', orders: 12, efficiency: 92, status: 'good' },
                  { name: 'قسم الشرقي', orders: 25, efficiency: 89, status: 'good' },
                ].map((dept) => (
                  <div key={dept.name} className="flex items-center justify-between p-3 border rounded">
                    <div className="flex items-center gap-3">
                      <ChefHat className="w-6 h-6 text-orange-500" />
                      <div>
                        <p className="font-medium">{dept.name}</p>
                        <p className="text-sm text-gray-600">{dept.orders} طلب نشط</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg">{dept.efficiency}%</div>
                      <Badge 
                        variant={dept.status === 'excellent' ? 'default' : 'secondary'}
                        className={dept.status === 'excellent' ? 'bg-green-100 text-green-800' : ''}
                      >
                        {dept.status === 'excellent' ? 'ممتاز' : 'جيد'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* الإجراءات السريعة */}
          <Card>
            <CardHeader>
              <CardTitle>الإجراءات السريعة</CardTitle>
              <CardDescription>
                الوصول المباشر للعمليات الأساسية
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <Button className="h-16 flex flex-col gap-1">
                  <Factory className="w-5 h-5" />
                  <span className="text-sm">إدارة الإنتاج</span>
                </Button>
                <Button variant="outline" className="h-16 flex flex-col gap-1">
                  <ShoppingCart className="w-5 h-5" />
                  <span className="text-sm">مراجعة الطلبات</span>
                </Button>
                <Button variant="outline" className="h-16 flex flex-col gap-1">
                  <Building2 className="w-5 h-5" />
                  <span className="text-sm">إدارة الفروع</span>
                </Button>
                <Button variant="outline" className="h-16 flex flex-col gap-1">
                  <TrendingUp className="w-5 h-5" />
                  <span className="text-sm">التقارير</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* التنبيهات والإشعارات */}
        <Card>
          <CardHeader>
            <CardTitle>التنبيهات المهمة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
                <div className="flex-1">
                  <p className="font-medium text-yellow-800">نقص في المخزون</p>
                  <p className="text-sm text-yellow-700">فرع الرياض - مكونات الكيك</p>
                </div>
                <Button size="sm" variant="outline">
                  عرض التفاصيل
                </Button>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                <Clock className="w-5 h-5 text-blue-600" />
                <div className="flex-1">
                  <p className="font-medium text-blue-800">طلبات تحتاج اعتماد</p>
                  <p className="text-sm text-blue-700">8 طلبات في انتظار المراجعة الفنية</p>
                </div>
                <Button size="sm" variant="outline">
                  مراجعة الآن
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
