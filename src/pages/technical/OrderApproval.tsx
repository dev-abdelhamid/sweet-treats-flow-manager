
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
import { useToast } from '@/hooks/use-toast';
import { 
  CheckCircle, XCircle, Clock, Building2, ChefHat, Package, 
  MessageSquare, Factory, Warehouse, Minus, Plus, Ban
} from 'lucide-react';
import { initialChefs, getChefsForDepartment } from '@/data/chefs';
import { initialDepartments, getDepartmentById } from '@/data/departments';
import { useAljoudiaStore } from '@/store/aljoudiaStore';

// ====== Types ======
interface ReviewItem {
  name: string;
  quantity: number;
  unit: string;
  estimatedTime: number;
  departmentId?: string;
  productId?: string;
  // Admin review fields
  approved: boolean;
  approvedQuantity: number;
  fromStock: number; // quantity fulfilled from factory stock
  toProduction: number; // quantity to produce
  assignedChefId?: string;
  itemNotes?: string;
}

interface PendingOrder {
  id: string;
  branch: string;
  branchId: string;
  products: {
    name: string;
    quantity: number;
    unit: string;
    estimatedTime: number;
    departmentId?: string;
    productId?: string;
  }[];
  priority: string;
  requestedDate: string;
  notes: string;
  status: string;
  totalAmount: number;
}

interface ApprovedOrder extends PendingOrder {
  approvedAt: string;
  technicalNotes: string;
  reviewedItems: ReviewItem[];
}

