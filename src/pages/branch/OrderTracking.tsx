
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  Package, Clock, CheckCircle, XCircle, Search, Factory, 
  Truck, Eye, RotateCcw, Building2, ClipboardCheck, Warehouse
} from 'lucide-react';
import { useAljoudiaStore, type BranchOrder } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

const OrderTracking = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [confirmDialog, setConfirmDialog] = useState<BranchOrder | null>(null);
  const [receivedQuantities, setReceivedQuantities] = useState<Record<string, number>>({});

  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  const branchId = currentUser.branchId || '';

  const branchOrders = useAljoudiaStore(s => s.branchOrders);
  const productionTasks = useAljoudiaStore(s => s.productionTasks);
  const confirmBranchOrderDelivery = useAljoudiaStore(s => s.confirmBranchOrderDelivery);
  const addNotification = useAljoudiaStore(s => s.addNotification);

  const myOrders = useMemo(() =>
    branchOrders
      .filter(o => o.branchId === branchId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [branchOrders, branchId]
  );

  const stats = useMemo(() => ({
    pending: myOrders.filter(o => o.status === 'pending').length,
    inProduction: myOrders.filter(o => ['processing', 'partially_fulfilled', 'in_production'].includes(o.status)).length,
    ready: myOrders.filter(o => o.status === 'ready').length,
    delivered: myOrders.filter(o => o.status === 'delivered').length,
  }), [myOrders]);

  const filtered = myOrders.filter(o => {
    if (!searchTerm) return true;
    return o.id.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const getStatusInfo = (status: BranchOrder['status']) => {
    const map: Record<string, { label: string; cls: string; icon: any; step: number }> = {
      pending: { label: 'في انتظار الاعتماد', cls: 'bg-yellow-100 text-yellow-800', icon: Clock, step: 1 },
      processing: { label: 'قيد المعالجة', cls: 'bg-blue-100 text-blue-800', icon: Factory, step: 2 },
      partially_fulfilled: { label: 'متوفر جزئياً - قيد الإنتاج', cls: 'bg-orange-100 text-orange-800', icon: Factory, step: 2 },
      in_production: { label: 'قيد الإنتاج', cls: 'bg-purple-100 text-purple-800', icon: Factory, step: 2 },
      ready: { label: 'جاهز للاستلام', cls: 'bg-emerald-100 text-emerald-800', icon: Package, step: 3 },
      delivered: { label: 'تم الاستلام', cls: 'bg-green-100 text-green-800', icon: CheckCircle, step: 4 },
      cancelled: { label: 'مرفوض / ملغي', cls: 'bg-red-100 text-red-800', icon: XCircle, step: 0 },
    };
    return map[status] || { label: status, cls: 'bg-muted text-muted-foreground', icon: Package, step: 0 };
  };

  const openConfirmReceipt = (order: BranchOrder) => {
    const quantities: Record<string, number> = {};
    order.items.forEach(item => {
      quantities[item.productId] = item.requestedQuantity;
    });
    setReceivedQuantities(quantities);
    setConfirmDialog(order);
  };

  const handleConfirmReceipt = () => {
    if (!confirmDialog) return;
    confirmBranchOrderDelivery(confirmDialog.id);
    addNotification({
      userId: 'admin',
      title: 'تأكيد استلام',
      message: `الفرع ${confirmDialog.branchName} أكد استلام الطلب ${confirmDialog.id.slice(0, 8)}`,
      type: 'success',
      isRead: false,
    });
    setConfirmDialog(null);
    toast({ title: 'تم تأكيد الاستلام', description: 'تم تحديث المخزون تلقائياً' });
  };

  const getOrderTasks = (orderId: string) => productionTasks.filter(t => t.branchOrderId === orderId);

  const stages = [
    { label: 'إرسال الطلب', icon: Building2 },
    { label: 'اعتماد ومعالجة', icon: ClipboardCheck },
    { label: 'إنتاج وتجهيز', icon: Factory },
    { label: 'جاهز للاستلام', icon: Package },
    { label: 'تم الاستلام', icon: Truck },
  ];

  return (
    <DashboardLayout title="متابعة الطلبات" subtitle="تتبع حالة طلباتك من المصنع وتأكيد الاستلام">
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="border-yellow-200">
            <CardContent className="p-4 text-center">
              <Clock className="w-6 h-6 mx-auto mb-1 text-yellow-600" />
              <p className="text-2xl font-bold text-yellow-800">{stats.pending}</p>
              <p className="text-xs text-yellow-600">في الانتظار</p>
            </CardContent>
          </Card>
          <Card className="border-purple-200">
            <CardContent className="p-4 text-center">
              <Factory className="w-6 h-6 mx-auto mb-1 text-purple-600" />
              <p className="text-2xl font-bold text-purple-800">{stats.inProduction}</p>
              <p className="text-xs text-purple-600">قيد الإنتاج</p>
            </CardContent>
          </Card>
          <Card className="border-emerald-200">
            <CardContent className="p-4 text-center">
              <Package className="w-6 h-6 mx-auto mb-1 text-emerald-600" />
              <p className="text-2xl font-bold text-emerald-800">{stats.ready}</p>
              <p className="text-xs text-emerald-600">جاهز للاستلام</p>
            </CardContent>
          </Card>
          <Card className="border-green-200">
            <CardContent className="p-4 text-center">
              <CheckCircle className="w-6 h-6 mx-auto mb-1 text-green-600" />
              <p className="text-2xl font-bold text-green-800">{stats.delivered}</p>
              <p className="text-xs text-green-600">تم الاستلام</p>
            </CardContent>
          </Card>
        </div>

        {/* Search + New Order */}
        <Card>
          <CardContent className="p-4">
            <div className="flex gap-4 items-center">
              <div className="relative flex-1">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input placeholder="البحث برقم الطلب..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pr-10" />
              </div>
              <Button onClick={() => window.location.href = '/branch/create-order'} className="bg-primary">
                إنشاء طلب جديد
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Orders List */}
        <div className="space-y-4">
          {filtered.length === 0 ? (
            <Card className="p-12 text-center">
              <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-40" />
              <h3 className="text-lg font-semibold mb-2">لا توجد طلبات</h3>
              <p className="text-muted-foreground">أنشئ طلب جديد من المصنع</p>
            </Card>
          ) : (
            filtered.map(order => {
              const status = getStatusInfo(order.status);
              const StatusIcon = status.icon;
              const tasks = getOrderTasks(order.id);
              const completedTasks = tasks.filter(t => t.status === 'completed').length;

              return (
                <Card key={order.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="flex items-center gap-2 text-base">
                          <Package className="w-5 h-5 text-primary" />
                          {order.id.slice(0, 8)}
                          {order.priority === 'high' && <Badge className="bg-red-500 text-white">عاجل</Badge>}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">
                          {new Date(order.createdAt).toLocaleDateString('ar-SA')} | {order.items.length} منتج
                        </p>
                      </div>
                      <Badge className={status.cls}>
                        <StatusIcon className="w-3 h-3 ml-1" />
                        {status.label}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Progress Steps */}
                      <div className="flex items-center justify-between px-4">
                        {stages.map((stage, i) => {
                          const active = i <= status.step;
                          const Icon = stage.icon;
                          return (
                            <div key={i} className="flex flex-col items-center gap-1">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${active ? 'bg-green-500' : 'bg-muted'}`}>
                                <Icon className={`w-4 h-4 ${active ? 'text-white' : 'text-muted-foreground'}`} />
                              </div>
                              <span className={`text-[10px] ${active ? 'text-green-700 font-medium' : 'text-muted-foreground'}`}>{stage.label}</span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Items */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {order.items.map((item, i) => (
                          <div key={i} className="flex justify-between items-center p-2 bg-muted/50 rounded text-sm">
                            <span className="font-medium">{item.productName}</span>
                            <div className="flex items-center gap-2">
                              <span>{item.requestedQuantity} وحدة</span>
                              {item.status === 'available' && <Warehouse className="w-3 h-3 text-green-600" />}
                              {item.status === 'pending_production' && <Factory className="w-3 h-3 text-purple-600" />}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Production progress */}
                      {tasks.length > 0 && (
                        <div className="text-xs text-muted-foreground">
                          مهام الإنتاج: {completedTasks}/{tasks.length} مكتمل
                          <div className="w-full bg-muted rounded-full h-1.5 mt-1">
                            <div className="bg-green-500 h-1.5 rounded-full transition-all" style={{ width: `${tasks.length > 0 ? (completedTasks / tasks.length) * 100 : 0}%` }} />
                          </div>
                        </div>
                      )}

                      {/* Actions */}
                      {order.status === 'ready' && (
                        <div className="pt-2 border-t">
                          <Button className="w-full bg-green-600 hover:bg-green-700" onClick={() => openConfirmReceipt(order)}>
                            <ClipboardCheck className="w-4 h-4 ml-2" />
                            تأكيد استلام الطلب
                          </Button>
                        </div>
                      )}

                      {order.notes && (
                        <div className="p-2 bg-yellow-50 rounded text-sm text-yellow-800">
                          <strong>ملاحظات:</strong> {order.notes}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>

        {/* Confirm Receipt Dialog */}
        <Dialog open={!!confirmDialog} onOpenChange={() => setConfirmDialog(null)}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <ClipboardCheck className="w-5 h-5 text-green-600" />
                تأكيد استلام الطلب {confirmDialog?.id.slice(0, 8)}
              </DialogTitle>
            </DialogHeader>
            {confirmDialog && (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">تأكد من الكميات المستلمة لكل منتج:</p>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>المنتج</TableHead>
                      <TableHead>المطلوب</TableHead>
                      <TableHead>المستلم</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {confirmDialog.items.map(item => (
                      <TableRow key={item.productId}>
                        <TableCell className="font-medium">{item.productName}</TableCell>
                        <TableCell>{item.requestedQuantity}</TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            className="w-20 h-8"
                            value={receivedQuantities[item.productId] || 0}
                            onChange={e => setReceivedQuantities(prev => ({
                              ...prev,
                              [item.productId]: parseInt(e.target.value) || 0
                            }))}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
            <DialogFooter>
              <Button className="bg-green-600 hover:bg-green-700" onClick={handleConfirmReceipt}>
                <CheckCircle className="w-4 h-4 ml-1" />تأكيد الاستلام
              </Button>
              <Button variant="outline" onClick={() => setConfirmDialog(null)}>إلغاء</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default OrderTracking;
