import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Factory, 
  CheckCircle, 
  XCircle, 
  Package,
  FileText,
  Building2,
  Calendar
} from 'lucide-react';
import { aljoudiaStore, type Order, type Product, type Department } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

const OrderProcessing = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setOrders(aljoudiaStore.getOrders());
    setProducts(aljoudiaStore.getProducts());
    setDepartments(aljoudiaStore.getDepartments());
  };

  const handleApproveOrder = (orderId: string) => {
    try {
      const order = orders.find(o => o.id === orderId);
      if (!order) return;

      // Update order status to approved
      aljoudiaStore.updateOrderStatus(orderId, 'approved');

      // Create tasks for each product in the order
      order.products.forEach(product => {
        const productDetails = products.find(p => p.id === product.productId);
        if (productDetails) {
          const department = departments.find(d => d.id === productDetails.departmentId);
          if (department && department.chefs.length > 0) {
            const assignedChef = department.chefs[0]; // Assign to first available chef
            
            aljoudiaStore.addTask({
              orderId: order.id,
              productId: product.productId,
              productName: product.productName,
              quantity: product.quantity,
              departmentId: productDetails.departmentId,
              assignedTo: assignedChef,
              status: 'assigned',
              priority: order.priority
            });
          }
        }
      });

      // Send notification to assigned chefs
      order.products.forEach(product => {
        const productDetails = products.find(p => p.id === product.productId);
        if (productDetails) {
          const department = departments.find(d => d.id === productDetails.departmentId);
          if (department && department.chefs.length > 0) {
            const assignedChef = department.chefs[0];
            
            aljoudiaStore.addNotification({
              userId: assignedChef,
              title: 'مهمة جديدة',
              message: `تم تكليفك بإنتاج ${product.productName} للطلب ${order.id}`,
              type: 'info',
              isRead: false
            });
          }
        }
      });

      toast({
        title: "تم اعتماد الطلب",
        description: `تم اعتماد الطلب ${orderId} وإرساله للإنتاج`
      });

      loadData();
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
      
      toast({
        title: "تم رفض الطلب",
        description: `تم رفض الطلب ${orderId} وتم تحديث الحالة`
      });
      
      loadData();
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء رفض الطلب",
        variant: "destructive"
      });
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.branchName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const statusMap = {
      pending: { label: 'في الانتظار', className: 'bg-yellow-100 text-yellow-800' },
      approved: { label: 'معتمد', className: 'bg-green-100 text-green-800' },
      rejected: { label: 'مرفوض', className: 'bg-red-100 text-red-800' },
      in_progress: { label: 'قيد التنفيذ', className: 'bg-blue-100 text-blue-800' },
      completed: { label: 'مكتمل', className: 'bg-purple-100 text-purple-800' },
      ready_for_delivery: { label: 'جاهز للتوصيل', className: 'bg-orange-100 text-orange-800' },
      delivered: { label: 'تم التوصيل', className: 'bg-gray-100 text-gray-800' },
      cancelled: { label: 'ملغي', className: 'bg-red-100 text-red-800' }
    };
    return statusMap[status as keyof typeof statusMap] || statusMap.pending;
  };

  return (
    <DashboardLayout title="معالجة الطلبات" subtitle="اعتماد الطلبات وتحويلها إلى قسم الإنتاج">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row justify-between gap-4">
              <CardTitle>سجل الطلبات</CardTitle>
              <div className="flex items-center gap-2 w-full md:w-auto">
                <div className="relative flex-1">
                  <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="البحث عن طلب..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="جميع الحالات" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">جميع الحالات</SelectItem>
                    <SelectItem value="pending">في الانتظار</SelectItem>
                    <SelectItem value="approved">معتمد</SelectItem>
                    <SelectItem value="in_progress">قيد التنفيذ</SelectItem>
                    <SelectItem value="completed">مكتمل</SelectItem>
                    <SelectItem value="ready_for_delivery">جاهز للتوصيل</SelectItem>
                    <SelectItem value="delivered">تم التوصيل</SelectItem>
                    <SelectItem value="cancelled">ملغي</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right">رقم الطلب</TableHead>
                  <TableHead className="text-right">الفرع</TableHead>
                  <TableHead className="text-right">تاريخ الطلب</TableHead>
                  <TableHead className="text-right">المبلغ الإجمالي</TableHead>
                  <TableHead className="text-right">الحالة</TableHead>
                  <TableHead className="text-center">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.map((order) => {
                  const statusBadge = getStatusBadge(order.status);
                  
                  return (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Building2 className="w-4 h-4 text-gray-500" />
                          {order.branchName}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-gray-500" />
                          {new Date(order.createdAt).toLocaleDateString('ar-SA')}
                        </div>
                      </TableCell>
                      <TableCell>{order.totalAmount} ر.س</TableCell>
                      <TableCell>
                        <Badge className={statusBadge.className}>
                          {statusBadge.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex justify-center gap-2">
                          {order.status === 'pending' && (
                            <>
                              <Button 
                                onClick={() => handleApproveOrder(order.id)}
                                className="bg-green-600 hover:bg-green-700"
                              >
                                <CheckCircle className="w-4 h-4 ml-2" />
                                اعتماد الطلب
                              </Button>
                              <Button 
                                variant="outline"
                                onClick={() => handleRejectOrder(order.id)}
                                className="border-red-200 text-red-700 hover:bg-red-50"
                              >
                                <XCircle className="w-4 h-4 ml-2" />
                                رفض الطلب
                              </Button>
                            </>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>

            {filteredOrders.length === 0 && (
              <div className="text-center py-12">
                <Factory className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد طلبات</h3>
                <p className="text-gray-600">لا توجد طلبات مطابقة لمعايير البحث الحالية.</p>
              </div>
            )}
          </CardContent>
        </Card>

              {/* Stats */}
              <div className="text-center py-12">
                <Factory className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  إجمالي الطلبات الجاهزة
                </h3>
                <p className="text-2xl font-bold text-blue-600">
                  {orders.filter(o => o.status === 'ready_for_delivery').length}
                </p>
              </div>
      </div>
    </DashboardLayout>
  );
};

export default OrderProcessing;
