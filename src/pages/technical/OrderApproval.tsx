
import React, { useState, useMemo } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { 
  CheckCircle, XCircle, Clock, Building2, ChefHat, Package, 
  MessageSquare, Factory, Warehouse, Minus, Plus, Ban, Truck, Eye
} from 'lucide-react';
import { useAljoudiaStore, type BranchOrder, type ProductionTask } from '@/store/aljoudiaStore';

// Review item for the approval dialog
interface ReviewItem {
  productId: string;
  productName: string;
  requestedQuantity: number;
  approved: boolean;
  approvedQuantity: number;
  fromStock: number;
  toProduction: number;
  departmentId?: string;
  assignedChefId?: string;
}

const OrderApproval = () => {
  const { toast } = useToast();
  
  const branchOrders = useAljoudiaStore(s => s.branchOrders);
  const factoryInventory = useAljoudiaStore(s => s.factoryInventory);
  const products = useAljoudiaStore(s => s.products);
  const chefs = useAljoudiaStore(s => s.chefs);
  const departments = useAljoudiaStore(s => s.departments);
  const productionTasks = useAljoudiaStore(s => s.productionTasks);
  const processBranchOrder = useAljoudiaStore(s => s.processBranchOrder);
  const updateBranchOrderStatus = useAljoudiaStore(s => s.updateBranchOrderStatus);
  const updateFactoryInventory = useAljoudiaStore(s => s.updateFactoryInventory);
  const addNotification = useAljoudiaStore(s => s.addNotification);

  const [selectedOrder, setSelectedOrder] = useState<BranchOrder | null>(null);
  const [reviewItems, setReviewItems] = useState<ReviewItem[]>([]);
  const [notes, setNotes] = useState('');
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);

  // Categorize orders
  const pendingOrders = useMemo(() => branchOrders.filter(o => o.status === 'pending'), [branchOrders]);
  const inProductionOrders = useMemo(() => branchOrders.filter(o => ['processing', 'partially_fulfilled', 'in_production'].includes(o.status)), [branchOrders]);
  const readyOrders = useMemo(() => branchOrders.filter(o => o.status === 'ready'), [branchOrders]);
  const deliveredOrders = useMemo(() => branchOrders.filter(o => o.status === 'delivered'), [branchOrders]);

  const openReview = (order: BranchOrder) => {
    setSelectedOrder(order);
    const items: ReviewItem[] = order.items.map(item => {
      const product = products.find(p => p.id === item.productId);
      const stockItem = factoryInventory.find(fi => fi.productId === item.productId);
      const availableStock = stockItem?.quantity || 0;
      const canFulfillFromStock = Math.min(availableStock, item.requestedQuantity);
      return {
        productId: item.productId,
        productName: item.productName,
        requestedQuantity: item.requestedQuantity,
        approved: true,
        approvedQuantity: item.requestedQuantity,
        fromStock: canFulfillFromStock,
        toProduction: Math.max(0, item.requestedQuantity - canFulfillFromStock),
        departmentId: product?.departmentId,
      };
    });
    setReviewItems(items);
    setNotes('');
    setReviewDialogOpen(true);
  };

  const updateItem = (index: number, updates: Partial<ReviewItem>) => {
    setReviewItems(prev => prev.map((item, i) => {
      if (i !== index) return item;
      const updated = { ...item, ...updates };
      if ('approvedQuantity' in updates || 'fromStock' in updates) {
        updated.fromStock = Math.min(updated.fromStock, updated.approvedQuantity);
        updated.toProduction = Math.max(0, updated.approvedQuantity - updated.fromStock);
      }
      return updated;
    }));
  };

  const handleApprove = () => {
    if (!selectedOrder) return;
    const activeItems = reviewItems.filter(i => i.approved);
    if (activeItems.length === 0) {
      toast({ title: 'خطأ', description: 'يجب الموافقة على عنصر واحد على الأقل', variant: 'destructive' });
      return;
    }

    // Use the store's processBranchOrder which handles stock deduction & task creation
    processBranchOrder(selectedOrder.id);

    // Notify branch
    addNotification({
      userId: selectedOrder.branchId,
      title: 'تم اعتماد طلبك',
      message: `الطلب ${selectedOrder.id.slice(0, 8)} تم اعتماده - ${activeItems.length} عنصر`,
      type: 'success',
      isRead: false,
    });

    setReviewDialogOpen(false);
    toast({ title: 'تم اعتماد الطلب', description: `${activeItems.length} عنصر من ${reviewItems.length} تم معالجتهم` });
  };

  const handleReject = () => {
    if (!selectedOrder) return;
    if (!notes) {
      toast({ title: 'مطلوب', description: 'أدخل سبب الرفض', variant: 'destructive' });
      return;
    }
    updateBranchOrderStatus(selectedOrder.id, 'cancelled');
    addNotification({
      userId: selectedOrder.branchId,
      title: 'تم رفض طلبك',
      message: `الطلب ${selectedOrder.id.slice(0, 8)} مرفوض: ${notes}`,
      type: 'error',
      isRead: false,
    });
    setReviewDialogOpen(false);
    toast({ title: 'تم رفض الطلب', variant: 'destructive' });
  };

  const handleShipOrder = (order: BranchOrder) => {
    updateBranchOrderStatus(order.id, 'ready');
    addNotification({
      userId: order.branchId,
      title: 'طلبك جاهز للاستلام',
      message: `الطلب ${order.id.slice(0, 8)} جاهز للشحن`,
      type: 'info',
      isRead: false,
    });
    toast({ title: 'تم تجهيز الشحنة' });
  };

  const getPriorityBadge = (p: string) => {
    if (p === 'high') return <Badge className="bg-red-500 text-white">عاجل</Badge>;
    if (p === 'medium') return <Badge className="bg-yellow-100 text-yellow-800">متوسط</Badge>;
    return <Badge variant="secondary">منخفض</Badge>;
  };

  const getOrderTasks = (orderId: string) => productionTasks.filter(t => t.branchOrderId === orderId);

  return (
    <DashboardLayout title="اعتماد طلبات الفروع" subtitle="مراجعة واعتماد الطلبات - توزيع من المخزون أو الإنتاج">
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="border-yellow-200 bg-yellow-50/50">
            <CardContent className="p-4 text-center">
              <Clock className="w-7 h-7 mx-auto mb-1 text-yellow-600" />
              <p className="text-2xl font-bold text-yellow-800">{pendingOrders.length}</p>
              <p className="text-xs text-yellow-600">في انتظار الاعتماد</p>
            </CardContent>
          </Card>
          <Card className="border-purple-200 bg-purple-50/50">
            <CardContent className="p-4 text-center">
              <Factory className="w-7 h-7 mx-auto mb-1 text-purple-600" />
              <p className="text-2xl font-bold text-purple-800">{inProductionOrders.length}</p>
              <p className="text-xs text-purple-600">قيد الإنتاج</p>
            </CardContent>
          </Card>
          <Card className="border-emerald-200 bg-emerald-50/50">
            <CardContent className="p-4 text-center">
              <Package className="w-7 h-7 mx-auto mb-1 text-emerald-600" />
              <p className="text-2xl font-bold text-emerald-800">{readyOrders.length}</p>
              <p className="text-xs text-emerald-600">جاهز للتسليم</p>
            </CardContent>
          </Card>
          <Card className="border-green-200 bg-green-50/50">
            <CardContent className="p-4 text-center">
              <Truck className="w-7 h-7 mx-auto mb-1 text-green-600" />
              <p className="text-2xl font-bold text-green-800">{deliveredOrders.length}</p>
              <p className="text-xs text-green-600">تم التسليم</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="pending" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="pending">
              في الانتظار
              {pendingOrders.length > 0 && <Badge className="mr-1 bg-red-500 text-white text-xs">{pendingOrders.length}</Badge>}
            </TabsTrigger>
            <TabsTrigger value="production">قيد الإنتاج ({inProductionOrders.length})</TabsTrigger>
            <TabsTrigger value="ready">جاهز ({readyOrders.length})</TabsTrigger>
            <TabsTrigger value="delivered">تم التسليم ({deliveredOrders.length})</TabsTrigger>
          </TabsList>

          {/* Pending Tab */}
          <TabsContent value="pending" className="space-y-4">
            {pendingOrders.length === 0 ? (
              <Card className="p-8 text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">لا توجد طلبات معلقة</h3>
                <p className="text-muted-foreground">جميع الطلبات تم معالجتها</p>
              </Card>
            ) : (
              pendingOrders.map(order => (
                <Card key={order.id} className="hover:shadow-md transition-shadow border-blue-100">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="flex items-center gap-2 text-base">
                          <Package className="w-5 h-5 text-blue-600" />
                          {order.id.slice(0, 8)}
                          {getPriorityBadge(order.priority)}
                        </CardTitle>
                        <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1"><Building2 className="w-3 h-3" />{order.branchName}</span>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{new Date(order.createdAt).toLocaleDateString('ar-SA')}</span>
                          <span>{order.items.length} عنصر</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {order.items.map((item, index) => {
                        const product = products.find(p => p.id === item.productId);
                        const dept = departments.find(d => d.id === product?.departmentId);
                        const stock = factoryInventory.find(fi => fi.productId === item.productId);
                        return (
                          <div key={index} className="flex justify-between items-center p-2 bg-muted/50 rounded text-sm">
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{item.productName}</span>
                              {dept && <Badge variant="outline" className="text-xs">{dept.name}</Badge>}
                            </div>
                            <div className="flex items-center gap-3 text-muted-foreground">
                              <span>{item.requestedQuantity} وحدة</span>
                              {stock && (
                                <Badge variant="outline" className={`text-xs ${stock.quantity >= item.requestedQuantity ? 'border-green-300 text-green-700' : stock.quantity > 0 ? 'border-orange-300 text-orange-700' : 'border-red-300 text-red-700'}`}>
                                  <Warehouse className="w-3 h-3 ml-1" />مخزون: {stock.quantity}
                                </Badge>
                              )}
                            </div>
                          </div>
                        );
                      })}
                      {order.notes && (
                        <div className="p-2 bg-yellow-50 rounded flex items-start gap-2 text-sm">
                          <MessageSquare className="w-4 h-4 text-yellow-600 mt-0.5 shrink-0" />
                          <span>{order.notes}</span>
                        </div>
                      )}
                      <div className="flex gap-2 pt-2 border-t">
                        <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => openReview(order)}>
                          <CheckCircle className="w-4 h-4 ml-1" />مراجعة واعتماد
                        </Button>
                        <Button size="sm" variant="outline" className="border-red-200 text-red-700 hover:bg-red-50" onClick={() => {
                          setSelectedOrder(order);
                          setReviewItems([]);
                          setNotes('');
                          setReviewDialogOpen(true);
                        }}>
                          <XCircle className="w-4 h-4 ml-1" />رفض
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          {/* In Production Tab */}
          <TabsContent value="production" className="space-y-4">
            {inProductionOrders.length === 0 ? (
              <Card className="p-8 text-center text-muted-foreground">
                <Factory className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>لا توجد طلبات قيد الإنتاج</p>
              </Card>
            ) : (
              inProductionOrders.map(order => {
                const tasks = getOrderTasks(order.id);
                const completedTasks = tasks.filter(t => t.status === 'completed').length;
                const allDone = tasks.length > 0 && tasks.every(t => t.status === 'completed');
                return (
                  <Card key={order.id} className="border-purple-100">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-center">
                        <CardTitle className="text-base flex items-center gap-2">
                          {order.id.slice(0, 8)} - {order.branchName}
                          {getPriorityBadge(order.priority)}
                        </CardTitle>
                        {allDone && (
                          <Button size="sm" onClick={() => handleShipOrder(order)}>
                            <Truck className="w-4 h-4 ml-1" />تجهيز للشحن
                          </Button>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {order.items.map((item, i) => (
                          <div key={i} className={`flex justify-between items-center p-2 rounded text-sm ${item.status === 'available' ? 'bg-green-50' : item.status === 'partial' ? 'bg-orange-50' : 'bg-purple-50'}`}>
                            <div className="flex items-center gap-2">
                              {item.status === 'available' ? <CheckCircle className="w-4 h-4 text-green-600" /> : <Factory className="w-4 h-4 text-purple-600" />}
                              <span>{item.productName}</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs">
                              {item.availableQuantity > 0 && <Badge variant="outline" className="border-green-300 text-green-700">مخزون: {item.availableQuantity}</Badge>}
                              {item.requestedQuantity > item.availableQuantity && <Badge variant="outline" className="border-purple-300 text-purple-700">إنتاج: {item.requestedQuantity - item.availableQuantity}</Badge>}
                              <span className="text-muted-foreground">{item.requestedQuantity} وحدة</span>
                            </div>
                          </div>
                        ))}
                        {tasks.length > 0 && (
                          <div className="pt-2 border-t">
                            <p className="text-xs text-muted-foreground mb-1">مهام الإنتاج: {completedTasks}/{tasks.length} مكتمل</p>
                            <div className="w-full bg-muted rounded-full h-2">
                              <div className="bg-green-500 h-2 rounded-full transition-all" style={{ width: `${(completedTasks / tasks.length) * 100}%` }} />
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })
            )}
          </TabsContent>

          {/* Ready Tab */}
          <TabsContent value="ready" className="space-y-4">
            {readyOrders.length === 0 ? (
              <Card className="p-8 text-center text-muted-foreground">
                <Package className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>لا توجد طلبات جاهزة</p>
              </Card>
            ) : (
              readyOrders.map(order => (
                <Card key={order.id} className="border-emerald-100">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-medium">{order.id.slice(0, 8)} - {order.branchName}</h4>
                        <p className="text-sm text-muted-foreground">{order.items.length} منتج | {new Date(order.createdAt).toLocaleDateString('ar-SA')}</p>
                      </div>
                      <Badge className="bg-emerald-100 text-emerald-800">جاهز - بانتظار تأكيد الفرع</Badge>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          {/* Delivered Tab */}
          <TabsContent value="delivered" className="space-y-4">
            {deliveredOrders.length === 0 ? (
              <Card className="p-8 text-center text-muted-foreground">
                <Truck className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>لا توجد طلبات تم تسليمها</p>
              </Card>
            ) : (
              deliveredOrders.map(order => (
                <Card key={order.id} className="border-green-100 opacity-80">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-medium">{order.id.slice(0, 8)} - {order.branchName}</h4>
                        <p className="text-sm text-muted-foreground">{order.items.length} منتج</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">تم التسليم ✓</Badge>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>

        {/* Review Dialog */}
        <Dialog open={reviewDialogOpen} onOpenChange={setReviewDialogOpen}>
          <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Eye className="w-5 h-5" />
                مراجعة الطلب {selectedOrder?.id.slice(0, 8)} - {selectedOrder?.branchName}
              </DialogTitle>
            </DialogHeader>

            {reviewItems.length > 0 ? (
              <div className="space-y-4">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>موافق</TableHead>
                      <TableHead>المنتج</TableHead>
                      <TableHead>المطلوب</TableHead>
                      <TableHead>من المخزون</TableHead>
                      <TableHead>للإنتاج</TableHead>
                      <TableHead>الشيف</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {reviewItems.map((item, index) => {
                      const dept = departments.find(d => d.id === item.departmentId);
                      const deptChefs = chefs.filter(c => c.departmentId === item.departmentId && c.status === 'active');
                      const stock = factoryInventory.find(fi => fi.productId === item.productId);
                      return (
                        <TableRow key={index} className={!item.approved ? 'opacity-50' : ''}>
                          <TableCell>
                            <Switch checked={item.approved} onCheckedChange={v => updateItem(index, { approved: v })} />
                          </TableCell>
                          <TableCell>
                            <div>
                              <span className="font-medium">{item.productName}</span>
                              {dept && <Badge variant="outline" className="text-xs mr-1">{dept.name}</Badge>}
                              <div className="text-xs text-muted-foreground">مخزون المصنع: {stock?.quantity || 0}</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <Button size="sm" variant="ghost" className="h-6 w-6 p-0" onClick={() => updateItem(index, { approvedQuantity: Math.max(0, item.approvedQuantity - 1) })}>
                                <Minus className="w-3 h-3" />
                              </Button>
                              <Input type="number" value={item.approvedQuantity} className="w-16 h-7 text-center" onChange={e => updateItem(index, { approvedQuantity: parseInt(e.target.value) || 0 })} />
                              <Button size="sm" variant="ghost" className="h-6 w-6 p-0" onClick={() => updateItem(index, { approvedQuantity: item.approvedQuantity + 1 })}>
                                <Plus className="w-3 h-3" />
                              </Button>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Input type="number" value={item.fromStock} className="w-16 h-7 text-center" onChange={e => updateItem(index, { fromStock: parseInt(e.target.value) || 0 })} />
                          </TableCell>
                          <TableCell>
                            <span className="font-medium text-purple-700">{item.toProduction}</span>
                          </TableCell>
                          <TableCell>
                            {item.toProduction > 0 && deptChefs.length > 0 ? (
                              <Select value={item.assignedChefId || ''} onValueChange={v => updateItem(index, { assignedChefId: v })}>
                                <SelectTrigger className="h-7 text-xs w-32">
                                  <SelectValue placeholder="اختر شيف" />
                                </SelectTrigger>
                                <SelectContent>
                                  {deptChefs.map(chef => (
                                    <SelectItem key={chef.id} value={chef.id}>{chef.name}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            ) : item.toProduction > 0 ? (
                              <span className="text-xs text-red-500">لا يوجد شيف</span>
                            ) : (
                              <span className="text-xs text-green-600">من المخزون</span>
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>

                <div>
                  <label className="text-sm font-medium">ملاحظات المراجعة:</label>
                  <Textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="أضف ملاحظات للفرع أو سبب الرفض..." className="mt-1" />
                </div>
              </div>
            ) : (
              <div className="py-4">
                <label className="text-sm font-medium text-red-700">سبب الرفض (إلزامي):</label>
                <Textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="أدخل سبب رفض الطلب..." className="mt-1" />
              </div>
            )}

            <DialogFooter className="gap-2">
              {reviewItems.length > 0 ? (
                <>
                  <Button className="bg-green-600 hover:bg-green-700" onClick={handleApprove}>
                    <CheckCircle className="w-4 h-4 ml-1" />اعتماد ومعالجة
                  </Button>
                  <Button variant="outline" className="border-red-200 text-red-700" onClick={handleReject}>
                    <XCircle className="w-4 h-4 ml-1" />رفض الطلب
                  </Button>
                </>
              ) : (
                <Button variant="destructive" onClick={handleReject}>
                  <XCircle className="w-4 h-4 ml-1" />تأكيد الرفض
                </Button>
              )}
              <Button variant="outline" onClick={() => setReviewDialogOpen(false)}>إلغاء</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default OrderApproval;
