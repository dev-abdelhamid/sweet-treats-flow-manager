import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import {
  Package,
  AlertTriangle,
  Plus,
  Clock,
  CheckCircle,
  PlayCircle,
  TrendingUp,
  Factory,
  ChefHat,
  Calendar,
  Loader2
} from 'lucide-react';

// بيانات تجريبية لمخزون قسم الشيف
const mockDepartmentInventory = [
  { id: '1', productId: 'P001', name: 'كيكة الشوكولاتة', currentStock: 45, minStock: 20, maxStock: 100, unit: 'قطعة', status: 'in_stock' },
  { id: '2', productId: 'P004', name: 'تشيز كيك', currentStock: 30, minStock: 15, maxStock: 60, unit: 'قطعة', status: 'in_stock' },
  { id: '3', productId: 'P007', name: 'كيكة الفراولة', currentStock: 5, minStock: 10, maxStock: 40, unit: 'قطعة', status: 'low_stock' },
  { id: '4', productId: 'P008', name: 'كيكة الليمون', currentStock: 0, minStock: 8, maxStock: 30, unit: 'قطعة', status: 'out_of_stock' },
];

// طلبات الإنتاج المسندة للشيف
const mockMyProductionRequests = [
  { id: 'PR003', productName: 'كيكة الشوكولاتة', quantity: 30, priority: 'medium', status: 'in_progress', dueDate: '2024-01-16', progress: 60, startedAt: '2024-01-15 10:00' },
  { id: 'PR005', productName: 'تشيز كيك', quantity: 20, priority: 'high', status: 'approved', dueDate: '2024-01-16', progress: 0, startedAt: null },
];

// طلبات إنتاج مقدمة من الشيف
const mockMyRequests = [
  { id: 'REQ001', productName: 'كيكة الفراولة', quantity: 15, reason: 'مخزون منخفض', status: 'pending', createdAt: '2024-01-15 08:00' },
  { id: 'REQ002', productName: 'كيكة الليمون', quantity: 10, reason: 'نفد المخزون', status: 'approved', createdAt: '2024-01-14 16:00' },
];

