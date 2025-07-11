
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Package, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { aljoudiaStore, type Order, type Branch, type Product } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

const ProductionOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setOrders(aljoudiaStore.getOrders());
    setBranches(aljoudiaStore.getBranches());
    setProducts(aljoudiaStore.getProducts());
  };

  const handleApproveOrder = (orderId: string) => {
    try {
      aljoudiaStore.updateOrderStatus(orderId, 'approved');
      
      // Create task for chef
      const order = orders.find(o => o.id === orderId);
      if (order) {
        // Find appropriate department and chef
        const departments = aljoudiaStore.getDepartments();
        const chefs = aljoudiaStore.getChefs();
        
        order.items.forEach(item => {
          const product = products.find(p => p.id === item.productId);
          if (product && product.departmentId) {
            const availableChef = chefs.find(c => 
              c.departmentId === product.departmentId && c.status === 'active'
            );
            
            if (availableChef) {
              aljoudiaStore.addTask({
                orderId: orderId,
                productId: item.productId,
                assignedTo: availableChef.id,
                departmentId: product.departmentId,
                quantity: item.quantity,
                status: 'pending',
                priority: 'medium',
                estimatedTime: 120, // 2 hours default
                description: `إنتاج ${item.quantity} من ${product.name}`,
              });
            }
          }
        });
      }

      toast({
        title: "تم الموافقة على الطلب",
        description: "تم الموافقة على الطلب وتحويله للإنتاج"
      });
      
      loadData();
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء الموافقة على الطلب",
        variant: "destructive"
      });
    }
  };

  const handleRejectOrder = (orderId: string) => {
    try {
      aljoudiaStore.updateOrderStatus(orderId, 'rejected');
      toast({
        title: "تم رفض الطلب",
        description: "تم رفض الطلب وإشعار الفرع"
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

  const getBranchName = (branchId: string) => {
    const branch = branches.find(b => b.id === branchId);
    return branch?.name || 'غير محدد';
  };

  const getProductName = (productId: string) => {
    const product = products.find(p => p.id === productId);
    return product?.name || 'غير محدد';
  };

  const getStatusBadge = (status: string) => {
    const statusMap = {
      pending: { label: 'قيد المراجعة', className: 'bg-yellow-100 text-yellow-800', icon: Clock },
      approved: { label: 'موافق عليه', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      rejected: { label: 'مرفوض', className: 'bg-red-100 text-red-800', icon: AlertCircle },
      in_progress: { label: 'قيد التنفيذ', className: 'bg-blue-100 text-blue-800', icon: Package },
      completed: { label: 'مكتمل', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      ready_for_delivery: { label: 'جاهز للتسليم', className: 'bg-purple-100 text-purple-800', icon: Package },
      delivered: { label: 'تم التسليم', className: 'bg-gray-100 text-gray-800', icon: CheckCircle },
      cancelled: { label: 'ملغي', className: 'bg-red-100 text-red-800', icon: AlertCircle }
    };
    return statusMap[status as keyof typeof statusMap] || statusMap.pending;
  };

  const filteredOrders = orders.filter(order =>
    getBranchName(order.branchId).toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.items.some(item => 
      getProductName(item.productId).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const pendingOrders = orders.filter(o => o.status === 'pending');
  const approvedOrders = orders.filter(o => o.status === 'approved');
  const inProgressOrders = orders.filter(o => o.status === 'in_progress');

  return (
    <DashboardLayout title="طلبات الإنتاج" subtitle="مراجعة والموافقة على طلبات الإنتاج">
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">طلبات جديدة</p>
                  <p className="text-2xl font-bold text-yellow-600">{pendingOrders.length}</p>
                </div>
                <Clock className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">طلبات موافق عليها</p>
                  <p className="text-2xl font-bold text-green-600">{approvedOrders.length}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">قيد التنفيذ</p>
                  <p className="text-2xl font-bold text-blue-600">{inProgressOrders.length}</p>
                </div>
                <Package className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي الطلبات</p>
                  <p className="text-2xl font-bold text-purple-600">{orders.length}</p>
                </div>
                <AlertCircle className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>طلبات الإنتاج</CardTitle>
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
          </CardHeader>
          
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right">الفرع</TableHead>
                  <TableHead className="text-right">المنتجات</TableHead>
                  <TableHead className="text-right">تاريخ الطلب</TableHead>
                  <TableHead className="text-right">الحالة</TableHead>
                  <TableHead className="text-center">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.map((order) => {
                  const status = getStatusBadge(order.status);
                  const StatusIcon = status.icon;
                  
                  return (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">
                        {getBranchName(order.branchId)}
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          {order.items.map((item, index) => (
                            <div key={index} className="text-sm">
                              {getProductName(item.productId)} - الكمية: {item.quantity}
                            </div>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        {new Date(order.orderDate).toLocaleDateString('ar-SA')}
                      </TableCell>
                      <TableCell>
                        <Badge className={status.className}>
                          <StatusIcon className="w-3 h-3 ml-1" />
                          {status.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2 justify-center">
                          {order.status === 'pending' && (
                            <>
                              <Button
                                size="sm"
                                className="bg-green-600 hover:bg-green-700"
                                onClick={() => handleApproveOrder(order.id)}
                              >
                                موافقة
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="text-red-600 hover:text-red-700"
                                onClick={() => handleRejectOrder(order.id)}
                              >
                                رفض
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
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ProductionOrders;
