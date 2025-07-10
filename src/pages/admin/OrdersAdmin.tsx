
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  ShoppingCart, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Search, 
  Eye,
  Filter,
  FileText,
  Package,
  AlertTriangle,
  Truck,
  CalendarDays
} from 'lucide-react';
import { aljoudiaStore } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

const OrdersAdmin = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [branchFilter, setBranchFilter] = useState('all');
  const [orders, setOrders] = useState(aljoudiaStore.getOrders());
  const [branches] = useState(aljoudiaStore.getBranches());
  const { toast } = useToast();

  useEffect(() => {
    const loadData = () => {
      setOrders(aljoudiaStore.getOrders());
    };
    
    // تحديث البيانات كل 5 ثوانٍ
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleApproveOrder = (orderId: string) => {
    try {
      const order = orders.find(o => o.id === orderId);
      if (!order) return;

      // تحديث حالة الطلب
      aljoudiaStore.updateOrderStatus(orderId, 'approved');
      
      // إنشاء مهام للشيف حسب المنتجات
      order.products.forEach(product => {
        const productDetails = aljoudiaStore.getProducts().find(p => p.id === product.productId);
        if (productDetails) {
          aljoudiaStore.addTask({
            orderId: orderId,
            productId: product.productId,
            productName: product.productName,
            quantity: product.quantity,
            departmentId: productDetails.departmentId || 'general',
            assignedTo: '', // سيتم تخصيصه لاحقاً
            status: 'assigned',
            priority: order.priority || 'medium',
            notes: `إنتاج ${product.quantity} من ${product.productName}`,
            dueDate: order.requestedDeliveryDate
          });
        }
      });

      // إضافة إشعار للإنتاج
      aljoudiaStore.addNotification({
        userId: 'technical',
        title: 'تم اعتماد طلب جديد',
        message: `تم اعتماد الطلب ${order.id} من ${order.branchName}`,
        type: 'success',
        isRead: false
      });

      toast({
        title: "تم اعتماد الطلب بنجاح",
        description: "تم إرسال المهام للأقسام المختصة"
      });

      setOrders(aljoudiaStore.getOrders());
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
          userId: order.branchId,
          title: 'تم رفض الطلب',
          message: `تم رفض الطلب ${order.id}`,
          type: 'error',
          isRead: false
        });
      }

      toast({
        title: "تم رفض الطلب",
        description: "تم إشعار الفرع بالرفض"
      });

      setOrders(aljoudiaStore.getOrders());
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء رفض الطلب",
        variant: "destructive"
      });
    }
  };

  const handleReadyForDelivery = (orderId: string) => {
    try {
      aljoudiaStore.updateOrderStatus(orderId, 'ready_for_delivery');
      
      const order = orders.find(o => o.id === orderId);
      if (order) {
        // إضافة إشعار للفرع
        aljoudiaStore.addNotification({
          userId: order.branchId,
          title: 'الطلب جاهز للاستلام',
          message: `الطلب ${order.id} جاهز للاستلام من المصنع`,
          type: 'info',
          isRead: false
        });
      }

      toast({
        title: "الطلب جاهز للتسليم",
        description: "تم إشعار الفرع بجاهزية الطلب"
      });

      setOrders(aljoudiaStore.getOrders());
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء تحديث حالة الطلب",
        variant: "destructive"
      });
    }
  };

  const getStatusBadge = (status: string) => {
    const statusMap = {
      pending: { label: 'في الانتظار', className: 'bg-yellow-100 text-yellow-800' },
      approved: { label: 'معتمد', className: 'bg-blue-100 text-blue-800' },
      in_progress: { label: 'قيد الإنتاج', className: 'bg-purple-100 text-purple-800' },
      ready: { label: 'جاهز للتسليم', className: 'bg-orange-100 text-orange-800' },
      ready_for_delivery: { label: 'جاهز للاستلام', className: 'bg-orange-100 text-orange-800' },
      completed: { label: 'مكتمل', className: 'bg-green-100 text-green-800' },
      cancelled: { label: 'ملغي', className: 'bg-red-100 text-red-800' }
    };
    return statusMap[status as keyof typeof statusMap] || statusMap.pending;
  };

  const getPriorityBadge = (priority: string) => {
    const priorityMap = {
      high: { label: 'عالية', className: 'bg-red-500 text-white' },
      medium: { label: 'متوسطة', className: 'bg-orange-500 text-white' },
      low: { label: 'منخفضة', className: 'bg-gray-500 text-white' }
    };
    return priorityMap[priority as keyof typeof priorityMap] || priorityMap.medium;
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.branchName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    const matchesBranch = branchFilter === 'all' || order.branchId === branchFilter;
    return matchesSearch && matchesStatus && matchesBranch;
  });

  const getOrdersByStatus = (status: string) => {
    return orders.filter(order => order.status === status);
  };

  const stats = [
    {
      title: 'إجمالي الطلبات',
      value: orders.length,
      icon: ShoppingCart,
      color: 'emerald'
    },
    {
      title: 'في الانتظار',
      value: getOrdersByStatus('pending').length,
      icon: Clock,
      color: 'yellow'
    },
    {
      title: 'قيد الإنتاج',
      value: getOrdersByStatus('in_progress').length,
      icon: Package,
      color: 'purple'
    },
    {
      title: 'جاهز للتسليم',
      value: getOrdersByStatus('ready').length + getOrdersByStatus('ready_for_delivery').length,
      icon: Truck,
      color: 'blue'
    },
    {
      title: 'مكتملة',
      value: getOrdersByStatus('completed').length,
      icon: CheckCircle,
      color: 'green'
    }
  ];

  return (
    <DashboardLayout title="إدارة طلبات الفروع" subtitle="متابعة وإدارة جميع طلبات الفروع">
      <div className="space-y-6" dir="rtl">
        {/* الإحصائيات السريعة */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">{stat.title}</p>
                      <p className={`text-2xl font-bold text-${stat.color}-600`}>{stat.value}</p>
                    </div>
                    <Icon className={`w-8 h-8 text-${stat.color}-600`} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="all">جميع الطلبات</TabsTrigger>
            <TabsTrigger value="pending">في الانتظار</TabsTrigger>
            <TabsTrigger value="approved">معتمدة</TabsTrigger>
            <TabsTrigger value="in_progress">قيد الإنتاج</TabsTrigger>
            <TabsTrigger value="ready">جاهزة</TabsTrigger>
            <TabsTrigger value="completed">مكتملة</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        placeholder="البحث في الطلبات..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Select value={branchFilter} onValueChange={setBranchFilter}>
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="جميع الفروع" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">جميع الفروع</SelectItem>
                        {branches.map(branch => (
                          <SelectItem key={branch.id} value={branch.id}>{branch.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="جميع الحالات" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">جميع الحالات</SelectItem>
                        <SelectItem value="pending">في الانتظار</SelectItem>
                        <SelectItem value="approved">معتمد</SelectItem>
                        <SelectItem value="in_progress">قيد الإنتاج</SelectItem>
                        <SelectItem value="ready">جاهز</SelectItem>
                        <SelectItem value="completed">مكتمل</SelectItem>
                        <SelectItem value="cancelled">ملغي</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4">
                  {filteredOrders.map((order) => (
                    <Card key={order.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex flex-col lg:flex-row justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-medium text-lg">{order.id}</h3>
                              <Badge className={getStatusBadge(order.status).className}>
                                {getStatusBadge(order.status).label}
                              </Badge>
                              {order.priority && (
                                <Badge className={getPriorityBadge(order.priority).className}>
                                  {getPriorityBadge(order.priority).label}
                                </Badge>
                              )}
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600 mb-3">
                              <p><strong>الفرع:</strong> {order.branchName}</p>
                              <p><strong>التاريخ:</strong> {new Date(order.createdAt).toLocaleDateString('ar-SA')}</p>
                              <p><strong>عدد المنتجات:</strong> {order.products.length}</p>
                              <p><strong>تاريخ التسليم المطلوب:</strong> {new Date(order.requestedDeliveryDate).toLocaleDateString('ar-SA')}</p>
                            </div>

                            <div className="space-y-2">
                              <h4 className="font-medium text-gray-700">المنتجات:</h4>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                {order.products.map((product, index) => (
                                  <div key={index} className="flex justify-between bg-gray-50 p-2 rounded">
                                    <span className="font-medium">{product.productName}</span>
                                    <span className="text-gray-600">الكمية: {product.quantity}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {order.notes && (
                              <div className="mt-3 p-2 bg-blue-50 rounded">
                                <p className="text-sm text-blue-800"><strong>ملاحظات:</strong> {order.notes}</p>
                              </div>
                            )}
                          </div>
                          
                          <div className="flex flex-col justify-between items-end gap-2">
                            <span className="text-2xl font-bold text-emerald-600">
                              {order.totalAmount} ر.س
                            </span>
                            
                            <div className="flex flex-col gap-2">
                              <Button variant="outline" size="sm">
                                <Eye className="w-4 h-4 ml-1" />
                                عرض التفاصيل
                              </Button>
                              
                              {order.status === 'pending' && (
                                <div className="flex gap-2">
                                  <Button 
                                    size="sm" 
                                    className="bg-green-600 hover:bg-green-700"
                                    onClick={() => handleApproveOrder(order.id)}
                                  >
                                    <CheckCircle className="w-4 h-4 ml-1" />
                                    اعتماد
                                  </Button>
                                  <Button 
                                    variant="outline" 
                                    size="sm" 
                                    className="text-red-600 hover:text-red-700"
                                    onClick={() => handleRejectOrder(order.id)}
                                  >
                                    <XCircle className="w-4 h-4 ml-1" />
                                    رفض
                                  </Button>
                                </div>
                              )}

                              {order.status === 'in_progress' && (
                                <Button 
                                  size="sm" 
                                  className="bg-blue-600 hover:bg-blue-700"
                                  onClick={() => handleReadyForDelivery(order.id)}
                                >
                                  <Truck className="w-4 h-4 ml-1" />
                                  جاهز للتسليم
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {filteredOrders.length === 0 && (
                  <div className="text-center py-12">
                    <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد طلبات</h3>
                    <p className="text-gray-600">لم يتم العثور على طلبات تطابق البحث الحالي</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* باقي التبويبات مع نفس التصميم */}
          {['pending', 'approved', 'in_progress', 'ready', 'completed'].map(status => (
            <TabsContent key={status} value={status} className="space-y-4">
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {getOrdersByStatus(status).map((order) => (
                      <Card key={order.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex flex-col lg:flex-row justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h3 className="font-medium text-lg">{order.id}</h3>
                                <Badge className={getStatusBadge(order.status).className}>
                                  {getStatusBadge(order.status).label}
                                </Badge>
                              </div>
                              
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                                <p><strong>الفرع:</strong> {order.branchName}</p>
                                <p><strong>التاريخ:</strong> {new Date(order.createdAt).toLocaleDateString('ar-SA')}</p>
                                <p><strong>المنتجات:</strong> {order.products.map(p => p.productName).join(', ')}</p>
                              </div>
                            </div>
                            
                            <div className="flex flex-col justify-between items-end gap-2">
                              <span className="text-2xl font-bold text-emerald-600">
                                {order.totalAmount} ر.س
                              </span>
                              
                              <Button variant="outline" size="sm">
                                <Eye className="w-4 h-4 ml-1" />
                                عرض
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default OrdersAdmin;
