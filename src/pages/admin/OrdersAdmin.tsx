
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ShoppingCart, Clock, CheckCircle, XCircle, Filter, Search, Eye, Timer, User, Plus } from 'lucide-react';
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
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>رقم الطلب</TableHead>
                      <TableHead>الفرع</TableHead>
                      <TableHead>المنتجات</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>الأولوية</TableHead>
                      <TableHead>المبلغ الإجمالي</TableHead>
                      <TableHead>تاريخ الإنشاء</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredOrders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-medium">{order.id}</TableCell>
                        <TableCell>{order.branchName}</TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {order.products.slice(0, 2).map((product, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {product.productName} × {product.quantity}
                              </Badge>
                            ))}
                            {order.products.length > 2 && (
                              <Badge variant="outline" className="text-xs">
                                +{order.products.length - 2} أكثر
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusBadge(order.status).className}>
                            {getStatusBadge(order.status).label}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {order.priority && (
                            <Badge className={getPriorityBadge(order.priority).className}>
                              {getPriorityBadge(order.priority).label}
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="font-bold text-emerald-600">
                          {order.totalAmount.toLocaleString()} ر.س
                        </TableCell>
                        <TableCell>
                          {new Date(order.createdAt).toLocaleDateString('ar-SA')}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            {order.status === 'pending' && (
                              <>
                                <Button 
                                  size="sm" 
                                  className="bg-green-600 hover:bg-green-700"
                                  onClick={() => handleApproveOrder(order.id)}
                                >
                                  <CheckCircle className="w-4 h-4" />
                                </Button>
                                <Button 
                                  variant="outline" 
                                  size="sm" 
                                  className="text-red-600 hover:text-red-700"
                                  onClick={() => handleRejectOrder(order.id)}
                                >
                                  <XCircle className="w-4 h-4" />
                                </Button>
                              </>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                
                {filteredOrders.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <ShoppingCart className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>لا توجد طلبات متطابقة مع البحث</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* باقي التبويبات */}
          {['pending', 'approved', 'in_progress', 'completed', 'ready'].map(status => (
            <TabsContent key={status} value={status} className="space-y-4">
              <Card>
                <CardContent className="p-6">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>رقم الطلب</TableHead>
                        <TableHead>الفرع</TableHead>
                        <TableHead>المنتجات</TableHead>
                        <TableHead>المبلغ</TableHead>
                        <TableHead>التاريخ</TableHead>
                        <TableHead>الإجراءات</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {getOrdersByStatus(status).map((order) => (
                        <TableRow key={order.id}>
                          <TableCell className="font-medium">{order.id}</TableCell>
                          <TableCell>{order.branchName}</TableCell>
                          <TableCell>
                            {order.products.map(p => p.productName).slice(0, 2).join(', ')}
                            {order.products.length > 2 && ` +${order.products.length - 2} أكثر`}
                          </TableCell>
                          <TableCell className="font-bold text-emerald-600">
                            {order.totalAmount.toLocaleString()} ر.س
                          </TableCell>
                          <TableCell>
                            {new Date(order.createdAt).toLocaleDateString('ar-SA')}
                          </TableCell>
                          <TableCell>
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4 ml-1" />
                              عرض
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  
                  {getOrdersByStatus(status).length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <User className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p>لا توجد طلبات في هذه الحالة</p>
                    </div>
                  )}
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