const OrderApproval = () => {
  const { toast } = useToast();
  const factoryInventory = useAljoudiaStore(s => s.factoryInventory);
  
  const [selectedOrder, setSelectedOrder] = useState<PendingOrder | null>(null);
  const [reviewItems, setReviewItems] = useState<ReviewItem[]>([]);
  const [notes, setNotes] = useState('');
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);

  const [pendingOrders, setPendingOrders] = useState<PendingOrder[]>([
    {
      id: 'ORD-501', branch: 'فرع الاسياح', branchId: 'br_1',
      products: [
        { name: 'كيك شوكولاتة', quantity: 5, unit: 'قطعة', estimatedTime: 2, departmentId: 'dept_cakes', productId: 'product-2' },
        { name: 'كيك فانيليا', quantity: 3, unit: 'قطعة', estimatedTime: 1.5, departmentId: 'dept_cakes' },
      ],
      priority: 'high', requestedDate: new Date().toISOString(),
      notes: 'مطلوب للحفل الخاص', status: 'pending_technical', totalAmount: 500,
    },
    {
      id: 'ORD-502', branch: 'فرع رياض الخبراء', branchId: 'br_2',
      products: [
        { name: 'كنافة نابلسية', quantity: 10, unit: 'كيلو', estimatedTime: 3, departmentId: 'dept_eastern', productId: 'product-4' },
        { name: 'بقلاوة بالفستق', quantity: 15, unit: 'كيلو', estimatedTime: 2, departmentId: 'dept_baklava' },
      ],
      priority: 'medium', requestedDate: new Date().toISOString(),
      notes: '', status: 'pending_technical', totalAmount: 875,
    },
    {
      id: 'ORD-503', branch: 'فرع القوارة', branchId: 'br_3',
      products: [
        { name: 'شابورة حلوه', quantity: 100, unit: 'قطعة', estimatedTime: 4, departmentId: 'dept_bakery', productId: 'product-1' },
        { name: 'معمول تمر', quantity: 50, unit: 'قطعة', estimatedTime: 3, departmentId: 'dept_eastern' },
      ],
      priority: 'low', requestedDate: new Date().toISOString(),
      notes: 'طلب أسبوعي منتظم', status: 'pending_technical', totalAmount: 750,
    },
    {
      id: 'ORD-504', branch: 'فرع الاسياح', branchId: 'br_1',
      products: [
        { name: 'بسبوسة', quantity: 20, unit: 'كيلو', estimatedTime: 2, departmentId: 'dept_basbousa', productId: 'product-3' },
      ],
      priority: 'high', requestedDate: new Date().toISOString(),
      notes: 'عاجل - نفد المخزون', status: 'pending_technical', totalAmount: 300,
    },
  ]);

  const [approvedOrders, setApprovedOrders] = useState<ApprovedOrder[]>([]);
  const [rejectedOrders, setRejectedOrders] = useState<any[]>([]);
  const [inProductionOrders, setInProductionOrders] = useState<any[]>([]);

  // Open review dialog with item-level data
  const openReview = (order: PendingOrder) => {
    setSelectedOrder(order);
    const items: ReviewItem[] = order.products.map(p => {
      const stockItem = p.productId ? factoryInventory.find(fi => fi.productId === p.productId) : null;
      const availableStock = stockItem?.quantity || 0;
      const canFulfillFromStock = Math.min(availableStock, p.quantity);
      return {
        ...p,
        approved: true,
        approvedQuantity: p.quantity,
        fromStock: canFulfillFromStock,
        toProduction: Math.max(0, p.quantity - canFulfillFromStock),
      };
    });
    setReviewItems(items);
    setNotes('');
    setReviewDialogOpen(true);
  };

  // Update individual item
  const updateItem = (index: number, updates: Partial<ReviewItem>) => {
    setReviewItems(prev => prev.map((item, i) => {
      if (i !== index) return item;
      const updated = { ...item, ...updates };
      // Auto-calc: toProduction = approvedQuantity - fromStock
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
    const approved: ApprovedOrder = {
      ...selectedOrder,
      status: 'approved',
      approvedAt: new Date().toISOString(),
      technicalNotes: notes,
      reviewedItems: reviewItems,
    };
    setPendingOrders(prev => prev.filter(o => o.id !== selectedOrder.id));
    setApprovedOrders(prev => [...prev, approved]);
    setReviewDialogOpen(false);
    toast({ title: 'تم اعتماد الطلب', description: `تم اعتماد ${selectedOrder.id} - ${activeItems.length} عنصر من ${reviewItems.length}` });
  };

  const handleReject = () => {
    if (!selectedOrder) return;
    if (!notes) {
      toast({ title: 'مطلوب', description: 'أدخل سبب الرفض', variant: 'destructive' });
      return;
    }
    setPendingOrders(prev => prev.filter(o => o.id !== selectedOrder.id));
    setRejectedOrders(prev => [...prev, { ...selectedOrder, status: 'rejected', rejectionReason: notes, rejectedAt: new Date().toISOString() }]);
    setReviewDialogOpen(false);
    toast({ title: 'تم رفض الطلب', variant: 'destructive' });
  };

  const handleMoveToProduction = (order: ApprovedOrder) => {
    setApprovedOrders(prev => prev.filter(o => o.id !== order.id));
    setInProductionOrders(prev => [...prev, { ...order, status: 'in_production', startedAt: new Date().toISOString() }]);
    toast({ title: 'تم بدء الإنتاج', description: `الطلب ${order.id} أصبح قيد الإنتاج` });
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high': return <Badge className="bg-red-500 text-white">عالي</Badge>;
      case 'medium': return <Badge className="bg-yellow-100 text-yellow-800">متوسط</Badge>;
      default: return <Badge variant="secondary">منخفض</Badge>;
    }
  };

  const totalEstimatedTime = (products: { estimatedTime: number }[]) => products.reduce((sum, p) => sum + p.estimatedTime, 0);

  return (
    <DashboardLayout title="اعتماد الطلبات" subtitle="مراجعة واعتماد طلبات الإنتاج مع تحكم على مستوى العنصر">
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
          <Card className="border-green-200 bg-green-50/50">
            <CardContent className="p-4 text-center">
              <CheckCircle className="w-7 h-7 mx-auto mb-1 text-green-600" />
              <p className="text-2xl font-bold text-green-800">{approvedOrders.length}</p>
              <p className="text-xs text-green-600">معتمد</p>
            </CardContent>
          </Card>
          <Card className="border-red-200 bg-red-50/50">
            <CardContent className="p-4 text-center">
              <XCircle className="w-7 h-7 mx-auto mb-1 text-red-600" />
              <p className="text-2xl font-bold text-red-800">{rejectedOrders.length}</p>
              <p className="text-xs text-red-600">مرفوض</p>
            </CardContent>
          </Card>
          <Card className="border-purple-200 bg-purple-50/50">
            <CardContent className="p-4 text-center">
              <Factory className="w-7 h-7 mx-auto mb-1 text-purple-600" />
              <p className="text-2xl font-bold text-purple-800">{inProductionOrders.length}</p>
              <p className="text-xs text-purple-600">قيد التنفيذ</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="pending" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="pending">
              في الانتظار
              {pendingOrders.length > 0 && <Badge className="mr-1 bg-red-500 text-white text-xs">{pendingOrders.length}</Badge>}
            </TabsTrigger>
            <TabsTrigger value="approved">معتمد ({approvedOrders.length})</TabsTrigger>
            <TabsTrigger value="in_production">قيد التنفيذ ({inProductionOrders.length})</TabsTrigger>
            <TabsTrigger value="rejected">مرفوض ({rejectedOrders.length})</TabsTrigger>
          </TabsList>

          {/* Pending Tab */}
          <TabsContent value="pending" className="space-y-4">
            {pendingOrders.length === 0 ? (
              <Card className="p-8 text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">لا توجد طلبات معلقة</h3>
              </Card>
            ) : (
              pendingOrders.map(order => (
                <Card key={order.id} className="hover:shadow-md transition-shadow border-blue-100">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="flex items-center gap-2 text-base">
                          <Package className="w-5 h-5 text-blue-600" />
                          {order.id}
                          {getPriorityBadge(order.priority)}
                        </CardTitle>
                        <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1"><Building2 className="w-3 h-3" />{order.branch}</span>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />~{totalEstimatedTime(order.products)} ساعة</span>
                        </div>
                      </div>
                      <span className="font-bold text-lg">{order.totalAmount} ر.س</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {order.products.map((product, index) => {
                        const dept = getDepartmentById(product.departmentId || '');
                        const stock = product.productId ? factoryInventory.find(fi => fi.productId === product.productId)?.quantity : null;
                        return (
                          <div key={index} className="flex justify-between items-center p-2 bg-muted/50 rounded text-sm">
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{product.name}</span>
                              {dept && <Badge variant="outline" className="text-xs">{dept.name}</Badge>}
                            </div>
                            <div className="flex items-center gap-3 text-muted-foreground">
                              <span>{product.quantity} {product.unit}</span>
                              {stock !== null && stock !== undefined && (
                                <Badge variant="outline" className={`text-xs ${stock > 0 ? 'border-green-300 text-green-700' : 'border-red-300 text-red-700'}`}>
                                  <Warehouse className="w-3 h-3 ml-1" />مخزون: {stock}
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

          {/* Approved Tab */}
          <TabsContent value="approved" className="space-y-4">
            {approvedOrders.length === 0 ? (
              <Card className="p-8 text-center">
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-2 opacity-50" />
                <p className="text-muted-foreground">ستظهر الطلبات المعتمدة هنا</p>
              </Card>
            ) : (
              approvedOrders.map(order => (
                <Card key={order.id} className="border-green-100">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-base flex items-center gap-2">
                        {order.id} - {order.branch}
                        {getPriorityBadge(order.priority)}
                      </CardTitle>
                      <Button size="sm" onClick={() => handleMoveToProduction(order)}>
                        <Factory className="w-4 h-4 ml-1" />بدء الإنتاج
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-1 text-sm">
                      {order.reviewedItems?.map((item, i) => {
                        const dept = getDepartmentById(item.departmentId || '');
                        const chef = item.assignedChefId ? initialChefs.find(c => c.id === item.assignedChefId) : null;
                        return (
                          <div key={i} className={`flex justify-between items-center p-2 rounded ${item.approved ? 'bg-green-50' : 'bg-red-50 opacity-60'}`}>
                            <div className="flex items-center gap-2">
                              {item.approved ? <CheckCircle className="w-4 h-4 text-green-600" /> : <Ban className="w-4 h-4 text-red-500" />}
                              <span className={!item.approved ? 'line-through' : ''}>{item.name}</span>
                              {dept && <Badge variant="outline" className="text-xs">{dept.name}</Badge>}
                            </div>
                            {item.approved && (
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                {item.fromStock > 0 && <Badge variant="outline" className="border-blue-300 text-blue-700">مخزون: {item.fromStock}</Badge>}
                                {item.toProduction > 0 && <Badge variant="outline" className="border-orange-300 text-orange-700">إنتاج: {item.toProduction}</Badge>}
                                {chef && <Badge variant="outline" className="border-purple-300 text-purple-700"><ChefHat className="w-3 h-3 ml-1" />{chef.name}</Badge>}
                                <span>{item.approvedQuantity} {item.unit}</span>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                    {order.technicalNotes && <p className="text-xs text-muted-foreground mt-2">ملاحظات: {order.technicalNotes}</p>}
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          {/* In Production Tab */}
          <TabsContent value="in_production">
            {inProductionOrders.length === 0 ? (
              <Card className="p-8 text-center">
                <Factory className="w-12 h-12 text-blue-500 mx-auto mb-2 opacity-50" />
                <p className="text-muted-foreground">لا توجد طلبات قيد التنفيذ</p>
              </Card>
            ) : (
              <Card>
                <CardContent className="p-4">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>رقم الطلب</TableHead>
                        <TableHead>الفرع</TableHead>
                        <TableHead>العناصر</TableHead>
                        <TableHead>بدأ في</TableHead>
                        <TableHead>الحالة</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {inProductionOrders.map(o => (
                        <TableRow key={o.id}>
                          <TableCell className="font-medium">{o.id}</TableCell>
                          <TableCell>{o.branch}</TableCell>
                          <TableCell>{o.reviewedItems?.filter((i: ReviewItem) => i.approved).length || o.products.length} عنصر</TableCell>
                          <TableCell>{new Date(o.startedAt).toLocaleTimeString('ar-SA')}</TableCell>
                          <TableCell><Badge className="bg-purple-100 text-purple-800">قيد التنفيذ</Badge></TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Rejected Tab */}
          <TabsContent value="rejected">
            {rejectedOrders.length === 0 ? (
              <Card className="p-8 text-center">
                <XCircle className="w-12 h-12 text-red-500 mx-auto mb-2 opacity-50" />
                <p className="text-muted-foreground">لا توجد طلبات مرفوضة</p>
              </Card>
            ) : (
              <Card>
                <CardContent className="p-4">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>رقم الطلب</TableHead>
                        <TableHead>الفرع</TableHead>
                        <TableHead>سبب الرفض</TableHead>
                        <TableHead>التاريخ</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {rejectedOrders.map(o => (
                        <TableRow key={o.id}>
                          <TableCell className="font-medium">{o.id}</TableCell>
                          <TableCell>{o.branch}</TableCell>
                          <TableCell className="text-red-600">{o.rejectionReason}</TableCell>
                          <TableCell>{new Date(o.rejectedAt).toLocaleTimeString('ar-SA')}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>

        {/* Review Dialog - Item Level Control */}
        <Dialog open={reviewDialogOpen} onOpenChange={setReviewDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                مراجعة الطلب {selectedOrder?.id}
                <Badge variant="outline">{selectedOrder?.branch}</Badge>
              </DialogTitle>
            </DialogHeader>
            {selectedOrder && (
              <div className="space-y-4">
                {/* Item-level review */}
                {reviewItems.length > 0 && (
                  <div className="space-y-3">
                    <p className="text-sm font-semibold">عناصر الطلب - تحكم لكل عنصر:</p>
                    {reviewItems.map((item, index) => {
                      const dept = getDepartmentById(item.departmentId || '');
                      const availableChefs = item.departmentId ? getChefsForDepartment(item.departmentId) : [];
                      const stockItem = item.productId ? factoryInventory.find(fi => fi.productId === item.productId) : null;
                      
                      return (
                        <Card key={index} className={`p-3 ${item.approved ? 'border-green-200' : 'border-red-200 bg-red-50/30'}`}>
                          <div className="space-y-3">
                            {/* Item header */}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <Switch checked={item.approved} onCheckedChange={(v) => updateItem(index, { approved: v })} />
                                <span className={`font-medium ${!item.approved ? 'line-through text-muted-foreground' : ''}`}>{item.name}</span>
                                {dept && <Badge variant="outline" className="text-xs">{dept.name}</Badge>}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                طلب أصلي: {item.quantity} {item.unit}
                                {stockItem && <span className="mr-2 text-blue-600">(مخزون: {stockItem.quantity})</span>}
                              </div>
                            </div>

                            {item.approved && (
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                {/* Approved quantity */}
                                <div>
                                  <label className="text-xs text-muted-foreground">الكمية المعتمدة</label>
                                  <div className="flex items-center gap-1 mt-1">
                                    <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => updateItem(index, { approvedQuantity: Math.max(0, item.approvedQuantity - 1) })}>
                                      <Minus className="w-3 h-3" />
                                    </Button>
                                    <Input type="number" value={item.approvedQuantity} onChange={e => updateItem(index, { approvedQuantity: Math.max(0, parseFloat(e.target.value) || 0) })} className="h-8 text-center w-20" step="0.25" />
                                    <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => updateItem(index, { approvedQuantity: item.approvedQuantity + 1 })}>
                                      <Plus className="w-3 h-3" />
                                    </Button>
                                  </div>
                                </div>

                                {/* From stock */}
                                <div>
                                  <label className="text-xs text-muted-foreground flex items-center gap-1">
                                    <Warehouse className="w-3 h-3" />من المخزون
                                  </label>
                                  <Input type="number" value={item.fromStock} onChange={e => updateItem(index, { fromStock: Math.min(parseFloat(e.target.value) || 0, item.approvedQuantity) })} className="h-8 mt-1" step="0.25" min={0} max={item.approvedQuantity} />
                                </div>

                                {/* To production (auto-calculated) */}
                                <div>
                                  <label className="text-xs text-muted-foreground flex items-center gap-1">
                                    <Factory className="w-3 h-3" />للإنتاج
                                  </label>
                                  <div className="h-8 mt-1 flex items-center px-3 bg-muted rounded-md text-sm font-medium">
                                    {item.toProduction} {item.unit}
                                  </div>
                                </div>
                              </div>
                            )}

                            {/* Chef assignment (only if toProduction > 0) */}
                            {item.approved && item.toProduction > 0 && availableChefs.length > 0 && (
                              <div>
                                <label className="text-xs text-muted-foreground flex items-center gap-1">
                                  <ChefHat className="w-3 h-3" />تعيين شيف للإنتاج
                                </label>
                                <Select value={item.assignedChefId || ''} onValueChange={v => updateItem(index, { assignedChefId: v })}>
                                  <SelectTrigger className="h-8 mt-1">
                                    <SelectValue placeholder="اختر الشيف..." />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {availableChefs.map(chef => (
                                      <SelectItem key={chef.id} value={chef.id}>{chef.name} - {chef.specialtyEn}</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                            )}
                          </div>
                        </Card>
                      );
                    })}
                  </div>
                )}

                {/* Summary */}
                {reviewItems.length > 0 && (
                  <Card className="p-3 bg-muted/50">
                    <div className="grid grid-cols-3 gap-4 text-center text-sm">
                      <div>
                        <p className="text-muted-foreground">عناصر معتمدة</p>
                        <p className="font-bold text-green-700">{reviewItems.filter(i => i.approved).length} / {reviewItems.length}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">من المخزون</p>
                        <p className="font-bold text-blue-700">{reviewItems.filter(i => i.approved).reduce((s, i) => s + i.fromStock, 0)}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">للإنتاج</p>
                        <p className="font-bold text-orange-700">{reviewItems.filter(i => i.approved).reduce((s, i) => s + i.toProduction, 0)}</p>
                      </div>
                    </div>
                  </Card>
                )}

                <div>
                  <label className="text-sm font-medium">ملاحظات:</label>
                  <Textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="أضف ملاحظاتك أو سبب الرفض..." className="mt-1" />
                </div>
              </div>
            )}
            <DialogFooter className="gap-2">
              {reviewItems.length > 0 && (
                <Button className="bg-green-600 hover:bg-green-700" onClick={handleApprove}>
                  <CheckCircle className="w-4 h-4 ml-1" />اعتماد
                </Button>
              )}
              <Button variant="destructive" onClick={handleReject}>
                <XCircle className="w-4 h-4 ml-1" />رفض
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default OrderApproval;
