
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Link } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { 
  Settings, ClipboardList, CheckCircle, Users, TrendingUp, AlertTriangle, Package, FileText,
  Clock, Factory, ChefHat, Eye, XCircle, ArrowRight, BarChart3, Building2, MessageSquare,
  Truck, Activity, Shield
} from 'lucide-react';
import { initialFactoryInventory, initialProductionRequests } from '@/data/inventory';
import { initialDepartments } from '@/data/departments';
import { initialChefs } from '@/data/chefs';
import { useAljoudiaStore } from '@/store/aljoudiaStore';

const TechnicalDashboard = () => {
  const { toast } = useToast();
  const store = useAljoudiaStore();
  const orders = store.getOrders?.() || [];
  const branchOrders = store.getBranchOrders?.() || [];

  const inventory = initialFactoryInventory;
  const productionRequests = initialProductionRequests;
  const departments = initialDepartments;
  const chefs = initialChefs;

  const [selectedOrderForReview, setSelectedOrderForReview] = useState<any>(null);
  const [reviewNotes, setReviewNotes] = useState('');
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);

  // الطلبات المعلقة للمراجعة الفنية
  const pendingTechnicalOrders = [
    {
      id: 'ORD-501', branch: 'فرع الاسياح', department: 'الكيك', products: [
        { name: 'كيكة الشوكولاتة', quantity: 10, unit: 'قطعة' },
        { name: 'كيك فانيليا', quantity: 5, unit: 'قطعة' },
      ], priority: 'high', requestedDate: new Date().toISOString(), status: 'pending_technical',
      notes: 'مطلوب قبل الساعة 2 ظهراً', totalAmount: 450,
    },
    {
      id: 'ORD-502', branch: 'فرع رياض الخبراء', department: 'الحلويات الشرقية', products: [
        { name: 'بسبوسة', quantity: 20, unit: 'كيلو' },
        { name: 'كنافة نابلسية', quantity: 15, unit: 'كيلو' },
      ], priority: 'medium', requestedDate: new Date().toISOString(), status: 'pending_technical',
      notes: '', totalAmount: 875,
    },
    {
      id: 'ORD-503', branch: 'فرع القوارة', department: 'الشعبيات', products: [
        { name: 'شابورة حلوه', quantity: 50, unit: 'قطعة' },
      ], priority: 'low', requestedDate: new Date().toISOString(), status: 'pending_technical',
      notes: 'طلب أسبوعي منتظم', totalAmount: 250,
    },
  ];

  const [technicalOrders, setTechnicalOrders] = useState(pendingTechnicalOrders);
  const [approvedOrders, setApprovedOrders] = useState<any[]>([]);
  const [rejectedOrders, setRejectedOrders] = useState<any[]>([]);

  const lowStockItems = inventory.filter(i => i.status === 'low_stock' || i.status === 'out_of_stock');
  const pendingRequests = productionRequests.filter(r => r.status === 'pending');
  const activeChefs = chefs.filter(c => c.status === 'active');

  const handleApprove = (order: any) => {
    setTechnicalOrders(prev => prev.filter(o => o.id !== order.id));
    setApprovedOrders(prev => [...prev, { ...order, status: 'approved', approvedAt: new Date().toISOString(), technicalNotes: reviewNotes }]);
    setReviewDialogOpen(false);
    setReviewNotes('');
    toast({ title: 'تم اعتماد الطلب', description: `تم اعتماد الطلب ${order.id} وإرساله للإنتاج` });
  };

  const handleReject = (order: any) => {
    if (!reviewNotes) {
      toast({ title: 'مطلوب', description: 'يرجى إضافة سبب الرفض', variant: 'destructive' });
      return;
    }
    setTechnicalOrders(prev => prev.filter(o => o.id !== order.id));
    setRejectedOrders(prev => [...prev, { ...order, status: 'rejected', rejectedAt: new Date().toISOString(), rejectionReason: reviewNotes }]);
    setReviewDialogOpen(false);
    setReviewNotes('');
    toast({ title: 'تم رفض الطلب', description: `تم رفض الطلب ${order.id}`, variant: 'destructive' });
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high': return <Badge className="bg-red-100 text-red-800">عالي</Badge>;
      case 'medium': return <Badge className="bg-yellow-100 text-yellow-800">متوسط</Badge>;
      default: return <Badge className="bg-green-100 text-green-800">منخفض</Badge>;
    }
  };

  return (
    <DashboardLayout 
      title="لوحة تحكم المدير الفني" 
      subtitle="مراجعة واعتماد الطلبات والإشراف الفني على العمليات التشغيلية"
    >
      <div className="space-y-6">
        {/* الإحصائيات */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <Card className="border-yellow-200 bg-yellow-50/50">
            <CardContent className="p-4 text-center">
              <ClipboardList className="h-6 w-6 mx-auto mb-1 text-yellow-600" />
              <p className="text-2xl font-bold text-yellow-800">{technicalOrders.length}</p>
              <p className="text-xs text-yellow-600">للمراجعة</p>
            </CardContent>
          </Card>
          <Card className="border-green-200 bg-green-50/50">
            <CardContent className="p-4 text-center">
              <CheckCircle className="h-6 w-6 mx-auto mb-1 text-green-600" />
              <p className="text-2xl font-bold text-green-800">{approvedOrders.length + 15}</p>
              <p className="text-xs text-green-600">معتمد اليوم</p>
            </CardContent>
          </Card>
          <Card className="border-red-200 bg-red-50/50">
            <CardContent className="p-4 text-center">
              <XCircle className="h-6 w-6 mx-auto mb-1 text-red-600" />
              <p className="text-2xl font-bold text-red-800">{rejectedOrders.length + 2}</p>
              <p className="text-xs text-red-600">مرفوض</p>
            </CardContent>
          </Card>
          <Card className="border-blue-200 bg-blue-50/50">
            <CardContent className="p-4 text-center">
              <Factory className="h-6 w-6 mx-auto mb-1 text-blue-600" />
              <p className="text-2xl font-bold text-blue-800">{pendingRequests.length + 12}</p>
              <p className="text-xs text-blue-600">قيد التنفيذ</p>
            </CardContent>
          </Card>
          <Card className="border-orange-200 bg-orange-50/50">
            <CardContent className="p-4 text-center">
              <AlertTriangle className="h-6 w-6 mx-auto mb-1 text-orange-600" />
              <p className="text-2xl font-bold text-orange-800">{lowStockItems.length}</p>
              <p className="text-xs text-orange-600">مشاكل فنية</p>
            </CardContent>
          </Card>
          <Card className="border-purple-200 bg-purple-50/50">
            <CardContent className="p-4 text-center">
              <TrendingUp className="h-6 w-6 mx-auto mb-1 text-purple-600" />
              <p className="text-2xl font-bold text-purple-800">94%</p>
              <p className="text-xs text-purple-600">الإنتاجية</p>
            </CardContent>
          </Card>
        </div>

        {/* روابط سريعة */}
        <div className="flex flex-wrap gap-2">
          <Link to="/technical/order-approval"><Button size="sm" className="gap-1"><CheckCircle className="w-4 h-4" />اعتماد الطلبات</Button></Link>
          <Link to="/admin/order-review"><Button size="sm" variant="outline" className="gap-1"><ClipboardList className="w-4 h-4" />مراجعة الطلبات</Button></Link>
          <Link to="/admin/orders"><Button size="sm" variant="outline" className="gap-1"><Package className="w-4 h-4" />طلبات الفروع</Button></Link>
          <Link to="/admin/returns-management"><Button size="sm" variant="outline" className="gap-1"><Activity className="w-4 h-4" />المرتجعات</Button></Link>
          <Link to="/admin/reports/daily"><Button size="sm" variant="outline" className="gap-1"><BarChart3 className="w-4 h-4" />التقارير</Button></Link>
        </div>

        <Tabs defaultValue="pending" className="space-y-4">
          <TabsList>
            <TabsTrigger value="pending">
              طلبات للمراجعة
              {technicalOrders.length > 0 && <Badge className="mr-1 bg-red-500 text-white text-xs">{technicalOrders.length}</Badge>}
            </TabsTrigger>
            <TabsTrigger value="approved">معتمدة ({approvedOrders.length})</TabsTrigger>
            <TabsTrigger value="rejected">مرفوضة ({rejectedOrders.length})</TabsTrigger>
            <TabsTrigger value="monitoring">المراقبة الفنية</TabsTrigger>
            <TabsTrigger value="inventory">حالة المخزون</TabsTrigger>
          </TabsList>

          {/* الطلبات المعلقة */}
          <TabsContent value="pending" className="space-y-4">
            {technicalOrders.length === 0 ? (
              <Card className="p-8 text-center">
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
                <p className="font-medium">لا توجد طلبات معلقة</p>
                <p className="text-sm text-muted-foreground">تمت مراجعة جميع الطلبات</p>
              </Card>
            ) : (
              technicalOrders.map(order => (
                <Card key={order.id} className="hover:shadow-md transition-shadow">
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
                          <span className="flex items-center gap-1"><Factory className="w-3 h-3" />{order.department}</span>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{new Date(order.requestedDate).toLocaleDateString('ar-SA')}</span>
                        </div>
                      </div>
                      <span className="font-bold text-lg">{order.totalAmount} ر.س</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-2">
                        {order.products.map((p: any, i: number) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            {p.name} × {p.quantity} {p.unit}
                          </Badge>
                        ))}
                      </div>
                      {order.notes && (
                        <div className="p-2 bg-yellow-50 rounded text-sm flex items-start gap-2">
                          <MessageSquare className="w-4 h-4 text-yellow-600 mt-0.5 shrink-0" />
                          <span>{order.notes}</span>
                        </div>
                      )}
                      <div className="flex gap-2 pt-2 border-t">
                        <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => {
                          setSelectedOrderForReview(order);
                          setReviewDialogOpen(true);
                        }}>
                          <CheckCircle className="w-4 h-4 ml-1" />
                          اعتماد
                        </Button>
                        <Button size="sm" variant="outline" className="border-red-200 text-red-700 hover:bg-red-50" onClick={() => {
                          setSelectedOrderForReview(order);
                          setReviewDialogOpen(true);
                        }}>
                          <XCircle className="w-4 h-4 ml-1" />
                          رفض
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Eye className="w-4 h-4 ml-1" />
                          تفاصيل
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          {/* المعتمدة */}
          <TabsContent value="approved">
            <Card>
              <CardContent className="p-6">
                {approvedOrders.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <CheckCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>الطلبات المعتمدة اليوم ستظهر هنا</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>رقم الطلب</TableHead>
                        <TableHead>الفرع</TableHead>
                        <TableHead>المبلغ</TableHead>
                        <TableHead>تاريخ الاعتماد</TableHead>
                        <TableHead>ملاحظات</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {approvedOrders.map(o => (
                        <TableRow key={o.id}>
                          <TableCell className="font-medium">{o.id}</TableCell>
                          <TableCell>{o.branch}</TableCell>
                          <TableCell>{o.totalAmount} ر.س</TableCell>
                          <TableCell>{new Date(o.approvedAt).toLocaleTimeString('ar-SA')}</TableCell>
                          <TableCell className="text-sm text-muted-foreground">{o.technicalNotes || '-'}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* المرفوضة */}
          <TabsContent value="rejected">
            <Card>
              <CardContent className="p-6">
                {rejectedOrders.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <XCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>لا توجد طلبات مرفوضة</p>
                  </div>
                ) : (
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
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* المراقبة الفنية */}
          <TabsContent value="monitoring" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">حالة الأقسام</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {departments.filter(d => d.isActive).map(dept => {
                      const deptChefs = chefs.filter(c => c.departmentIds?.includes(dept.id));
                      const deptPending = productionRequests.filter(r => r.departmentId === dept.id && r.status === 'pending');
                      const efficiency = Math.floor(Math.random() * 15) + 85;
                      return (
                        <div key={dept.id} className="p-3 border rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-medium">{dept.name}</span>
                            <Badge variant={efficiency > 90 ? 'default' : 'secondary'}>{efficiency}%</Badge>
                          </div>
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>{deptChefs.length} شيف</span>
                            <span>{deptPending.length} طلب معلق</span>
                            <span>{dept.workingHours.start} - {dept.workingHours.end}</span>
                          </div>
                          <Progress value={efficiency} className="h-1.5 mt-2" />
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">مؤشرات الأداء</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { label: 'كفاءة الإنتاج', value: 94, color: 'text-green-600' },
                      { label: 'جودة المنتجات', value: 98, color: 'text-green-600' },
                      { label: 'توفر المواد الخام', value: 85, color: 'text-yellow-600' },
                      { label: 'معدل التسليم في الموعد', value: 96, color: 'text-green-600' },
                      { label: 'نسبة المرتجعات', value: 3, color: 'text-green-600' },
                    ].map((kpi, i) => (
                      <div key={i} className="flex justify-between items-center">
                        <span className="text-sm">{kpi.label}</span>
                        <span className={`text-lg font-bold ${kpi.color}`}>{kpi.value}%</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* حالة المخزون */}
          <TabsContent value="inventory" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-base">المخزون المنخفض والتنبيهات</CardTitle>
                  <Link to="/admin/factory-inventory">
                    <Button size="sm" variant="outline">إدارة المخزون</Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>المنتج</TableHead>
                      <TableHead>القسم</TableHead>
                      <TableHead>الكمية الحالية</TableHead>
                      <TableHead>الحد الأدنى</TableHead>
                      <TableHead>التوفر</TableHead>
                      <TableHead>الحالة</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {inventory.map(item => {
                      const dept = departments.find(d => d.id === item.departmentId);
                      return (
                        <TableRow key={item.id} className={item.status === 'out_of_stock' ? 'bg-red-50' : item.status === 'low_stock' ? 'bg-yellow-50' : ''}>
                          <TableCell className="font-medium">{item.productName}</TableCell>
                          <TableCell><Badge variant="outline">{dept?.name || '-'}</Badge></TableCell>
                          <TableCell>{item.currentQuantity} {item.unit}</TableCell>
                          <TableCell>{item.minStock}</TableCell>
                          <TableCell>
                            <Progress value={(item.currentQuantity / item.maxStock) * 100} className="w-20 h-2" />
                          </TableCell>
                          <TableCell>
                            <Badge className={
                              item.status === 'in_stock' ? 'bg-green-100 text-green-800' :
                              item.status === 'low_stock' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }>
                              {item.status === 'in_stock' ? 'متوفر' : item.status === 'low_stock' ? 'منخفض' : 'نفد'}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Dialog المراجعة */}
        <Dialog open={reviewDialogOpen} onOpenChange={setReviewDialogOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>مراجعة الطلب {selectedOrderForReview?.id}</DialogTitle>
            </DialogHeader>
            {selectedOrderForReview && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><span className="text-muted-foreground">الفرع:</span> <span className="font-medium">{selectedOrderForReview.branch}</span></div>
                  <div><span className="text-muted-foreground">القسم:</span> <span className="font-medium">{selectedOrderForReview.department}</span></div>
                  <div><span className="text-muted-foreground">المبلغ:</span> <span className="font-medium">{selectedOrderForReview.totalAmount} ر.س</span></div>
                  <div><span className="text-muted-foreground">الأولوية:</span> {getPriorityBadge(selectedOrderForReview.priority)}</div>
                </div>
                <div>
                  <p className="text-sm font-medium mb-2">المنتجات:</p>
                  {selectedOrderForReview.products.map((p: any, i: number) => (
                    <div key={i} className="flex justify-between p-2 bg-muted/50 rounded mb-1 text-sm">
                      <span>{p.name}</span>
                      <span>{p.quantity} {p.unit}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <label className="text-sm font-medium">ملاحظات المراجعة:</label>
                  <Textarea value={reviewNotes} onChange={e => setReviewNotes(e.target.value)} placeholder="أضف ملاحظاتك..." className="mt-1" />
                </div>
              </div>
            )}
            <DialogFooter className="gap-2">
              <Button className="bg-green-600 hover:bg-green-700" onClick={() => selectedOrderForReview && handleApprove(selectedOrderForReview)}>
                <CheckCircle className="w-4 h-4 ml-1" />اعتماد
              </Button>
              <Button variant="destructive" onClick={() => selectedOrderForReview && handleReject(selectedOrderForReview)}>
                <XCircle className="w-4 h-4 ml-1" />رفض
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default TechnicalDashboard;
