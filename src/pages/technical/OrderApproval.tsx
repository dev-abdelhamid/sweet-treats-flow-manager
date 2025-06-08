
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  AlertTriangle,
  Building2,
  ChefHat,
  Package,
  MessageSquare
} from 'lucide-react';

const OrderApproval = () => {
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const [notes, setNotes] = useState('');

  const pendingOrders = [
    {
      id: 'ORD-501',
      branch: 'فرع الرياض',
      department: 'كيك',
      chef: 'أحمد محمد',
      products: [
        { name: 'كيك شوكولاتة', quantity: 5, estimatedTime: 2 },
        { name: 'كيك فانيليا', quantity: 3, estimatedTime: 1.5 }
      ],
      priority: 'عالي',
      requestedDate: '2024-06-08',
      notes: 'مطلوب للحفل الخاص',
      status: 'pending_technical'
    },
    {
      id: 'ORD-502',
      branch: 'فرع جدة',
      department: 'شرقي',
      chef: 'فاطمة أحمد',
      products: [
        { name: 'كنافة نابلسية', quantity: 10, estimatedTime: 3 },
        { name: 'بقلاوة بالفستق', quantity: 15, estimatedTime: 2 }
      ],
      priority: 'متوسط',
      requestedDate: '2024-06-09',
      notes: '',
      status: 'pending_technical'
    }
  ];

  const handleApprove = (orderId: string) => {
    console.log(`Approving order: ${orderId}`);
  };

  const handleReject = (orderId: string) => {
    console.log(`Rejecting order: ${orderId} with notes: ${notes}`);
  };

  return (
    <DashboardLayout 
      title="اعتماد الطلبات" 
      subtitle="مراجعة واعتماد طلبات الإنتاج من الفروع"
    >
      <div className="space-y-6">
        {/* الإحصائيات */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-yellow-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-yellow-700">
                في انتظار الاعتماد
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-800">8</div>
            </CardContent>
          </Card>
          
          <Card className="border-green-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-green-700">
                معتمد اليوم
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-800">15</div>
            </CardContent>
          </Card>
          
          <Card className="border-red-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-red-700">
                مرفوض اليوم
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-800">2</div>
            </CardContent>
          </Card>
          
          <Card className="border-blue-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">
                قيد التنفيذ
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-800">12</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="pending" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="pending">في الانتظار</TabsTrigger>
            <TabsTrigger value="approved">معتمد</TabsTrigger>
            <TabsTrigger value="rejected">مرفوض</TabsTrigger>
            <TabsTrigger value="in_production">قيد التنفيذ</TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="space-y-4">
            {pendingOrders.map((order) => (
              <Card key={order.id} className="border-blue-200">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Package className="w-5 h-5 text-blue-600" />
                        {order.id}
                      </CardTitle>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Building2 className="w-4 h-4" />
                          {order.branch}
                        </span>
                        <span className="flex items-center gap-1">
                          <ChefHat className="w-4 h-4" />
                          قسم {order.department} - {order.chef}
                        </span>
                      </div>
                    </div>
                    <Badge 
                      variant={order.priority === 'عالي' ? 'destructive' : 
                              order.priority === 'متوسط' ? 'default' : 'secondary'}
                    >
                      {order.priority}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">المنتجات المطلوبة:</h4>
                      <div className="space-y-2">
                        {order.products.map((product, index) => (
                          <div key={index} className="flex justify-between items-center p-2 bg-blue-50 rounded">
                            <span className="font-medium">{product.name}</span>
                            <div className="flex items-center gap-4 text-sm">
                              <span>الكمية: {product.quantity}</span>
                              <span>الوقت المقدر: {product.estimatedTime} ساعة</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {order.notes && (
                      <div className="p-3 bg-yellow-50 rounded-lg">
                        <div className="flex items-start gap-2">
                          <MessageSquare className="w-4 h-4 text-yellow-600 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-yellow-800">ملاحظات من الفرع:</p>
                            <p className="text-sm text-yellow-700">{order.notes}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="border-t pt-4">
                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                          <label className="text-sm font-medium text-gray-700 mb-2 block">
                            ملاحظات الاعتماد (اختياري):
                          </label>
                          <Textarea
                            placeholder="أضف ملاحظات حول الطلب..."
                            value={selectedOrder === order.id ? notes : ''}
                            onChange={(e) => {
                              setSelectedOrder(order.id);
                              setNotes(e.target.value);
                            }}
                            className="h-20"
                          />
                        </div>
                        
                        <div className="flex flex-col gap-2 sm:min-w-max">
                          <Button 
                            onClick={() => handleApprove(order.id)}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            اعتماد الطلب
                          </Button>
                          <Button 
                            variant="outline"
                            onClick={() => handleReject(order.id)}
                            className="border-red-200 text-red-700 hover:bg-red-50"
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            رفض الطلب
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* باقي التبويبات ستحتوي على طلبات مُفلترة حسب الحالة */}
          <TabsContent value="approved">
            <Card>
              <CardContent className="text-center py-12">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">الطلبات المعتمدة</h3>
                <p className="text-gray-600">سيتم عرض الطلبات المعتمدة هنا</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rejected">
            <Card>
              <CardContent className="text-center py-12">
                <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">الطلبات المرفوضة</h3>
                <p className="text-gray-600">سيتم عرض الطلبات المرفوضة هنا</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="in_production">
            <Card>
              <CardContent className="text-center py-12">
                <Clock className="w-16 h-16 text-blue-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">الطلبات قيد التنفيذ</h3>
                <p className="text-gray-600">سيتم عرض الطلبات قيد التنفيذ هنا</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default OrderApproval;
