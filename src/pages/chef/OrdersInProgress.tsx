
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Clock, 
  CheckCircle, 
  PlayCircle, 
  PauseCircle,
  ChefHat,
  Building2
} from 'lucide-react';

const OrdersInProgress = () => {
  const inProgressOrders = [
    {
      id: 'ORD-301',
      branch: 'فرع الرياض',
      products: [
        { name: 'كيك شوكولاتة', quantity: 5, progress: 75 },
        { name: 'كيك فانيليا', quantity: 3, progress: 60 }
      ],
      startTime: '10:00',
      estimatedCompletion: '14:00',
      currentTime: '12:30',
      status: 'active',
      notes: 'يتم العمل بشكل طبيعي'
    },
    {
      id: 'ORD-302',
      branch: 'فرع جدة',
      products: [
        { name: 'تارت فراولة', quantity: 8, progress: 90 }
      ],
      startTime: '09:30',
      estimatedCompletion: '13:30',
      currentTime: '12:30',
      status: 'active',
      notes: 'قريب من الانتهاء'
    },
    {
      id: 'ORD-303',
      branch: 'فرع الدمام',
      products: [
        { name: 'كنافة نابلسية', quantity: 10, progress: 30 }
      ],
      startTime: '11:00',
      estimatedCompletion: '15:00',
      currentTime: '12:30',
      status: 'paused',
      notes: 'متوقف مؤقتاً - نقص في المواد الخام'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return { label: 'نشط', className: 'bg-green-100 text-green-800' };
      case 'paused':
        return { label: 'متوقف مؤقتاً', className: 'bg-yellow-100 text-yellow-800' };
      default:
        return { label: status, className: 'bg-gray-100 text-gray-800' };
    }
  };

  const calculateOverallProgress = (products: any[]) => {
    const totalProgress = products.reduce((sum, product) => sum + product.progress, 0);
    return Math.round(totalProgress / products.length);
  };

  return (
    <DashboardLayout 
      title="الطلبات قيد التنفيذ" 
      subtitle="متابعة تقدم الطلبات الحالية"
    >
      <div className="space-y-6">
        {/* إحصائيات سريعة */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-green-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-green-700">
                طلبات نشطة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-800">2</div>
            </CardContent>
          </Card>
          
          <Card className="border-yellow-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-yellow-700">
                متوقفة مؤقتاً
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-800">1</div>
            </CardContent>
          </Card>
          
          <Card className="border-blue-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">
                متوسط التقدم
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-800">68%</div>
            </CardContent>
          </Card>
          
          <Card className="border-purple-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-purple-700">
                وقت متبقي متوقع
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-800">2.5 ساعة</div>
            </CardContent>
          </Card>
        </div>

        {/* قائمة الطلبات قيد التنفيذ */}
        <div className="space-y-4">
          {inProgressOrders.map((order) => {
            const statusBadge = getStatusBadge(order.status);
            const overallProgress = calculateOverallProgress(order.products);
            
            return (
              <Card key={order.id} className="border-orange-200">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <ChefHat className="w-5 h-5 text-orange-600" />
                        {order.id}
                      </CardTitle>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Building2 className="w-4 h-4" />
                          {order.branch}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          بدأ: {order.startTime}
                        </span>
                        <span>متوقع الانتهاء: {order.estimatedCompletion}</span>
                      </div>
                    </div>
                    <Badge className={statusBadge.className}>
                      {statusBadge.label}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* التقدم الإجمالي */}
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">التقدم الإجمالي</span>
                        <span className="text-sm font-bold">{overallProgress}%</span>
                      </div>
                      <Progress value={overallProgress} className="h-2" />
                    </div>

                    {/* تفاصيل المنتجات */}
                    <div>
                      <h4 className="font-medium mb-2">تقدم المنتجات:</h4>
                      <div className="space-y-3">
                        {order.products.map((product, index) => (
                          <div key={index} className="p-3 bg-orange-50 rounded-lg">
                            <div className="flex justify-between items-center mb-2">
                              <span className="font-medium">{product.name}</span>
                              <div className="text-sm text-gray-600">
                                الكمية: {product.quantity}
                              </div>
                            </div>
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-sm">التقدم</span>
                              <span className="text-sm font-bold">{product.progress}%</span>
                            </div>
                            <Progress value={product.progress} className="h-1" />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* ملاحظات */}
                    {order.notes && (
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <p className="text-sm font-medium text-blue-800 mb-1">ملاحظات:</p>
                        <p className="text-sm text-blue-700">{order.notes}</p>
                      </div>
                    )}

                    {/* أزرار التحكم */}
                    <div className="flex gap-2 pt-3 border-t">
                      {order.status === 'active' ? (
                        <>
                          <Button 
                            variant="outline"
                            size="sm"
                            className="border-yellow-200 text-yellow-700 hover:bg-yellow-50"
                          >
                            <PauseCircle className="w-4 h-4 mr-2" />
                            إيقاف مؤقت
                          </Button>
                          <Button 
                            size="sm"
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            إنهاء الطلب
                          </Button>
                        </>
                      ) : (
                        <Button 
                          size="sm"
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <PlayCircle className="w-4 h-4 mr-2" />
                          استئناف العمل
                        </Button>
                      )}
                      <Button variant="outline" size="sm">
                        تحديث التقدم
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default OrdersInProgress;
