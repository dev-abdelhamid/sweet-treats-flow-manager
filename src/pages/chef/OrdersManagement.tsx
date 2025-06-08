
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  ChefHat,
  Package,
  Building2,
  MessageSquare,
  PlayCircle,
  PauseCircle
} from 'lucide-react';

const OrdersManagement = () => {
  const [notes, setNotes] = useState<{[key: string]: string}>({});
  
  // طلبات خاصة بالشيف (حسب قسمه)
  const chefOrders = [
    {
      id: 'ORD-401',
      branch: 'فرع الرياض',
      department: 'كيك', // قسم الشيف
      products: [
        { name: 'كيك شوكولاتة', quantity: 5, estimatedTime: 2 },
        { name: 'كيك فانيليا', quantity: 3, estimatedTime: 1.5 }
      ],
      priority: 'عالي',
      requestedDate: '2024-06-08',
      branchNotes: 'مطلوب للحفل الخاص',
      technicalNotes: 'معتمد من الإدارة الفنية',
      status: 'approved_for_chef',
      approvedAt: '2024-06-08 10:30'
    },
    {
      id: 'ORD-402',
      branch: 'فرع جدة',
      department: 'كيك',
      products: [
        { name: 'تارت فراولة', quantity: 8, estimatedTime: 3 }
      ],
      priority: 'متوسط',
      requestedDate: '2024-06-09',
      branchNotes: '',
      technicalNotes: 'استخدام فراولة طازجة',
      status: 'in_progress',
      approvedAt: '2024-06-08 09:15',
      startedAt: '2024-06-08 11:00'
    }
  ];

  const handleAcceptOrder = (orderId: string) => {
    console.log(`Chef accepting order: ${orderId}`);
  };

  const handleRejectOrder = (orderId: string) => {
    console.log(`Chef rejecting order: ${orderId} with notes: ${notes[orderId]}`);
  };

  const handleStartProduction = (orderId: string) => {
    console.log(`Starting production for order: ${orderId}`);
  };

  const handleCompleteOrder = (orderId: string) => {
    console.log(`Completing order: ${orderId}`);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved_for_chef':
        return { label: 'معتمد - في انتظار الموافقة', className: 'bg-yellow-100 text-yellow-800' };
      case 'accepted_by_chef':
        return { label: 'مقبول من الشيف', className: 'bg-blue-100 text-blue-800' };
      case 'in_progress':
        return { label: 'قيد التحضير', className: 'bg-purple-100 text-purple-800' };
      case 'completed':
        return { label: 'مكتمل', className: 'bg-green-100 text-green-800' };
      case 'rejected_by_chef':
        return { label: 'مرفوض من الشيف', className: 'bg-red-100 text-red-800' };
      default:
        return { label: status, className: 'bg-gray-100 text-gray-800' };
    }
  };

  return (
    <DashboardLayout 
      title="إدارة طلبات الإنتاج" 
      subtitle="طلبات قسم الكيك المعتمدة للتنفيذ"
    >
      <div className="space-y-6">
        {/* الإحصائيات */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-yellow-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-yellow-700">
                طلبات جديدة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-800">3</div>
            </CardContent>
          </Card>
          
          <Card className="border-purple-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-purple-700">
                قيد التحضير
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-800">5</div>
            </CardContent>
          </Card>
          
          <Card className="border-green-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-green-700">
                مكتمل اليوم
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-800">12</div>
            </CardContent>
          </Card>
          
          <Card className="border-orange-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-orange-700">
                كفاءة الإنجاز
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-800">95%</div>
            </CardContent>
          </Card>
        </div>

        {/* قائمة الطلبات */}
        <div className="space-y-4">
          {chefOrders.map((order) => {
            const statusBadge = getStatusBadge(order.status);
            
            return (
              <Card key={order.id} className="border-orange-200">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <ChefHat className="w-5 h-5 text-orange-600" />
                        {order.id} - قسم {order.department}
                      </CardTitle>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Building2 className="w-4 h-4" />
                          {order.branch}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          معتمد: {order.approvedAt}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Badge 
                        variant={order.priority === 'عالي' ? 'destructive' : 
                                order.priority === 'متوسط' ? 'default' : 'secondary'}
                      >
                        {order.priority}
                      </Badge>
                      <Badge className={statusBadge.className}>
                        {statusBadge.label}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">المنتجات المطلوبة:</h4>
                      <div className="space-y-2">
                        {order.products.map((product, index) => (
                          <div key={index} className="flex justify-between items-center p-3 bg-orange-50 rounded">
                            <span className="font-medium">{product.name}</span>
                            <div className="flex items-center gap-4 text-sm">
                              <span>الكمية: {product.quantity}</span>
                              <span>الوقت المقدر: {product.estimatedTime} ساعة</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* ملاحظات الفرع */}
                    {order.branchNotes && (
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <div className="flex items-start gap-2">
                          <MessageSquare className="w-4 h-4 text-blue-600 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-blue-800">ملاحظات من الفرع:</p>
                            <p className="text-sm text-blue-700">{order.branchNotes}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ملاحظات الإدارة الفنية */}
                    {order.technicalNotes && (
                      <div className="p-3 bg-green-50 rounded-lg">
                        <div className="flex items-start gap-2">
                          <MessageSquare className="w-4 h-4 text-green-600 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-green-800">ملاحظات الإدارة الفنية:</p>
                            <p className="text-sm text-green-700">{order.technicalNotes}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* إجراءات الشيف */}
                    <div className="border-t pt-4">
                      {order.status === 'approved_for_chef' && (
                        <div className="space-y-4">
                          <div>
                            <label className="text-sm font-medium text-gray-700 mb-2 block">
                              ملاحظات الشيف (اختياري):
                            </label>
                            <Textarea
                              placeholder="أضف ملاحظات حول الطلب أو أسباب الرفض..."
                              value={notes[order.id] || ''}
                              onChange={(e) => setNotes({...notes, [order.id]: e.target.value})}
                              className="h-20"
                            />
                          </div>
                          
                          <div className="flex gap-2">
                            <Button 
                              onClick={() => handleAcceptOrder(order.id)}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              <CheckCircle className="w-4 h-4 mr-2" />
                              قبول الطلب
                            </Button>
                            <Button 
                              variant="outline"
                              onClick={() => handleRejectOrder(order.id)}
                              className="border-red-200 text-red-700 hover:bg-red-50"
                            >
                              <XCircle className="w-4 h-4 mr-2" />
                              رفض الطلب
                            </Button>
                          </div>
                        </div>
                      )}

                      {order.status === 'accepted_by_chef' && (
                        <div className="flex gap-2">
                          <Button 
                            onClick={() => handleStartProduction(order.id)}
                            className="bg-purple-600 hover:bg-purple-700"
                          >
                            <PlayCircle className="w-4 h-4 mr-2" />
                            بدء التحضير
                          </Button>
                        </div>
                      )}

                      {order.status === 'in_progress' && (
                        <div className="flex gap-2">
                          <Button 
                            onClick={() => handleCompleteOrder(order.id)}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            إنهاء التحضير
                          </Button>
                          <Button variant="outline">
                            <PauseCircle className="w-4 h-4 mr-2" />
                            إيقاف مؤقت
                          </Button>
                        </div>
                      )}

                      {order.status === 'completed' && (
                        <div className="text-center py-4">
                          <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                          <p className="text-green-700 font-medium">تم إنهاء التحضير بنجاح</p>
                        </div>
                      )}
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

export default OrdersManagement;
