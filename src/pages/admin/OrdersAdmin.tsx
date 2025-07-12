
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ShoppingCart, Clock, CheckCircle, XCircle, Filter, Search, Eye, Timer, User } from 'lucide-react';
import { orderService, workflowService, dashboardService } from '@/services';
import { Order } from '@/store/aljoudiaStore';
import { toast } from 'sonner';

const OrdersAdmin = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [orders, setOrders] = useState<Order[]>([]);
  const [metrics, setMetrics] = useState<any>({
    totalOrders: 0,
    pendingOrders: 0,
    completedOrders: 0,
    totalRevenue: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrdersAndMetrics();
  }, []);

  const loadOrdersAndMetrics = async () => {
    try {
      setLoading(true);
      const [ordersData, metricsData] = await Promise.all([
        orderService.getOrders(),
        dashboardService.getDashboardMetrics()
      ]);
      
      setOrders(ordersData);
      setMetrics(metricsData);
    } catch (error) {
      toast.error('فشل في تحميل البيانات');
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveOrder = async (orderId: string) => {
    try {
      await workflowService.reviewOrder(orderId, {
        approved: true,
        feedback: 'تم اعتماد الطلب',
        priority: 'medium'
      });
      
      await loadOrdersAndMetrics();
      toast.success('تم اعتماد الطلب بنجاح');
    } catch (error) {
      toast.error('فشل في اعتماد الطلب');
      console.error('Error approving order:', error);
    }
  };

  const handleRejectOrder = async (orderId: string) => {
    try {
      await workflowService.reviewOrder(orderId, {
        approved: false,
        feedback: 'تم رفض الطلب'
      });
      
      await loadOrdersAndMetrics();
      toast.success('تم رفض الطلب');
    } catch (error) {
      toast.error('فشل في رفض الطلب');
      console.error('Error rejecting order:', error);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusMap = {
      pending: { label: 'في الانتظار', className: 'bg-yellow-100 text-yellow-800' },
      approved: { label: 'معتمد', className: 'bg-blue-100 text-blue-800' },
      in_progress: { label: 'قيد التحضير', className: 'bg-purple-100 text-purple-800' },
      completed: { label: 'مكتمل', className: 'bg-green-100 text-green-800' },
      cancelled: { label: 'ملغي', className: 'bg-red-100 text-red-800' },
      ready: { label: 'جاهز للتسليم', className: 'bg-emerald-100 text-emerald-800' }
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
    return matchesSearch && matchesStatus;
  });

  const getOrdersByStatus = (status: string) => {
    return orders.filter(order => order.status === status);
  };

  if (loading) {
    return (
      <DashboardLayout title="طلبات الفروع" subtitle="جاري تحميل البيانات...">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="طلبات الفروع" subtitle="متابعة وإدارة جميع طلبات الفروع">
      <div className="space-y-6">
        {/* الإحصائيات السريعة */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي الطلبات</p>
                  <p className="text-2xl font-bold text-emerald-600">{metrics.totalOrders}</p>
                </div>
                <ShoppingCart className="w-8 h-8 text-emerald-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">في الانتظار</p>
                  <p className="text-2xl font-bold text-yellow-600">{metrics.pendingOrders}</p>
                </div>
                <Clock className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">قيد التحضير</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {getOrdersByStatus('in_progress').length}
                  </p>
                </div>
                <Timer className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">مكتملة</p>
                  <p className="text-2xl font-bold text-green-600">{metrics.completedOrders}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">الإيرادات اليوم</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {metrics.dailyRevenue?.toLocaleString() || 0} ر.س
                  </p>
                </div>
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="all">جميع الطلبات</TabsTrigger>
            <TabsTrigger value="pending">في الانتظار</TabsTrigger>
            <TabsTrigger value="approved">معتمدة</TabsTrigger>
            <TabsTrigger value="in_progress">قيد التحضير</TabsTrigger>
            <TabsTrigger value="completed">مكتملة</TabsTrigger>
            <TabsTrigger value="ready">جاهزة للتسليم</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        placeholder="البحث في الطلبات..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pr-10"
                      />
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="all">جميع الحالات</option>
                      <option value="pending">في الانتظار</option>
                      <option value="approved">معتمد</option>
                      <option value="in_progress">قيد التحضير</option>
                      <option value="completed">مكتمل</option>
                      <option value="ready">جاهز للتسليم</option>
                    </select>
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
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                              <p><strong>الفرع:</strong> {order.branchName}</p>
                              <p><strong>التاريخ:</strong> {new Date(order.createdAt).toLocaleDateString('ar-SA')}</p>
                              <p><strong>عدد المنتجات:</strong> {order.products.length}</p>
                              <p><strong>تاريخ التسليم المطلوب:</strong> {new Date(order.requestedDeliveryDate).toLocaleDateString('ar-SA')}</p>
                            </div>
                            
                            <div className="mt-2">
                              <p className="text-sm text-gray-600"><strong>المنتجات:</strong></p>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {order.products.map((product, index) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    {product.productName} × {product.quantity}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex flex-col justify-between items-end gap-2">
                            <span className="text-2xl font-bold text-emerald-600">
                              {order.totalAmount.toLocaleString()} ر.س
                            </span>
                            
                            <div className="flex gap-2">
                              <Button variant="outline" size="sm">
                                <Eye className="w-4 h-4 ml-1" />
                                عرض
                              </Button>
                              {order.status === 'pending' && (
                                <>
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
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  
                  {filteredOrders.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <ShoppingCart className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p>لا توجد طلبات متطابقة مع البحث</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* باقي التبويبات */}
          {['pending', 'approved', 'in_progress', 'completed', 'ready'].map(status => (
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
                                {order.priority && (
                                  <Badge className={getPriorityBadge(order.priority).className}>
                                    {getPriorityBadge(order.priority).label}
                                  </Badge>
                                )}
                              </div>
                              
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                                <p><strong>الفرع:</strong> {order.branchName}</p>
                                <p><strong>التاريخ:</strong> {new Date(order.createdAt).toLocaleDateString('ar-SA')}</p>
                                <p><strong>المنتجات:</strong> {order.products.map(p => p.productName).join(', ')}</p>
                              </div>
                            </div>
                            
                            <div className="flex flex-col justify-between items-end gap-2">
                              <span className="text-2xl font-bold text-emerald-600">
                                {order.totalAmount.toLocaleString()} ر.س
                              </span>
                              
                              <Button variant="outline" size="sm">
                                <Eye className="w-4 h-4 ml-1" />
                                عرض التفاصيل
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                    
                    {getOrdersByStatus(status).length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        <User className="w-12 h-12 mx-auto mb-2 opacity-50" />
                        <p>لا توجد طلبات في هذه الحالة</p>
                      </div>
                    )}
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
