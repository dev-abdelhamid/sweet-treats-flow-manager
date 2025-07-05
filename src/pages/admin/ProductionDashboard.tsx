
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Factory, 
  Users, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Package,
  ChefHat
} from 'lucide-react';

const ProductionDashboard = () => {
  const productionStats = [
    { department: 'كيك', activeOrders: 8, completedToday: 15, efficiency: 94 },
    { department: 'تارت', activeOrders: 5, completedToday: 12, efficiency: 96 },
    { department: 'شرقي', activeOrders: 12, completedToday: 18, efficiency: 89 },
  ];

  return (
    <DashboardLayout 
      title="إدارة الإنتاج" 
      subtitle="مراقبة ومتابعة عمليات الإنتاج في جميع الأقسام"
    >
      <div className="space-y-6">
        {/* إحصائيات عامة */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-judia-primary/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-judia-primary">
                إجمالي الطلبات النشطة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-judia-primary">25</div>
            </CardContent>
          </Card>
          
          <Card className="border-green-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-green-700">
                مكتمل اليوم
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-800">45</div>
            </CardContent>
          </Card>
          
          <Card className="border-orange-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-orange-700">
                معدل الكفاءة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-800">93%</div>
            </CardContent>
          </Card>
          
          <Card className="border-red-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-red-700">
                مشاكل تتطلب تدخل
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-800">3</div>
            </CardContent>
          </Card>
        </div>

        {/* إحصائيات الأقسام */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Factory className="w-5 h-5" />
              أداء الأقسام
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {productionStats.map((dept) => (
                <div key={dept.department} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <ChefHat className="w-8 h-8 text-judia-primary" />
                    <div>
                      <h3 className="font-semibold">قسم {dept.department}</h3>
                      <p className="text-sm text-gray-600">
                        {dept.activeOrders} طلبات نشطة • {dept.completedToday} مكتمل اليوم
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-green-600">{dept.efficiency}%</div>
                    <Progress value={dept.efficiency} className="w-16 mt-1" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* الطلبات الحديثة */}
        <Card>
          <CardHeader>
            <CardTitle>الطلبات الحديثة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { id: 'ORD-501', branch: 'فرع الرياض', department: 'كيك', status: 'in_progress', time: 'منذ 30 دقيقة' },
                { id: 'ORD-502', branch: 'فرع جدة', department: 'تارت', status: 'completed', time: 'منذ ساعة' },
                { id: 'ORD-503', branch: 'فرع الدمام', department: 'شرقي', status: 'pending', time: 'منذ 2 ساعة' },
              ].map((order) => (
                <div key={order.id} className="flex items-center justify-between p-3 border rounded">
                  <div>
                    <p className="font-medium">{order.id} - {order.branch}</p>
                    <p className="text-sm text-gray-600">قسم {order.department} • {order.time}</p>
                  </div>
                  <Badge 
                    variant={order.status === 'completed' ? 'default' : 
                            order.status === 'in_progress' ? 'secondary' : 'outline'}
                  >
                    {order.status === 'completed' ? 'مكتمل' : 
                     order.status === 'in_progress' ? 'قيد التنفيذ' : 'في الانتظار'}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ProductionDashboard;
