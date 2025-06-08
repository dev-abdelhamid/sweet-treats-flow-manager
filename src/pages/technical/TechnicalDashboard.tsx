
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Settings, 
  ClipboardList, 
  CheckCircle, 
  Users,
  TrendingUp,
  AlertTriangle,
  Package,
  FileText
} from 'lucide-react';

const TechnicalDashboard = () => {
  return (
    <DashboardLayout 
      title="لوحة تحكم المدير الفني" 
      subtitle="مراجعة واعتماد الطلبات والإشراف الفني"
    >
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-blue-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">
                طلبات للمراجعة
              </CardTitle>
              <ClipboardList className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-800">8</div>
              <p className="text-xs text-blue-600">
                تحتاج موافقة فنية
              </p>
            </CardContent>
          </Card>

          <Card className="border-green-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-700">
                طلبات معتمدة
              </CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-800">25</div>
              <p className="text-xs text-green-600">
                اليوم
              </p>
            </CardContent>
          </Card>

          <Card className="border-orange-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-700">
                المشاكل الفنية
              </CardTitle>
              <AlertTriangle className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-800">3</div>
              <p className="text-xs text-orange-600">
                تحتاج متابعة
              </p>
            </CardContent>
          </Card>

          <Card className="border-purple-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-700">
                معدل الإنتاجية
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-800">94%</div>
              <p className="text-xs text-purple-600">
                +5% من الأمس
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5" />
              إجراءات سريعة
            </CardTitle>
            <CardDescription>
              العمليات الفنية الأساسية
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button className="bg-blue-500 hover:bg-blue-600">
                مراجعة الطلبات
              </Button>
              <Button variant="outline" className="border-green-300 text-green-700">
                اعتماد الطلبات
              </Button>
              <Button variant="outline" className="border-orange-300 text-orange-700">
                إدارة المخزون
              </Button>
              <Button variant="outline" className="border-purple-300 text-purple-700">
                تقرير فني
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Pending Orders and System Status */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>الطلبات المعلقة</CardTitle>
              <CardDescription>
                طلبات تحتاج مراجعة فنية
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    id: '#ORD-205',
                    branch: 'فرع الرياض',
                    items: 'كنافة خاصة + بقلاوة مكسرات',
                    priority: 'عالي',
                    time: 'منذ 30 دقيقة'
                  },
                  {
                    id: '#ORD-206',
                    branch: 'فرع جدة',
                    items: 'معمول بالفستق',
                    priority: 'متوسط',
                    time: 'منذ ساعة'
                  },
                  {
                    id: '#ORD-207',
                    branch: 'فرع الدمام',
                    items: 'حلويات مشكلة',
                    priority: 'منخفض',
                    time: 'منذ ساعتين'
                  }
                ].map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{order.branch}</p>
                      <p className="text-sm text-gray-600">{order.id} - {order.items}</p>
                      <p className="text-xs text-gray-500">{order.time}</p>
                    </div>
                    <div className="text-left">
                      <Badge 
                        variant={order.priority === 'عالي' ? 'destructive' : 
                                order.priority === 'متوسط' ? 'default' : 'secondary'}
                      >
                        {order.priority}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>حالة النظام</CardTitle>
              <CardDescription>
                مراقبة الأداء والجودة
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">كفاءة الإنتاج</span>
                  <span className="text-lg font-bold text-green-600">94%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">جودة المنتجات</span>
                  <span className="text-lg font-bold text-green-600">98%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">توفر المواد الخام</span>
                  <span className="text-lg font-bold text-yellow-600">85%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">معدل التسليم</span>
                  <span className="text-lg font-bold text-green-600">96%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default TechnicalDashboard;
