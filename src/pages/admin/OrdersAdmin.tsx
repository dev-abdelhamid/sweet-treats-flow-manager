
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  ShoppingCart, Clock, CheckCircle, XCircle, Search, Eye, Timer, 
  Package, Factory, Truck, Building2, ArrowRight, ChefHat, Warehouse
} from 'lucide-react';
import { useAljoudiaStore, type BranchOrder } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

const OrdersAdmin = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [detailOrder, setDetailOrder] = useState<BranchOrder | null>(null);

  const branchOrders = useAljoudiaStore(s => s.branchOrders);
  const branches = useAljoudiaStore(s => s.branches);
  const productionTasks = useAljoudiaStore(s => s.productionTasks);
  const processBranchOrder = useAljoudiaStore(s => s.processBranchOrder);
  const updateBranchOrderStatus = useAljoudiaStore(s => s.updateBranchOrderStatus);

  const orders = useMemo(() => 
    [...branchOrders].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [branchOrders]
  );

  const getStatusBadge = (status: BranchOrder['status']) => {
    const map: Record<string, { label: string; cls: string }> = {
      pending: { label: 'في الانتظار', cls: 'bg-yellow-100 text-yellow-800' },
      processing: { label: 'قيد المعالجة', cls: 'bg-blue-100 text-blue-800' },
      partially_fulfilled: { label: 'متوفر جزئياً', cls: 'bg-orange-100 text-orange-800' },
      in_production: { label: 'قيد الإنتاج', cls: 'bg-purple-100 text-purple-800' },
      ready: { label: 'جاهز للتسليم', cls: 'bg-emerald-100 text-emerald-800' },
      delivered: { label: 'تم التسليم', cls: 'bg-green-100 text-green-800' },
      cancelled: { label: 'ملغي', cls: 'bg-red-100 text-red-800' },
    };
    const s = map[status] || { label: status, cls: 'bg-muted text-muted-foreground' };
    return <Badge className={s.cls}>{s.label}</Badge>;
  };

  const getPriorityBadge = (p: string) => {
    if (p === 'high') return <Badge className="bg-red-500 text-white">عاجل</Badge>;
    if (p === 'medium') return <Badge className="bg-yellow-100 text-yellow-800">متوسط</Badge>;
    return <Badge variant="secondary">منخفض</Badge>;
  };

  const stats = useMemo(() => ({
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    inProduction: orders.filter(o => ['processing', 'partially_fulfilled', 'in_production'].includes(o.status)).length,
    ready: orders.filter(o => o.status === 'ready').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
  }), [orders]);

  const filtered = orders.filter(o => {
    if (!searchTerm) return true;
    const q = searchTerm.toLowerCase();
    return o.id.toLowerCase().includes(q) || o.branchName.toLowerCase().includes(q);
  });

  const handleApprove = (orderId: string) => {
    processBranchOrder(orderId);
    toast({ title: 'تم اعتماد الطلب', description: 'تم معالجة الطلب وتوزيع المهام' });
  };

  const handleMarkReady = (orderId: string) => {
    updateBranchOrderStatus(orderId, 'ready');
    toast({ title: 'جاهز للتسليم', description: 'تم تجهيز الطلب للشحن' });
  };

  const getOrderTasks = (orderId: string) => productionTasks.filter(t => t.branchOrderId === orderId);

  const renderOrderRow = (order: BranchOrder) => (
    <TableRow key={order.id} className="cursor-pointer hover:bg-muted/50" onClick={() => setDetailOrder(order)}>
      <TableCell className="font-mono font-medium">{order.id.slice(0, 8)}</TableCell>
      <TableCell>
        <div className="flex items-center gap-1">
          <Building2 className="w-3 h-3 text-muted-foreground" />
          {order.branchName}
        </div>
      </TableCell>
      <TableCell>
        <div className="flex flex-wrap gap-1">
          {order.items.slice(0, 2).map((item, i) => (
            <Badge key={i} variant="outline" className="text-xs">{item.productName} ×{item.requestedQuantity}</Badge>
          ))}
          {order.items.length > 2 && <Badge variant="outline" className="text-xs">+{order.items.length - 2}</Badge>}
        </div>
      </TableCell>
      <TableCell>{getStatusBadge(order.status)}</TableCell>
      <TableCell>{getPriorityBadge(order.priority)}</TableCell>
      <TableCell className="text-xs text-muted-foreground">{new Date(order.createdAt).toLocaleDateString('ar-SA')}</TableCell>
      <TableCell onClick={e => e.stopPropagation()}>
        <div className="flex gap-1">
          <Button variant="outline" size="sm" onClick={() => setDetailOrder(order)}>
            <Eye className="w-4 h-4" />
          </Button>
          {order.status === 'pending' && (
            <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => handleApprove(order.id)}>
              <CheckCircle className="w-4 h-4 ml-1" />اعتماد
            </Button>
          )}
          {['partially_fulfilled', 'in_production'].includes(order.status) && (
            (() => {
              const tasks = getOrderTasks(order.id);
              const allDone = tasks.length > 0 && tasks.every(t => t.status === 'completed');
              return allDone ? (
                <Button size="sm" onClick={() => handleMarkReady(order.id)}>
                  <Package className="w-4 h-4 ml-1" />جاهز
                </Button>
              ) : null;
            })()
          )}
        </div>
      </TableCell>
    </TableRow>
  );

  return (
    <DashboardLayout title="طلبات الفروع" subtitle="إدارة ومتابعة جميع طلبات الفروع من المصنع">
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { label: 'إجمالي الطلبات', value: stats.total, icon: ShoppingCart, color: 'text-primary' },
            { label: 'في الانتظار', value: stats.pending, icon: Clock, color: 'text-yellow-600' },
            { label: 'قيد الإنتاج', value: stats.inProduction, icon: Factory, color: 'text-purple-600' },
            { label: 'جاهز للتسليم', value: stats.ready, icon: Package, color: 'text-emerald-600' },
            { label: 'تم التسليم', value: stats.delivered, icon: Truck, color: 'text-green-600' },
          ].map((s, i) => (
            <Card key={i}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{s.label}</p>
                    <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
                  </div>
                  <s.icon className={`w-8 h-8 ${s.color} opacity-60`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Search */}
        <Card>
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="البحث برقم الطلب أو اسم الفرع..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="pr-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="all">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="all">الكل ({orders.length})</TabsTrigger>
            <TabsTrigger value="pending">انتظار ({stats.pending})</TabsTrigger>
            <TabsTrigger value="production">إنتاج ({stats.inProduction})</TabsTrigger>
            <TabsTrigger value="ready">جاهز ({stats.ready})</TabsTrigger>
            <TabsTrigger value="delivered">مسلّم ({stats.delivered})</TabsTrigger>
          </TabsList>

          {['all', 'pending', 'production', 'ready', 'delivered'].map(tab => {
            const tabOrders = tab === 'all' ? filtered :
              tab === 'pending' ? filtered.filter(o => o.status === 'pending') :
              tab === 'production' ? filtered.filter(o => ['processing', 'partially_fulfilled', 'in_production'].includes(o.status)) :
              tab === 'ready' ? filtered.filter(o => o.status === 'ready') :
              filtered.filter(o => o.status === 'delivered');

            return (
              <TabsContent key={tab} value={tab}>
                <Card>
                  <CardContent className="p-0">
                    {tabOrders.length === 0 ? (
                      <div className="text-center py-12 text-muted-foreground">
                        <ShoppingCart className="w-12 h-12 mx-auto mb-2 opacity-40" />
                        <p>لا توجد طلبات</p>
                      </div>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>رقم الطلب</TableHead>
                            <TableHead>الفرع</TableHead>
                            <TableHead>المنتجات</TableHead>
                            <TableHead>الحالة</TableHead>
                            <TableHead>الأولوية</TableHead>
                            <TableHead>التاريخ</TableHead>
                            <TableHead>الإجراءات</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>{tabOrders.map(renderOrderRow)}</TableBody>
                      </Table>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            );
          })}
        </Tabs>

        {/* Detail Dialog */}
        <Dialog open={!!detailOrder} onOpenChange={() => setDetailOrder(null)}>
          <DialogContent className="max-w-2xl">
            {detailOrder && (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <Package className="w-5 h-5" />
                    تفاصيل الطلب - {detailOrder.id.slice(0, 8)}
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div><span className="text-muted-foreground">الفرع:</span> <strong>{detailOrder.branchName}</strong></div>
                    <div><span className="text-muted-foreground">الحالة:</span> {getStatusBadge(detailOrder.status)}</div>
                    <div><span className="text-muted-foreground">الأولوية:</span> {getPriorityBadge(detailOrder.priority)}</div>
                    <div><span className="text-muted-foreground">التاريخ:</span> {new Date(detailOrder.createdAt).toLocaleDateString('ar-SA')}</div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">العناصر:</h4>
                    <ScrollArea className="max-h-60">
                      <div className="space-y-2">
                        {detailOrder.items.map((item, i) => (
                          <div key={i} className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                            <div>
                              <span className="font-medium">{item.productName}</span>
                              <div className="text-xs text-muted-foreground mt-1">
                                مطلوب: {item.requestedQuantity} | متوفر: {item.availableQuantity}
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {item.status === 'available' && <Badge className="bg-green-100 text-green-800"><Warehouse className="w-3 h-3 ml-1" />من المخزون</Badge>}
                              {item.status === 'partial' && <Badge className="bg-orange-100 text-orange-800">جزئي</Badge>}
                              {item.status === 'pending_production' && <Badge className="bg-purple-100 text-purple-800"><ChefHat className="w-3 h-3 ml-1" />إنتاج</Badge>}
                            </div>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </div>

                  {/* Production tasks for this order */}
                  {getOrderTasks(detailOrder.id).length > 0 && (
                    <div>
                      <h4 className="font-medium mb-2">مهام الإنتاج:</h4>
                      <div className="space-y-2">
                        {getOrderTasks(detailOrder.id).map(task => (
                          <div key={task.id} className="flex justify-between items-center p-2 bg-purple-50 rounded text-sm">
                            <div>
                              <span>{task.productName} - {task.quantity} وحدة</span>
                              {task.chefName && <span className="text-muted-foreground mr-2">({task.chefName})</span>}
                            </div>
                            <Badge variant="outline">{
                              task.status === 'pending' ? 'بانتظار التعيين' :
                              task.status === 'assigned' ? 'معيّن' :
                              task.status === 'in_progress' ? 'قيد التنفيذ' :
                              task.status === 'completed' ? 'مكتمل' : task.status
                            }</Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {detailOrder.notes && (
                    <div className="p-3 bg-yellow-50 rounded text-sm">
                      <strong>ملاحظات:</strong> {detailOrder.notes}
                    </div>
                  )}
                </div>
                <DialogFooter>
                  {detailOrder.status === 'pending' && (
                    <Button className="bg-green-600 hover:bg-green-700" onClick={() => {
                      handleApprove(detailOrder.id);
                      setDetailOrder(null);
                    }}>
                      <CheckCircle className="w-4 h-4 ml-1" />اعتماد ومعالجة
                    </Button>
                  )}
                  <Button variant="outline" onClick={() => setDetailOrder(null)}>إغلاق</Button>
                </DialogFooter>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default OrdersAdmin;
