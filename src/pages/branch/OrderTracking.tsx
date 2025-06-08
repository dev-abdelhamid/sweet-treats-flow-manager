
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Package, 
  Clock, 
  CheckCircle, 
  XCircle,
  AlertTriangle,
  Eye,
  Plus,
  Search,
  RotateCcw
} from 'lucide-react';

const OrderTracking = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [returnReason, setReturnReason] = useState('');
  const [returnNotes, setReturnNotes] = useState('');

  const branchOrders = [
    {
      id: 'ORD-301',
      department: 'كيك',
      chef: 'أحمد محمد',
      products: [
        { name: 'كيك شوكولاتة', quantity: 5 },
        { name: 'كيك فانيليا', quantity: 3 }
      ],
      status: 'completed',
      requestDate: '2024-06-08 09:00',
      approvalDate: '2024-06-08 10:30',
      startDate: '2024-06-08 11:00',
      completionDate: '2024-06-08 14:30',
      estimatedDelivery: '2024-06-08 16:00',
      notes: 'مطلوب للحفل الخاص',
      chefNotes: 'تم التحضير بجودة عالية'
    },
    {
      id: 'ORD-302',
      department: 'شرقي',
      chef: 'فاطمة أحمد',
      products: [
        { name: 'كنافة نابلسية', quantity: 10 },
        { name: 'بقلاوة بالفستق', quantity: 15 }
      ],
      status: 'in_progress',
      requestDate: '2024-06-08 10:00',
      approvalDate: '2024-06-08 11:00',
      startDate: '2024-06-08 12:00',
      completionDate: null,
      estimatedDelivery: '2024-06-08 17:00',
      notes: '',
      chefNotes: 'جاري العمل على التحضير'
    },
    {
      id: 'ORD-303',
      department: 'تارت',
      chef: 'محمد سالم',
      products: [
        { name: 'تارت فراولة', quantity: 8 }
      ],
      status: 'pending_technical',
      requestDate: '2024-06-08 11:00',
      approvalDate: null,
      startDate: null,
      completionDate: null,
      estimatedDelivery: '2024-06-08 18:00',
      notes: 'مطلوب فراولة طازجة',
      chefNotes: ''
    }
  ];

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'pending_technical':
        return { 
          label: 'في انتظار الاعتماد الفني', 
          className: 'bg-yellow-100 text-yellow-800',
          icon: Clock 
        };
      case 'approved':
        return { 
          label: 'معتمد - في انتظار الشيف', 
          className: 'bg-blue-100 text-blue-800',
          icon: CheckCircle 
        };
      case 'in_progress':
        return { 
          label: 'قيد التحضير', 
          className: 'bg-purple-100 text-purple-800',
          icon: Clock 
        };
      case 'completed':
        return { 
          label: 'مكتمل وجاهز للاستلام', 
          className: 'bg-green-100 text-green-800',
          icon: CheckCircle 
        };
      case 'rejected':
        return { 
          label: 'مرفوض', 
          className: 'bg-red-100 text-red-800',
          icon: XCircle 
        };
      default:
        return { 
          label: status, 
          className: 'bg-gray-100 text-gray-800',
          icon: Package 
        };
    }
  };

  const handleReportReturn = (orderId: string) => {
    console.log(`Reporting return for order: ${orderId}`);
    console.log(`Reason: ${returnReason}`);
    console.log(`Notes: ${returnNotes}`);
  };

  const filteredOrders = branchOrders.filter(order =>
    order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout 
      title="متابعة الطلبات" 
      subtitle="متابعة حالة طلبات الفرع وإدارة المرتجعات"
    >
      <div className="space-y-6">
        {/* الإحصائيات */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-yellow-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-yellow-700">
                في الانتظار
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
                جاهز للاستلام
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-800">2</div>
            </CardContent>
          </Card>
          
          <Card className="border-red-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-red-700">
                مرتجعات اليوم
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-800">1</div>
            </CardContent>
          </Card>
        </div>

        {/* البحث وإضافة طلب جديد */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="relative flex-1">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="البحث في الطلبات..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pr-10"
                />
              </div>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Plus className="w-4 h-4 mr-2" />
                طلب جديد
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* قائمة الطلبات */}
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const statusInfo = getStatusInfo(order.status);
            const StatusIcon = statusInfo.icon;
            
            return (
              <Card key={order.id} className="border-purple-200">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Package className="w-5 h-5 text-purple-600" />
                        {order.id} - قسم {order.department}
                      </CardTitle>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                        <span>الشيف: {order.chef}</span>
                        <span>طُلب في: {order.requestDate}</span>
                      </div>
                    </div>
                    <Badge className={statusInfo.className}>
                      <StatusIcon className="w-3 h-3 mr-1" />
                      {statusInfo.label}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* المنتجات */}
                    <div>
                      <h4 className="font-medium mb-2">المنتجات:</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {order.products.map((product, index) => (
                          <div key={index} className="flex justify-between items-center p-2 bg-purple-50 rounded">
                            <span className="font-medium">{product.name}</span>
                            <span className="text-sm text-gray-600">الكمية: {product.quantity}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* تتبع المراحل */}
                    <div>
                      <h4 className="font-medium mb-3">تتبع المراحل:</h4>
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                            <CheckCircle className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1">
                            <span className="font-medium">تم إرسال الطلب</span>
                            <p className="text-sm text-gray-600">{order.requestDate}</p>
                          </div>
                        </div>
                        
                        <div className={`flex items-center gap-3 ${order.approvalDate ? 'opacity-100' : 'opacity-50'}`}>
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                            order.approvalDate ? 'bg-green-500' : 'bg-gray-300'
                          }`}>
                            <CheckCircle className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1">
                            <span className="font-medium">اعتماد فني</span>
                            {order.approvalDate && (
                              <p className="text-sm text-gray-600">{order.approvalDate}</p>
                            )}
                          </div>
                        </div>
                        
                        <div className={`flex items-center gap-3 ${order.startDate ? 'opacity-100' : 'opacity-50'}`}>
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                            order.startDate ? 'bg-green-500' : 'bg-gray-300'
                          }`}>
                            <Clock className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1">
                            <span className="font-medium">بدء التحضير</span>
                            {order.startDate && (
                              <p className="text-sm text-gray-600">{order.startDate}</p>
                            )}
                          </div>
                        </div>
                        
                        <div className={`flex items-center gap-3 ${order.completionDate ? 'opacity-100' : 'opacity-50'}`}>
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                            order.completionDate ? 'bg-green-500' : 'bg-gray-300'
                          }`}>
                            <CheckCircle className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1">
                            <span className="font-medium">اكتمال التحضير</span>
                            {order.completionDate && (
                              <p className="text-sm text-gray-600">{order.completionDate}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* ملاحظات */}
                    {(order.notes || order.chefNotes) && (
                      <div className="space-y-2">
                        {order.notes && (
                          <div className="p-3 bg-blue-50 rounded-lg">
                            <p className="text-sm font-medium text-blue-800">ملاحظات الفرع:</p>
                            <p className="text-sm text-blue-700">{order.notes}</p>
                          </div>
                        )}
                        {order.chefNotes && (
                          <div className="p-3 bg-orange-50 rounded-lg">
                            <p className="text-sm font-medium text-orange-800">ملاحظات الشيف:</p>
                            <p className="text-sm text-orange-700">{order.chefNotes}</p>
                          </div>
                        )}
                      </div>
                    )}

                    {/* الإجراءات */}
                    <div className="border-t pt-4">
                      <div className="flex flex-col sm:flex-row gap-4 justify-between">
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-2" />
                            عرض التفاصيل
                          </Button>
                        </div>
                        
                        {order.status === 'completed' && (
                          <div className="flex gap-2">
                            <Button 
                              variant="outline" 
                              size="sm"
                              className="border-red-200 text-red-700 hover:bg-red-50"
                            >
                              <RotateCcw className="w-4 h-4 mr-2" />
                              الإبلاغ عن مرتجع
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* نموذج الإبلاغ عن مرتجع */}
                    {order.status === 'completed' && (
                      <div className="border-t pt-4 space-y-4">
                        <h5 className="font-medium text-red-700">الإبلاغ عن مرتجع:</h5>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-medium text-gray-700 mb-2 block">
                              سبب المرتجع:
                            </label>
                            <Select value={returnReason} onValueChange={setReturnReason}>
                              <SelectTrigger>
                                <SelectValue placeholder="اختر سبب المرتجع" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="quality">مشكلة في الجودة</SelectItem>
                                <SelectItem value="wrong_order">طلب خاطئ</SelectItem>
                                <SelectItem value="damaged">تلف أثناء النقل</SelectItem>
                                <SelectItem value="customer_complaint">شكوى العميل</SelectItem>
                                <SelectItem value="other">أخرى</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div>
                            <label className="text-sm font-medium text-gray-700 mb-2 block">
                              تفاصيل إضافية:
                            </label>
                            <Textarea
                              placeholder="أضف تفاصيل حول المرتجع..."
                              value={returnNotes}
                              onChange={(e) => setReturnNotes(e.target.value)}
                              className="h-10"
                            />
                          </div>
                        </div>
                        
                        <Button 
                          onClick={() => handleReportReturn(order.id)}
                          className="bg-red-600 hover:bg-red-700"
                          disabled={!returnReason}
                        >
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          إرسال بلاغ المرتجع
                        </Button>
                      </div>
                    )}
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

export default OrderTracking;
