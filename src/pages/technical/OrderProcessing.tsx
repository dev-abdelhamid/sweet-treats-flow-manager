
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  ClipboardList, 
  CheckCircle, 
  XCircle, 
  Clock,
  AlertTriangle,
  Send,
  ChefHat
} from 'lucide-react';
import { aljoudiaStore, type Order, type Department, type Chef } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

const OrderProcessing = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [chefs, setChefs] = useState<Chef[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setOrders(aljoudiaStore.getOrders());
    setDepartments(aljoudiaStore.getDepartments());
    setChefs(aljoudiaStore.getChefs());
  };

  const handleApproveOrder = (orderId: string) => {
    try {
      // تحديث حالة الطلب إلى معتمد
      aljoudiaStore.updateOrderStatus(orderId, 'in_progress');
      
      const order = orders.find(o => o.id === orderId);
      if (!order) return;

      // إنشاء مهام للشيفات حسب المنتجات
      order.products.forEach(product => {
        // العثور على القسم المسؤول عن المنتج
        const productData = aljoudiaStore.getProducts().find(p => p.id === product.productId);
        const department = departments.find(d => d.id === productData?.departmentId);
        
        if (department && department.chefId) {
          // إنشاء مهمة للشيف
          aljoudiaStore.addTask({
            orderId,
            chefId: department.chefId,
            departmentId: department.id,
            productId: product.productId,
            productName: product.productName,
            quantity: product.quantity,
            status: 'assigned',
            priority: order.priority || 'medium',
            dueDate: order.requestedDeliveryDate,
            notes: `مهمة من الطلب ${orderId}`
          });

          // إضافة إشعار للشيف
          aljoudiaStore.addNotification({
            userId: department.chefId,
            title: 'مهمة جديدة مسندة',
            message: `تم تكليفك بمهمة جديدة: ${product.productName} (الكمية: ${product.quantity})`,
            type: 'info',
            isRead: false,
          });
        }
      });

      // إضافة إشعار للفرع
      aljoudiaStore.addNotification({
        userId: `branch-${order.branchId}`,
        title: 'تم اعتماد الطلب',
        message: `تم اعتماد طلبك ${orderId} وبدء عملية الإنتاج`,
        type: 'success',
        isRead: false,
      });

      loadData();
      toast({
        title: "تم اعتماد الطلب",
        description: "تم اعتماد الطلب وإرسال المهام للشيفات"
      });
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء اعتماد الطلب",
        variant: "destructive"
      });
    }
  };

  const handleRejectOrder = (orderId: string) => {
    try {
      aljoudiaStore.updateOrderStatus(orderId, 'cancelled');
      
      const order = orders.find(o => o.id === orderId);
      if (order) {
        // إضافة إشعار للفرع
        aljoudiaStore.addNotification({
          userId: `branch-${order.branchId}`,
          title: 'تم رفض الطلب',
          message: `تم رفض طلبك ${orderId}`,
          type: 'error',
          isRead: false,
        });
      }

      loadData();
      toast({
        title: "تم رفض الطلب",
        description: "تم رفض الطلب وإرسال إشعار للفرع"
      });
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء رفض الطلب",
        variant: "destructive"
      });
    }
  };

  const getStatusBadge = (status: string) => {
    const statusMap = {
      pending: { label: 'في الانتظار', className: 'bg-yellow-100 text-yellow-800' },
      in_progress: { label: 'قيد التنفيذ', className: 'bg-blue-100 text-blue-800' },
      ready: { label: 'جاهز للتسليم', className: 'bg-purple-100 text-purple-800' },
      completed: { label: 'مكتمل', className: 'bg-green-100 text-green-800' },
      cancelled: { label: 'ملغي', className: 'bg-red-100 text-red-800' }
    };
    return statusMap[status as keyof typeof statusMap] || statusMap.pending;
  };

  const getPriorityBadge = (priority?: string) => {
    const priorityMap = {
      high: { label: 'عالية', className: 'bg-red-100 text-red-800' },
      medium: { label: 'متوسطة', className: 'bg-yellow-100 text-yellow-800' },
      low: { label: 'منخفضة', className: 'bg-green-100 text-green-800' }
    };
    return priorityMap[priority as keyof typeof priorityMap] || priorityMap.medium;
  };

  const getOrdersByStatus = (status: string) => {
    return orders.filter(order => order.status === status);
  };

  const getOrdersStats = () => {
    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    const inProgressOrders = orders.filter(o => o.status === 'in_progress').length;
    const readyOrders = orders.filter(o => o.status === 'ready').length;
    const completedOrders = orders.filter(o => o.status === 'completed').length;
    
    return { pendingOrders, inProgressOrders, readyOrders, completedOrders };
  };

  const stats = getOrdersStats();

  return (
    <DashboardLayout title="معالجة الطلبات" subtitle="مراجعة واعتماد طلبات الفروع">
      <div className="space-y-6">
        {/* الإحصائيات السريعة */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">طلبات معلقة</p>
                  <p className="text-2xl font-bold text-yellow-600">{stats.pendingOrders}</p>
                </div>
                <Clock className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">قيد التنفيذ</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.inProgressOrders}</p>
                </div>
                <ClipboardList className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">جاهزة للتسليم</p>
                  <p className="text-2xl font-bold text-purple-600">{stats.readyOrders}</p>
                </div>
                <Send className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">مكتملة</p>
                  <p className="text-2xl font-bold text-green-600">{stats.completedOrders}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="pending" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="pending">معلقة ({stats.pendingOrders})</TabsTrigger>
            <TabsTrigger value="in_progress">قيد التنفيذ ({stats.inProgressOrders})</TabsTrigger>
            <TabsTrigger value="ready">جاهزة ({stats.readyOrders})</TabsTrigger>
            <TabsTrigger value="completed">مكتملة ({stats.completedOrders})</TabsTrigger>
            <TabsTrigger value="all">الكل</TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  الطلبات المعلقة - تحتاج مراجعة
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">رقم الطلب</TableHead>
                      <TableHead className="text-right">الفرع</TableHead>
                      <TableHead className="text-right">المنتجات</TableHead>
                      <TableHead className="text-right">القيمة الإجمالية</TableHead>
                      <TableHead className="text-right">الأولوية</TableHead>
                      <TableHead className="text-right">تاريخ الطلب</TableHead>
                      <TableHead className="text-center">الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {getOrdersByStatus('pending').map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-medium">{order.id}</TableCell>
                        <TableCell>{order.branchName}</TableCell>
                        <TableCell>
                          <div className="max-w-xs">
                            {order.products.map((product, index) => (
                              <div key={index} className="text-sm">
                                {product.productName} ({product.quantity})
                              </div>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell className="font-medium text-judia-primary">
                          {order.totalAmount} ر.س
                        </TableCell>
                        <TableCell>
                          <Badge className={getPriorityBadge(order.priority).className}>
                            {getPriorityBadge(order.priority).label}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-gray-500">
                          {new Date(order.createdAt).toLocaleDateString('ar-SA')}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2 justify-center">
                            <Dialog open={isDialogOpen && selectedOrder?.id === order.id} 
                                    onOpenChange={(open) => {
                                      setIsDialogOpen(open);
                                      if (open) setSelectedOrder(order);
                                    }}>
                              <DialogTrigger asChild>
                                <Button size="sm" variant="outline">
                                  عرض التفاصيل
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-2xl">
                                <DialogHeader>
                                  <DialogTitle>تفاصيل الطلب {order.id}</DialogTitle>
                                </DialogHeader>
                                
                                <div className="space-y-4">
                                  <div className="grid grid-cols-2 gap-4">
                                    <div>
                                      <label className="text-sm font-medium text-gray-700">الفرع</label>
                                      <p className="text-sm text-gray-900">{order.branchName}</p>
                                    </div>
                                    <div>
                                      <label className="text-sm font-medium text-gray-700">تاريخ التسليم المطلوب</label>
                                      <p className="text-sm text-gray-900">
                                        {new Date(order.requestedDeliveryDate).toLocaleDateString('ar-SA')}
                                      </p>
                                    </div>
                                  </div>

                                  <div>
                                    <label className="text-sm font-medium text-gray-700">المنتجات المطلوبة</label>
                                    <div className="mt-2 space-y-2">
                                      {order.products.map((product, index) => (
                                        <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                          <span>{product.productName}</span>
                                          <div className="text-sm text-gray-600">
                                            <span>الكمية: {product.quantity}</span>
                                            <span className="mx-2">|</span>
                                            <span>السعر: {product.price} ر.س</span>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  </div>

                                  {order.notes && (
                                    <div>
                                      <label className="text-sm font-medium text-gray-700">ملاحظات</label>
                                      <p className="text-sm text-gray-900 mt-1">{order.notes}</p>
                                    </div>
                                  )}

                                  <div className="flex gap-2 pt-4 border-t">
                                    <Button
                                      onClick={() => {
                                        handleApproveOrder(order.id);
                                        setIsDialogOpen(false);
                                      }}
                                      className="bg-green-600 hover:bg-green-700 flex-1"
                                    >
                                      <CheckCircle className="w-4 h-4 ml-2" />
                                      اعتماد الطلب
                                    </Button>
                                    <Button
                                      onClick={() => {
                                        handleRejectOrder(order.id);
                                        setIsDialogOpen(false);
                                      }}
                                      variant="destructive"
                                      className="flex-1"
                                    >
                                      <XCircle className="w-4 h-4 ml-2" />
                                      رفض الطلب
                                    </Button>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                {getOrdersByStatus('pending').length === 0 && (
                  <div className="text-center py-12">
                    <Clock className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد طلبات معلقة</h3>
                    <p className="text-gray-600">جميع الطلبات تم معالجتها</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* باقي التبويبات مشابهة */}
          <TabsContent value="in_progress">
            <Card>
              <CardContent className="p-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">رقم الطلب</TableHead>
                      <TableHead className="text-right">الفرع</TableHead>
                      <TableHead className="text-right">الحالة</TableHead>
                      <TableHead className="text-right">تاريخ الاعتماد</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {getOrdersByStatus('in_progress').map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-medium">{order.id}</TableCell>
                        <TableCell>{order.branchName}</TableCell>
                        <TableCell>
                          <Badge className={getStatusBadge(order.status).className}>
                            {getStatusBadge(order.status).label}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-gray-500">
                          {new Date(order.updatedAt).toLocaleDateString('ar-SA')}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ready">
            <Card>
              <CardContent className="p-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">رقم الطلب</TableHead>
                      <TableHead className="text-right">الفرع</TableHead>
                      <TableHead className="text-right">الحالة</TableHead>
                      <TableHead className="text-right">جاهز للتسليم</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {getOrdersByStatus('ready').map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-medium">{order.id}</TableCell>
                        <TableCell>{order.branchName}</TableCell>
                        <TableCell>
                          <Badge className={getStatusBadge(order.status).className}>
                            {getStatusBadge(order.status).label}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-gray-500">
                          {new Date(order.updatedAt).toLocaleDateString('ar-SA')}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="completed">
            <Card>
              <CardContent className="p-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">رقم الطلب</TableHead>
                      <TableHead className="text-right">الفرع</TableHead>
                      <TableHead className="text-right">الحالة</TableHead>
                      <TableHead className="text-right">تاريخ الإكمال</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {getOrdersByStatus('completed').map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-medium">{order.id}</TableCell>
                        <TableCell>{order.branchName}</TableCell>
                        <TableCell>
                          <Badge className={getStatusBadge(order.status).className}>
                            {getStatusBadge(order.status).label}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-gray-500">
                          {new Date(order.updatedAt).toLocaleDateString('ar-SA')}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="all">
            <Card>
              <CardContent className="p-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">رقم الطلب</TableHead>
                      <TableHead className="text-right">الفرع</TableHead>
                      <TableHead className="text-right">القيمة</TableHead>
                      <TableHead className="text-right">الحالة</TableHead>
                      <TableHead className="text-right">تاريخ الطلب</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {orders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-medium">{order.id}</TableCell>
                        <TableCell>{order.branchName}</TableCell>
                        <TableCell className="font-medium">{order.totalAmount} ر.س</TableCell>
                        <TableCell>
                          <Badge className={getStatusBadge(order.status).className}>
                            {getStatusBadge(order.status).label}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-gray-500">
                          {new Date(order.createdAt).toLocaleDateString('ar-SA')}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default OrderProcessing;