const ChefInventory = () => {
  const { toast } = useToast();
  const [departmentInventory] = useState(mockDepartmentInventory);
  const [productionRequests, setProductionRequests] = useState(mockMyProductionRequests);
  const [myRequests, setMyRequests] = useState(mockMyRequests);
  const [showRequestDialog, setShowRequestDialog] = useState(false);
  const [showProgressDialog, setShowProgressDialog] = useState(false);
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [newRequest, setNewRequest] = useState({
    productId: '',
    quantity: '',
    reason: '',
    notes: ''
  });
  const [progressUpdate, setProgressUpdate] = useState('');

  const stats = {
    totalProducts: departmentInventory.length,
    lowStock: departmentInventory.filter(i => i.status === 'low_stock').length,
    outOfStock: departmentInventory.filter(i => i.status === 'out_of_stock').length,
    inProgress: productionRequests.filter(r => r.status === 'in_progress').length,
    pending: productionRequests.filter(r => r.status === 'approved').length,
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'in_stock':
        return <Badge className="bg-green-100 text-green-800">متوفر</Badge>;
      case 'low_stock':
        return <Badge className="bg-yellow-100 text-yellow-800">مخزون منخفض</Badge>;
      case 'out_of_stock':
        return <Badge className="bg-red-100 text-red-800">نفد المخزون</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return <Badge className="bg-red-500 text-white">عاجل</Badge>;
      case 'high':
        return <Badge className="bg-orange-500 text-white">عالي</Badge>;
      case 'medium':
        return <Badge className="bg-blue-500 text-white">متوسط</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  const getRequestStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">قيد الانتظار</Badge>;
      case 'approved':
        return <Badge className="bg-green-100 text-green-800">معتمد</Badge>;
      case 'in_progress':
        return <Badge className="bg-purple-100 text-purple-800">قيد التنفيذ</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800">مرفوض</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const handleSubmitRequest = () => {
    if (!newRequest.productId || !newRequest.quantity) {
      toast({ title: 'خطأ', description: 'يرجى ملء جميع الحقول المطلوبة', variant: 'destructive' });
      return;
    }

    const product = departmentInventory.find(i => i.id === newRequest.productId);
    const request = {
      id: `REQ${String(myRequests.length + 1).padStart(3, '0')}`,
      productName: product?.name || '',
      quantity: parseInt(newRequest.quantity),
      reason: newRequest.reason,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    setMyRequests([request, ...myRequests]);
    setShowRequestDialog(false);
    setNewRequest({ productId: '', quantity: '', reason: '', notes: '' });
    toast({ title: 'تم إرسال طلب الإنتاج', description: 'سيتم مراجعته من الإدارة' });
  };

  const handleStartProduction = (requestId: string) => {
    setProductionRequests(prev => prev.map(r => 
      r.id === requestId ? { ...r, status: 'in_progress', progress: 10, startedAt: new Date().toISOString() } : r
    ));
    toast({ title: 'تم بدء الإنتاج' });
  };

  const handleUpdateProgress = () => {
    if (!selectedTask || !progressUpdate) return;

    const newProgress = parseInt(progressUpdate);
    setProductionRequests(prev => prev.map(r => 
      r.id === selectedTask.id ? { ...r, progress: newProgress, status: newProgress >= 100 ? 'completed' : 'in_progress' } : r
    ));
    
    setShowProgressDialog(false);
    setProgressUpdate('');
    
    if (newProgress >= 100) {
      toast({ title: 'تم إكمال الإنتاج', description: 'سيتم تحديث المخزون تلقائياً' });
    } else {
      toast({ title: 'تم تحديث التقدم' });
    }
  };

  const handleCompleteProduction = (requestId: string, quantity: number) => {
    setProductionRequests(prev => prev.map(r => 
      r.id === requestId ? { ...r, status: 'completed', progress: 100 } : r
    ));
    toast({ 
      title: 'تم إكمال الإنتاج', 
      description: `تمت إضافة ${quantity} وحدة إلى المخزون`
    });
  };

  return (
    <DashboardLayout title="مخزون القسم" subtitle="متابعة مخزون منتجات قسمك وطلبات الإنتاج">
      {/* الإحصائيات */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <Card>
          <CardContent className="p-4 text-center">
            <Package className="w-8 h-8 mx-auto mb-2 text-blue-500" />
            <p className="text-2xl font-bold">{stats.totalProducts}</p>
            <p className="text-sm text-muted-foreground">منتجات القسم</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-yellow-500" />
            <p className="text-2xl font-bold text-yellow-600">{stats.lowStock}</p>
            <p className="text-sm text-muted-foreground">مخزون منخفض</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-red-500" />
            <p className="text-2xl font-bold text-red-600">{stats.outOfStock}</p>
            <p className="text-sm text-muted-foreground">نفد المخزون</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Loader2 className="w-8 h-8 mx-auto mb-2 text-purple-500" />
            <p className="text-2xl font-bold text-purple-600">{stats.inProgress}</p>
            <p className="text-sm text-muted-foreground">قيد الإنتاج</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Clock className="w-8 h-8 mx-auto mb-2 text-orange-500" />
            <p className="text-2xl font-bold text-orange-600">{stats.pending}</p>
            <p className="text-sm text-muted-foreground">بانتظار البدء</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="inventory" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="inventory">مخزون القسم</TabsTrigger>
          <TabsTrigger value="tasks">مهام الإنتاج</TabsTrigger>
          <TabsTrigger value="requests">طلباتي</TabsTrigger>
        </TabsList>

        {/* تبويب المخزون */}
        <TabsContent value="inventory" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5" />
                  مخزون منتجات قسمك
                </CardTitle>
                <Button onClick={() => setShowRequestDialog(true)}>
                  <Plus className="w-4 h-4 ml-2" />
                  طلب إنتاج جديد
                </Button>
              </div>
              <CardDescription>المنتجات المرتبطة بقسم الكيك</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>رقم المنتج</TableHead>
                    <TableHead>اسم المنتج</TableHead>
                    <TableHead>المخزون الحالي</TableHead>
                    <TableHead>الحد الأدنى</TableHead>
                    <TableHead>نسبة التوفر</TableHead>
                    <TableHead>الحالة</TableHead>
                    <TableHead>إجراء</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {departmentInventory.map((item) => (
                    <TableRow key={item.id} className={item.status === 'out_of_stock' ? 'bg-red-50' : item.status === 'low_stock' ? 'bg-yellow-50' : ''}>
                      <TableCell className="font-mono">{item.productId}</TableCell>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>
                        <span className="font-bold">{item.currentStock}</span>
                        <span className="text-muted-foreground text-sm mr-1">{item.unit}</span>
                      </TableCell>
                      <TableCell>{item.minStock}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress 
                            value={(item.currentStock / item.maxStock) * 100} 
                            className="w-20 h-2"
                          />
                          <span className="text-sm">{Math.round((item.currentStock / item.maxStock) * 100)}%</span>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(item.status)}</TableCell>
                      <TableCell>
                        {item.status !== 'in_stock' && (
                          <Button 
                            size="sm"
                            onClick={() => {
                              setNewRequest({
                                productId: item.id,
                                quantity: String(item.maxStock - item.currentStock),
                                reason: item.status === 'out_of_stock' ? 'نفد المخزون' : 'مخزون منخفض',
                                notes: ''
                              });
                              setShowRequestDialog(true);
                            }}
                          >
                            <Plus className="w-4 h-4 ml-1" />
                            طلب إنتاج
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* تبويب مهام الإنتاج */}
        <TabsContent value="tasks" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Factory className="w-5 h-5" />
                مهام الإنتاج المسندة إليك
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {productionRequests.map((task) => (
                  <Card key={task.id} className={task.status === 'in_progress' ? 'ring-2 ring-purple-500' : ''}>
                    <CardContent className="p-4">
                      <div className="flex flex-col md:flex-row justify-between gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-sm text-muted-foreground">{task.id}</span>
                            {getPriorityBadge(task.priority)}
                            {getRequestStatusBadge(task.status)}
                          </div>
                          <h3 className="text-lg font-bold">{task.productName}</h3>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Package className="w-4 h-4" />
                              الكمية: {task.quantity} وحدة
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              التسليم: {task.dueDate}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex flex-col gap-2 min-w-[200px]">
                          {task.status === 'in_progress' && (
                            <>
                              <div className="space-y-1">
                                <div className="flex justify-between text-sm">
                                  <span>التقدم</span>
                                  <span>{task.progress}%</span>
                                </div>
                                <Progress value={task.progress} className="h-3" />
                              </div>
                              <div className="flex gap-2">
                                <Button 
                                  size="sm" 
                                  variant="outline" 
                                  className="flex-1"
                                  onClick={() => {
                                    setSelectedTask(task);
                                    setProgressUpdate(String(task.progress));
                                    setShowProgressDialog(true);
                                  }}
                                >
                                  <TrendingUp className="w-4 h-4 ml-1" />
                                  تحديث التقدم
                                </Button>
                                <Button 
                                  size="sm" 
                                  className="flex-1 bg-green-600 hover:bg-green-700"
                                  onClick={() => handleCompleteProduction(task.id, task.quantity)}
                                >
                                  <CheckCircle className="w-4 h-4 ml-1" />
                                  إكمال
                                </Button>
                              </div>
                            </>
                          )}
                          
                          {task.status === 'approved' && (
                            <Button 
                              className="w-full"
                              onClick={() => handleStartProduction(task.id)}
                            >
                              <PlayCircle className="w-4 h-4 ml-2" />
                              بدء الإنتاج
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {productionRequests.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <ChefHat className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>لا توجد مهام إنتاج مسندة إليك حالياً</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* تبويب طلباتي */}
        <TabsContent value="requests" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  طلبات الإنتاج المقدمة
                </CardTitle>
                <Button onClick={() => setShowRequestDialog(true)}>
                  <Plus className="w-4 h-4 ml-2" />
                  طلب جديد
                </Button>
              </div>
              <CardDescription>طلبات الإنتاج التي قدمتها للإدارة</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>رقم الطلب</TableHead>
                    <TableHead>المنتج</TableHead>
                    <TableHead>الكمية</TableHead>
                    <TableHead>السبب</TableHead>
                    <TableHead>تاريخ الطلب</TableHead>
                    <TableHead>الحالة</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {myRequests.map((request) => (
                    <TableRow key={request.id}>
                      <TableCell className="font-mono">{request.id}</TableCell>
                      <TableCell className="font-medium">{request.productName}</TableCell>
                      <TableCell>{request.quantity}</TableCell>
                      <TableCell>{request.reason}</TableCell>
                      <TableCell>{request.createdAt}</TableCell>
                      <TableCell>{getRequestStatusBadge(request.status)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Dialog طلب إنتاج جديد */}
      <Dialog open={showRequestDialog} onOpenChange={setShowRequestDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>طلب إنتاج جديد</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>المنتج</Label>
              <Select value={newRequest.productId} onValueChange={(v) => setNewRequest({ ...newRequest, productId: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="اختر المنتج" />
                </SelectTrigger>
                <SelectContent>
                  {departmentInventory.map(item => (
                    <SelectItem key={item.id} value={item.id}>
                      {item.name} - المخزون: {item.currentStock}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>الكمية المطلوبة</Label>
              <Input 
                type="number" 
                value={newRequest.quantity}
                onChange={(e) => setNewRequest({ ...newRequest, quantity: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>سبب الطلب</Label>
              <Select value={newRequest.reason} onValueChange={(v) => setNewRequest({ ...newRequest, reason: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="اختر السبب" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="مخزون منخفض">مخزون منخفض</SelectItem>
                  <SelectItem value="نفد المخزون">نفد المخزون</SelectItem>
                  <SelectItem value="طلب خاص">طلب خاص</SelectItem>
                  <SelectItem value="توقع زيادة الطلب">توقع زيادة الطلب</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>ملاحظات إضافية</Label>
              <Textarea 
                value={newRequest.notes}
                onChange={(e) => setNewRequest({ ...newRequest, notes: e.target.value })}
                placeholder="أي تفاصيل إضافية..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRequestDialog(false)}>إلغاء</Button>
            <Button onClick={handleSubmitRequest}>إرسال الطلب</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog تحديث التقدم */}
      <Dialog open={showProgressDialog} onOpenChange={setShowProgressDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>تحديث تقدم الإنتاج</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p>تحديث تقدم إنتاج: <strong>{selectedTask?.productName}</strong></p>
            <div className="space-y-2">
              <Label>نسبة الإنجاز (%)</Label>
              <Input 
                type="number" 
                min="0"
                max="100"
                value={progressUpdate}
                onChange={(e) => setProgressUpdate(e.target.value)}
              />
              <Progress value={parseInt(progressUpdate) || 0} className="h-3" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowProgressDialog(false)}>إلغاء</Button>
            <Button onClick={handleUpdateProgress}>تحديث</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default ChefInventory;
