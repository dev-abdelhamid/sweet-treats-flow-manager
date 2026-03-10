import React, { useMemo } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import {
  ShoppingCart, Clock, User, Phone, CheckCircle, XCircle,
  Truck, Store, Package, Eye, MapPin
} from 'lucide-react';
import { useAljoudiaStore, type Order } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

const NewOrders = () => {
  const { toast } = useToast();
  const [selectedOrder, setSelectedOrder] = React.useState<Order | null>(null);

  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  const branchId = currentUser.branchId || '';

  const orders = useAljoudiaStore(s => s.orders);
  const updateOrderStatus = useAljoudiaStore(s => s.updateOrderStatus);
  const addNotification = useAljoudiaStore(s => s.addNotification);
  const subtractFromBranchInventory = useAljoudiaStore(s => s.subtractFromBranchInventory);

  // Filter: customer orders (branch_online/factory_retail) targeting this branch
  const customerOrders = useMemo(() =>
    orders
      .filter(o => 
        ['branch_online', 'factory_retail'].includes(o.channel) &&
        (o.branchId === branchId || o.pickupBranchId === branchId)
      )
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [orders, branchId]
  );

  const pendingOrders = customerOrders.filter(o => o.status === 'pending');
  const inProgressOrders = customerOrders.filter(o => ['approved', 'in_progress'].includes(o.status));
  const readyOrders = customerOrders.filter(o => ['ready', 'completed', 'delivered'].includes(o.status));

  const todayTotal = useMemo(() => {
    const today = new Date().toDateString();
    return customerOrders
      .filter(o => new Date(o.createdAt).toDateString() === today)
      .reduce((sum, o) => sum + o.totalAmount, 0);
  }, [customerOrders]);

  const handleAcceptOrder = (order: Order) => {
    // Try to fulfill from branch inventory
    let allAvailable = true;
    for (const item of order.products) {
      const ok = subtractFromBranchInventory(branchId, item.productId, item.quantity);
      if (!ok) {
        allAvailable = false;
        break;
      }
    }

    if (allAvailable) {
      updateOrderStatus(order.id, 'in_progress');
      toast({ title: 'تم قبول الطلب', description: 'جاري التحضير من مخزون الفرع' });
    } else {
      // Still accept but flag
      updateOrderStatus(order.id, 'in_progress');
      toast({
        title: 'تم قبول الطلب',
        description: 'تنبيه: بعض المنتجات قد لا تكون متوفرة بالكامل',
        variant: 'destructive',
      });
    }

    addNotification({
      userId: 'admin',
      title: 'تم قبول طلب عميل',
      message: `الفرع قبل الطلب ${order.id.slice(0, 8)} - ${order.customerInfo?.name || 'عميل'}`,
      type: 'success',
      isRead: false,
    });
  };

  const handleRejectOrder = (order: Order) => {
    updateOrderStatus(order.id, 'cancelled');
    toast({ title: 'تم رفض الطلب', variant: 'destructive' });
  };

  const handleMarkReady = (order: Order) => {
    updateOrderStatus(order.id, 'ready');
    toast({ title: 'تم تجهيز الطلب', description: order.deliveryMethod === 'pickup' ? 'في انتظار استلام العميل' : 'جاهز للتوصيل' });
  };

  const handleMarkDelivered = (order: Order) => {
    updateOrderStatus(order.id, 'delivered');
    toast({ title: 'تم تسليم الطلب بنجاح' });
  };

  const getStatusBadge = (status: Order['status']) => {
    const map: Record<string, { label: string; cls: string }> = {
      pending: { label: 'جديد', cls: 'bg-yellow-100 text-yellow-800' },
      approved: { label: 'مقبول', cls: 'bg-blue-100 text-blue-800' },
      in_progress: { label: 'جاري التحضير', cls: 'bg-purple-100 text-purple-800' },
      ready: { label: 'جاهز للتسليم', cls: 'bg-emerald-100 text-emerald-800' },
      delivered: { label: 'تم التسليم', cls: 'bg-green-100 text-green-800' },
      completed: { label: 'مكتمل', cls: 'bg-green-100 text-green-800' },
      cancelled: { label: 'مرفوض', cls: 'bg-red-100 text-red-800' },
    };
    const info = map[status] || { label: status, cls: 'bg-muted text-muted-foreground' };
    return <Badge className={info.cls}>{info.label}</Badge>;
  };

  const timeSince = (dateStr: string) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'الآن';
    if (mins < 60) return `منذ ${mins} دقيقة`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `منذ ${hours} ساعة`;
    return `منذ ${Math.floor(hours / 24)} يوم`;
  };

  return (
    <DashboardLayout
      title="طلبات العملاء"
      subtitle="إدارة ومعالجة طلبات العملاء الواردة للفرع"
    >
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-yellow-200">
            <CardContent className="p-4 text-center">
              <Clock className="w-6 h-6 mx-auto mb-1 text-yellow-600" />
              <p className="text-2xl font-bold text-yellow-800">{pendingOrders.length}</p>
              <p className="text-xs text-yellow-600">طلبات جديدة</p>
            </CardContent>
          </Card>
          <Card className="border-purple-200">
            <CardContent className="p-4 text-center">
              <Package className="w-6 h-6 mx-auto mb-1 text-purple-600" />
              <p className="text-2xl font-bold text-purple-800">{inProgressOrders.length}</p>
              <p className="text-xs text-purple-600">جاري التحضير</p>
            </CardContent>
          </Card>
          <Card className="border-emerald-200">
            <CardContent className="p-4 text-center">
              <CheckCircle className="w-6 h-6 mx-auto mb-1 text-emerald-600" />
              <p className="text-2xl font-bold text-emerald-800">{readyOrders.length}</p>
              <p className="text-xs text-emerald-600">مكتمل / تم التسليم</p>
            </CardContent>
          </Card>
          <Card className="border-primary/30">
            <CardContent className="p-4 text-center">
              <ShoppingCart className="w-6 h-6 mx-auto mb-1 text-primary" />
              <p className="text-2xl font-bold text-primary">{todayTotal.toLocaleString()} ريال</p>
              <p className="text-xs text-muted-foreground">إجمالي اليوم</p>
            </CardContent>
          </Card>
        </div>

        {/* Pending Orders - Priority */}
        {pendingOrders.length > 0 && (
          <div>
            <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
              <Clock className="w-5 h-5 text-yellow-600" />
              طلبات تحتاج موافقة ({pendingOrders.length})
            </h2>
            <div className="space-y-3">
              {pendingOrders.map(order => (
                <Card key={order.id} className="border-yellow-200 hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-3 flex-wrap">
                          <span className="font-bold text-foreground">{order.id.slice(0, 12)}</span>
                          {getStatusBadge(order.status)}
                          <Badge variant="outline" className="text-xs">
                            {order.deliveryMethod === 'pickup' ? (
                              <><Store className="w-3 h-3 ml-1" />استلام</>
                            ) : (
                              <><Truck className="w-3 h-3 ml-1" />توصيل</>
                            )}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{timeSince(order.createdAt)}</span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <User className="w-3 h-3" />
                            {order.customerInfo?.name || 'عميل'}
                          </span>
                          <span className="flex items-center gap-1">
                            <Phone className="w-3 h-3" />
                            {order.customerInfo?.phone || '-'}
                          </span>
                          <span>{order.products.length} منتج</span>
                          <span className="font-semibold text-foreground">{order.totalAmount} ريال</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => setSelectedOrder(order)}>
                          <Eye className="w-4 h-4 ml-1" />
                          التفاصيل
                        </Button>
                        <Button variant="outline" size="sm" className="text-red-600 border-red-200 hover:bg-red-50" onClick={() => handleRejectOrder(order)}>
                          <XCircle className="w-4 h-4 ml-1" />
                          رفض
                        </Button>
                        <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => handleAcceptOrder(order)}>
                          <CheckCircle className="w-4 h-4 ml-1" />
                          قبول
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* In Progress Orders */}
        {inProgressOrders.length > 0 && (
          <div>
            <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
              <Package className="w-5 h-5 text-purple-600" />
              جاري التحضير ({inProgressOrders.length})
            </h2>
            <div className="space-y-3">
              {inProgressOrders.map(order => (
                <Card key={order.id} className="border-purple-200">
                  <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-3">
                          <span className="font-bold">{order.id.slice(0, 12)}</span>
                          {getStatusBadge(order.status)}
                          <span className="text-xs text-muted-foreground">{timeSince(order.createdAt)}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {order.customerInfo?.name} - {order.products.length} منتج - {order.totalAmount} ريال
                        </p>
                      </div>
                      <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700" onClick={() => handleMarkReady(order)}>
                        <CheckCircle className="w-4 h-4 ml-1" />
                        جاهز للتسليم
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Ready Orders */}
        {readyOrders.filter(o => o.status === 'ready').length > 0 && (
          <div>
            <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
              <Truck className="w-5 h-5 text-emerald-600" />
              جاهز للتسليم ({readyOrders.filter(o => o.status === 'ready').length})
            </h2>
            <div className="space-y-3">
              {readyOrders.filter(o => o.status === 'ready').map(order => (
                <Card key={order.id} className="border-emerald-200">
                  <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-3">
                          <span className="font-bold">{order.id.slice(0, 12)}</span>
                          {getStatusBadge(order.status)}
                          <Badge variant="outline" className="text-xs">
                            {order.deliveryMethod === 'pickup' ? 'استلام من الفرع' : 'توصيل'}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {order.customerInfo?.name} - {order.totalAmount} ريال
                        </p>
                      </div>
                      <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => handleMarkDelivered(order)}>
                        <CheckCircle className="w-4 h-4 ml-1" />
                        تأكيد التسليم
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Empty state */}
        {customerOrders.length === 0 && (
          <Card className="p-12 text-center">
            <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-40" />
            <h3 className="text-lg font-semibold mb-2">لا توجد طلبات عملاء حالياً</h3>
            <p className="text-muted-foreground">ستظهر هنا الطلبات الواردة من الموقع أو من نظام نقطة البيع</p>
          </Card>
        )}

        {/* Order Details Dialog */}
        <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-primary" />
                تفاصيل الطلب {selectedOrder?.id.slice(0, 12)}
              </DialogTitle>
            </DialogHeader>
            {selectedOrder && (
              <div className="space-y-4">
                {/* Customer Info */}
                <div className="bg-secondary/30 rounded-lg p-3 space-y-2">
                  <h4 className="font-medium text-sm">بيانات العميل</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-1">
                      <User className="w-3 h-3 text-muted-foreground" />
                      {selectedOrder.customerInfo?.name || '-'}
                    </div>
                    <div className="flex items-center gap-1">
                      <Phone className="w-3 h-3 text-muted-foreground" />
                      {selectedOrder.customerInfo?.phone || '-'}
                    </div>
                    {selectedOrder.deliveryMethod === 'delivery' && (
                      <div className="col-span-2 flex items-start gap-1">
                        <MapPin className="w-3 h-3 text-muted-foreground mt-0.5" />
                        {selectedOrder.customerInfo?.city} - {selectedOrder.customerInfo?.address}
                      </div>
                    )}
                    <div className="flex items-center gap-1">
                      {selectedOrder.deliveryMethod === 'pickup' ? (
                        <><Store className="w-3 h-3" /> استلام من الفرع</>
                      ) : (
                        <><Truck className="w-3 h-3" /> توصيل</>
                      )}
                    </div>
                  </div>
                </div>

                {/* Products */}
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>المنتج</TableHead>
                      <TableHead>الكمية</TableHead>
                      <TableHead>السعر</TableHead>
                      <TableHead>الإجمالي</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedOrder.products.map((p, i) => (
                      <TableRow key={i}>
                        <TableCell className="font-medium">{p.productName}</TableCell>
                        <TableCell>{p.quantity}</TableCell>
                        <TableCell>{p.price} ريال</TableCell>
                        <TableCell className="font-bold">{(p.price * p.quantity)} ريال</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                <div className="flex justify-between items-center pt-2 border-t font-bold text-lg">
                  <span>الإجمالي</span>
                  <span className="text-primary">{selectedOrder.totalAmount} ريال</span>
                </div>

                {selectedOrder.notes && (
                  <div className="p-2 bg-yellow-50 rounded text-sm text-yellow-800">
                    <strong>ملاحظات:</strong> {selectedOrder.notes}
                  </div>
                )}
              </div>
            )}
            <DialogFooter>
              {selectedOrder?.status === 'pending' && (
                <>
                  <Button variant="outline" className="text-red-600" onClick={() => { handleRejectOrder(selectedOrder); setSelectedOrder(null); }}>
                    رفض
                  </Button>
                  <Button className="bg-green-600 hover:bg-green-700" onClick={() => { handleAcceptOrder(selectedOrder); setSelectedOrder(null); }}>
                    قبول الطلب
                  </Button>
                </>
              )}
              <Button variant="outline" onClick={() => setSelectedOrder(null)}>إغلاق</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default NewOrders;
