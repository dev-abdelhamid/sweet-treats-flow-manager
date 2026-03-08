
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { 
  CheckCircle, XCircle, Clock, AlertTriangle, Building2, ChefHat, Package, 
  MessageSquare, Eye, Factory, ArrowRight, Edit
} from 'lucide-react';
import { initialChefs } from '@/data/chefs';
import { initialDepartments } from '@/data/departments';

interface OrderProduct {
  name: string;
  quantity: number;
  unit: string;
  estimatedTime: number;
  departmentId?: string;
}

interface PendingOrder {
  id: string;
  branch: string;
  branchId: string;
  products: OrderProduct[];
  priority: string;
  requestedDate: string;
  notes: string;
  status: string;
  totalAmount: number;
}

const OrderApproval = () => {
  const { toast } = useToast();
  const [selectedOrder, setSelectedOrder] = useState<PendingOrder | null>(null);
  const [notes, setNotes] = useState('');
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [assignChefId, setAssignChefId] = useState('');

  const [pendingOrders, setPendingOrders] = useState<PendingOrder[]>([
    {
      id: 'ORD-501', branch: 'فرع الاسياح', branchId: 'br_1',
      products: [
        { name: 'كيك شوكولاتة', quantity: 5, unit: 'قطعة', estimatedTime: 2, departmentId: 'dept_cakes' },
        { name: 'كيك فانيليا', quantity: 3, unit: 'قطعة', estimatedTime: 1.5, departmentId: 'dept_cakes' },
      ],
      priority: 'high', requestedDate: new Date().toISOString(),
      notes: 'مطلوب للحفل الخاص', status: 'pending_technical', totalAmount: 500,
    },
    {
      id: 'ORD-502', branch: 'فرع رياض الخبراء', branchId: 'br_2',
      products: [
        { name: 'كنافة نابلسية', quantity: 10, unit: 'كيلو', estimatedTime: 3, departmentId: 'dept_oriental' },
        { name: 'بقلاوة بالفستق', quantity: 15, unit: 'كيلو', estimatedTime: 2, departmentId: 'dept_oriental' },
      ],
      priority: 'medium', requestedDate: new Date().toISOString(),
      notes: '', status: 'pending_technical', totalAmount: 875,
    },
    {
      id: 'ORD-503', branch: 'فرع القوارة', branchId: 'br_3',
      products: [
        { name: 'شابورة حلوه', quantity: 100, unit: 'قطعة', estimatedTime: 4, departmentId: 'dept_pastries' },
        { name: 'معمول تمر', quantity: 50, unit: 'قطعة', estimatedTime: 3, departmentId: 'dept_pastries' },
      ],
      priority: 'low', requestedDate: new Date().toISOString(),
      notes: 'طلب أسبوعي منتظم', status: 'pending_technical', totalAmount: 750,
    },
    {
      id: 'ORD-504', branch: 'فرع الاسياح', branchId: 'br_1',
      products: [
        { name: 'بسبوسة', quantity: 20, unit: 'كيلو', estimatedTime: 2, departmentId: 'dept_oriental' },
      ],
      priority: 'high', requestedDate: new Date().toISOString(),
      notes: 'عاجل - نفد المخزون', status: 'pending_technical', totalAmount: 300,
    },
  ]);

  const [approvedOrders, setApprovedOrders] = useState<any[]>([]);
  const [rejectedOrders, setRejectedOrders] = useState<any[]>([]);
  const [inProductionOrders, setInProductionOrders] = useState<any[]>([]);

  const handleApprove = () => {
    if (!selectedOrder) return;
    const approved = {
      ...selectedOrder,
      status: 'approved',
      approvedAt: new Date().toISOString(),
      technicalNotes: notes,
      assignedChefId: assignChefId || undefined,
      assignedChefName: assignChefId ? initialChefs.find(c => c.id === assignChefId)?.name : undefined,
    };
    setPendingOrders(prev => prev.filter(o => o.id !== selectedOrder.id));
    setApprovedOrders(prev => [...prev, approved]);
    setReviewDialogOpen(false);
    setNotes('');
    setAssignChefId('');
    toast({ title: 'تم اعتماد الطلب', description: `تم اعتماد ${selectedOrder.id} وإرساله للإنتاج` });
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
    setNotes('');
    toast({ title: 'تم رفض الطلب', variant: 'destructive' });
  };

  const handleMoveToProduction = (order: any) => {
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

  const totalEstimatedTime = (products: OrderProduct[]) => products.reduce((sum, p) => sum + p.estimatedTime, 0);

  return (
    <DashboardLayout title="اعتماد الطلبات" subtitle="مراجعة واعتماد طلبات الإنتاج وتوزيعها على الأقسام">
      <div className="space-y-6">
        {/* الإحصائيات */}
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

          <TabsContent value="pending" className="space-y-4">
            {pendingOrders.length === 0 ? (
              <Card className="p-8 text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">لا توجد طلبات معلقة</h3>
                <p className="text-muted-foreground">تمت مراجعة جميع الطلبات</p>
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
                    <div className="space-y-3">
                      <div className="space-y-1">
                        {order.products.map((product, index) => {
                          const dept = initialDepartments.find(d => d.id === product.departmentId);
                          return (
                            <div key={index} className="flex justify-between items-center p-2 bg-blue-50 rounded text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium">{product.name}</span>
                                {dept && <Badge variant="outline" className="text-xs">{dept.name}</Badge>}
                              </div>
                              <div className="flex items-center gap-3 text-muted-foreground">
                                <span>{product.quantity} {product.unit}</span>
                                <span>~{product.estimatedTime} ساعة</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {order.notes && (
                        <div className="p-2 bg-yellow-50 rounded flex items-start gap-2 text-sm">
                          <MessageSquare className="w-4 h-4 text-yellow-600 mt-0.5 shrink-0" />
                          <span>{order.notes}</span>
                        </div>
                      )}

                      <div className="flex gap-2 pt-2 border-t">
                        <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => {
                          setSelectedOrder(order);
                          setReviewDialogOpen(true);
                        }}>
                          <CheckCircle className="w-4 h-4 ml-1" />اعتماد
                        </Button>
                        <Button size="sm" variant="outline" className="border-red-200 text-red-700 hover:bg-red-50" onClick={() => {
                          setSelectedOrder(order);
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

          <TabsContent value="approved" className="space-y-4">
            {approvedOrders.length === 0 ? (
              <Card className="p-8 text-center">
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-2 opacity-50" />
                <p className="text-muted-foreground">ستظهر الطلبات المعتمدة هنا</p>
              </Card>
            ) : (
              <Card>
                <CardContent className="p-4">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>رقم الطلب</TableHead>
                        <TableHead>الفرع</TableHead>
                        <TableHead>المبلغ</TableHead>
                        <TableHead>الشيف</TableHead>
                        <TableHead>وقت الاعتماد</TableHead>
                        <TableHead>إجراءات</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {approvedOrders.map(o => (
                        <TableRow key={o.id}>
                          <TableCell className="font-medium">{o.id}</TableCell>
                          <TableCell>{o.branch}</TableCell>
                          <TableCell>{o.totalAmount} ر.س</TableCell>
                          <TableCell>{o.assignedChefName || 'غير معين'}</TableCell>
                          <TableCell>{new Date(o.approvedAt).toLocaleTimeString('ar-SA')}</TableCell>
                          <TableCell>
                            <Button size="sm" onClick={() => handleMoveToProduction(o)}>
                              <Factory className="w-4 h-4 ml-1" />بدء الإنتاج
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            )}
          </TabsContent>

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
                        <TableHead>المنتجات</TableHead>
                        <TableHead>بدأ في</TableHead>
                        <TableHead>الحالة</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {inProductionOrders.map(o => (
                        <TableRow key={o.id}>
                          <TableCell className="font-medium">{o.id}</TableCell>
                          <TableCell>{o.branch}</TableCell>
                          <TableCell>{o.products.length} منتج</TableCell>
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

        {/* Dialog المراجعة */}
        <Dialog open={reviewDialogOpen} onOpenChange={setReviewDialogOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>مراجعة الطلب {selectedOrder?.id}</DialogTitle>
            </DialogHeader>
            {selectedOrder && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div><span className="text-muted-foreground">الفرع:</span> <span className="font-medium">{selectedOrder.branch}</span></div>
                  <div><span className="text-muted-foreground">المبلغ:</span> <span className="font-medium">{selectedOrder.totalAmount} ر.س</span></div>
                  <div><span className="text-muted-foreground">الأولوية:</span> {getPriorityBadge(selectedOrder.priority)}</div>
                  <div><span className="text-muted-foreground">الوقت المقدر:</span> <span className="font-medium">{totalEstimatedTime(selectedOrder.products)} ساعة</span></div>
                </div>

                <div>
                  <p className="text-sm font-medium mb-2">المنتجات:</p>
                  {selectedOrder.products.map((p, i) => (
                    <div key={i} className="flex justify-between p-2 bg-muted/50 rounded mb-1 text-sm">
                      <span>{p.name}</span>
                      <span>{p.quantity} {p.unit}</span>
                    </div>
                  ))}
                </div>

                <div>
                  <label className="text-sm font-medium">تعيين شيف (اختياري):</label>
                  <Select value={assignChefId} onValueChange={setAssignChefId}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="اختر الشيف..." />
                    </SelectTrigger>
                    <SelectContent>
{initialChefs.filter(c => c.status === 'active').map(chef => (
                        <SelectItem key={chef.id} value={chef.id}>{chef.name} - {initialDepartments.find(d => chef.departmentIds.includes(d.id))?.name || ''}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium">ملاحظات:</label>
                  <Textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="أضف ملاحظاتك أو سبب الرفض..." className="mt-1" />
                </div>
              </div>
            )}
            <DialogFooter className="gap-2">
              <Button className="bg-green-600 hover:bg-green-700" onClick={handleApprove}>
                <CheckCircle className="w-4 h-4 ml-1" />اعتماد وإرسال للإنتاج
              </Button>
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
