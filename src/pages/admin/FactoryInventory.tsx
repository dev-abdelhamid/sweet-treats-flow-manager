import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import {
  Package,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Plus,
  Search,
  RefreshCw,
  Factory,
  ChefHat,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  ArrowRight,
  Warehouse,
  BarChart3
} from 'lucide-react';

// بيانات تجريبية للمخزون
const mockInventory = [
  { id: '1', productId: 'P001', name: 'كيكة الشوكولاتة', department: 'الكيك', currentStock: 45, minStock: 20, maxStock: 100, unit: 'قطعة', status: 'in_stock', lastUpdated: '2024-01-15' },
  { id: '2', productId: 'P002', name: 'بسبوسة تقليدية', department: 'الشعبيات', currentStock: 8, minStock: 15, maxStock: 80, unit: 'صينية', status: 'low_stock', lastUpdated: '2024-01-15' },
  { id: '3', productId: 'P003', name: 'كنافة نابلسية', department: 'الشعبيات', currentStock: 0, minStock: 10, maxStock: 50, unit: 'صينية', status: 'out_of_stock', lastUpdated: '2024-01-14' },
  { id: '4', productId: 'P004', name: 'تشيز كيك', department: 'الكيك', currentStock: 30, minStock: 15, maxStock: 60, unit: 'قطعة', status: 'in_stock', lastUpdated: '2024-01-15' },
  { id: '5', productId: 'P005', name: 'معمول تمر', department: 'المعجنات', currentStock: 120, minStock: 50, maxStock: 200, unit: 'حبة', status: 'in_stock', lastUpdated: '2024-01-15' },
  { id: '6', productId: 'P006', name: 'شابورة حلوة', department: 'الشعبيات', currentStock: 6, minStock: 10, maxStock: 500, unit: 'قطعة', status: 'low_stock', lastUpdated: '2024-01-15' },
];

// بيانات طلبات الإنتاج
const mockProductionRequests = [
  { id: 'PR001', productId: 'P002', productName: 'بسبوسة تقليدية', quantity: 20, requestedBy: 'النظام', assignedTo: 'شيف أحمد', department: 'الشعبيات', status: 'pending', priority: 'high', createdAt: '2024-01-15 09:00', dueDate: '2024-01-16' },
  { id: 'PR002', productId: 'P003', productName: 'كنافة نابلسية', quantity: 15, requestedBy: 'مدير الإنتاج', assignedTo: null, department: 'الشعبيات', status: 'pending', priority: 'urgent', createdAt: '2024-01-15 10:00', dueDate: '2024-01-15' },
  { id: 'PR003', productId: 'P001', productName: 'كيكة الشوكولاتة', quantity: 30, requestedBy: 'طلب فرع', assignedTo: 'شيف محمد', department: 'الكيك', status: 'in_progress', priority: 'medium', createdAt: '2024-01-14 14:00', dueDate: '2024-01-16' },
  { id: 'PR004', productId: 'P006', productName: 'شابورة حلوة', quantity: 100, requestedBy: 'شيف سارة', assignedTo: 'شيف سارة', department: 'الشعبيات', status: 'approved', priority: 'medium', createdAt: '2024-01-15 08:00', dueDate: '2024-01-17' },
];

const departments = ['الكل', 'الكيك', 'الشعبيات', 'المعجنات', 'الحلويات الشرقية'];
const chefs = [
  { id: 'C001', name: 'شيف أحمد', department: 'الشعبيات' },
  { id: 'C002', name: 'شيف محمد', department: 'الكيك' },
  { id: 'C003', name: 'شيف سارة', department: 'الشعبيات' },
  { id: 'C004', name: 'شيف علي', department: 'المعجنات' },
];

const FactoryInventory = () => {
  const { toast } = useToast();
  const [inventory, setInventory] = useState(mockInventory);
  const [productionRequests, setProductionRequests] = useState(mockProductionRequests);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('الكل');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showAssignDialog, setShowAssignDialog] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const [newRequest, setNewRequest] = useState({
    productId: '',
    quantity: '',
    priority: 'medium',
    dueDate: '',
    notes: '',
    assignedTo: ''
  });

  // إحصائيات
  const stats = {
    totalProducts: inventory.length,
    inStock: inventory.filter(i => i.status === 'in_stock').length,
    lowStock: inventory.filter(i => i.status === 'low_stock').length,
    outOfStock: inventory.filter(i => i.status === 'out_of_stock').length,
    pendingRequests: productionRequests.filter(r => r.status === 'pending').length,
    inProgress: productionRequests.filter(r => r.status === 'in_progress').length,
  };

  // تصفية المخزون
  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.includes(searchTerm) || item.productId.includes(searchTerm);
    const matchesDept = selectedDepartment === 'الكل' || item.department === selectedDepartment;
    const matchesStatus = selectedStatus === 'all' || item.status === selectedStatus;
    return matchesSearch && matchesDept && matchesStatus;
  });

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
      case 'low':
        return <Badge className="bg-gray-500 text-white">منخفض</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  const getRequestStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">قيد الانتظار</Badge>;
      case 'approved':
        return <Badge className="bg-blue-100 text-blue-800">معتمد</Badge>;
      case 'in_progress':
        return <Badge className="bg-purple-100 text-purple-800">قيد التنفيذ</Badge>;
      case 'completed':
        return <Badge className="bg-green-100 text-green-800">مكتمل</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800">مرفوض</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const handleCreateRequest = () => {
    if (!newRequest.productId || !newRequest.quantity) {
      toast({ title: 'خطأ', description: 'يرجى ملء جميع الحقول المطلوبة', variant: 'destructive' });
      return;
    }

    const product = inventory.find(i => i.id === newRequest.productId);
    const newPR = {
      id: `PR${String(productionRequests.length + 1).padStart(3, '0')}`,
      productId: newRequest.productId,
      productName: product?.name || '',
      quantity: parseInt(newRequest.quantity),
      requestedBy: 'مدير الإنتاج',
      assignedTo: newRequest.assignedTo || null,
      department: product?.department || '',
      status: newRequest.assignedTo ? 'approved' : 'pending',
      priority: newRequest.priority,
      createdAt: new Date().toISOString(),
      dueDate: newRequest.dueDate,
    };

    setProductionRequests([newPR, ...productionRequests]);
    setShowCreateDialog(false);
    setNewRequest({ productId: '', quantity: '', priority: 'medium', dueDate: '', notes: '', assignedTo: '' });
    toast({ title: 'تم إنشاء طلب الإنتاج', description: `طلب إنتاج ${product?.name} بكمية ${newRequest.quantity}` });
  };

  const handleAssignChef = (requestId: string, chefName: string) => {
    setProductionRequests(prev => prev.map(r => 
      r.id === requestId ? { ...r, assignedTo: chefName, status: 'approved' } : r
    ));
    setShowAssignDialog(false);
    toast({ title: 'تم إسناد الطلب', description: `تم إسناد الطلب إلى ${chefName}` });
  };

  const handleApproveRequest = (requestId: string) => {
    setProductionRequests(prev => prev.map(r => 
      r.id === requestId ? { ...r, status: 'approved' } : r
    ));
    toast({ title: 'تم اعتماد الطلب' });
  };

  const handleRejectRequest = (requestId: string) => {
    setProductionRequests(prev => prev.map(r => 
      r.id === requestId ? { ...r, status: 'rejected' } : r
    ));
    toast({ title: 'تم رفض الطلب', variant: 'destructive' });
  };

  return (
    <DashboardLayout title="إدارة مخزون المصنع" subtitle="إدارة المخزون وطلبات الإنتاج والجدولة">
      {/* الإحصائيات */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        <Card>
          <CardContent className="p-4 text-center">
            <Warehouse className="w-8 h-8 mx-auto mb-2 text-blue-500" />
            <p className="text-2xl font-bold">{stats.totalProducts}</p>
            <p className="text-sm text-muted-foreground">إجمالي المنتجات</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-500" />
            <p className="text-2xl font-bold text-green-600">{stats.inStock}</p>
            <p className="text-sm text-muted-foreground">متوفر</p>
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
            <XCircle className="w-8 h-8 mx-auto mb-2 text-red-500" />
            <p className="text-2xl font-bold text-red-600">{stats.outOfStock}</p>
            <p className="text-sm text-muted-foreground">نفد المخزون</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Clock className="w-8 h-8 mx-auto mb-2 text-orange-500" />
            <p className="text-2xl font-bold text-orange-600">{stats.pendingRequests}</p>
            <p className="text-sm text-muted-foreground">طلبات قيد الانتظار</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Factory className="w-8 h-8 mx-auto mb-2 text-purple-500" />
            <p className="text-2xl font-bold text-purple-600">{stats.inProgress}</p>
            <p className="text-sm text-muted-foreground">قيد الإنتاج</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="inventory" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="inventory">المخزون</TabsTrigger>
          <TabsTrigger value="requests">طلبات الإنتاج</TabsTrigger>
          <TabsTrigger value="schedule">جدولة الإنتاج</TabsTrigger>
          <TabsTrigger value="movements">حركات المخزون</TabsTrigger>
        </TabsList>

        {/* تبويب المخزون */}
        <TabsContent value="inventory" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5" />
                  مخزون المصنع
                </CardTitle>
                <div className="flex flex-wrap gap-2">
                  <div className="relative">
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="بحث..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pr-9 w-48"
                    />
                  </div>
                  <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="القسم" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map(dept => (
                        <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="الحالة" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">جميع الحالات</SelectItem>
                      <SelectItem value="in_stock">متوفر</SelectItem>
                      <SelectItem value="low_stock">مخزون منخفض</SelectItem>
                      <SelectItem value="out_of_stock">نفد المخزون</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" size="icon">
                    <RefreshCw className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>رقم المنتج</TableHead>
                    <TableHead>اسم المنتج</TableHead>
                    <TableHead>القسم</TableHead>
                    <TableHead>المخزون الحالي</TableHead>
                    <TableHead>الحد الأدنى</TableHead>
                    <TableHead>الحد الأقصى</TableHead>
                    <TableHead>نسبة التوفر</TableHead>
                    <TableHead>الحالة</TableHead>
                    <TableHead>إجراءات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInventory.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-mono text-sm">{item.productId}</TableCell>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>{item.department}</TableCell>
                      <TableCell>
                        <span className="font-bold">{item.currentStock}</span>
                        <span className="text-muted-foreground text-sm mr-1">{item.unit}</span>
                      </TableCell>
                      <TableCell>{item.minStock}</TableCell>
                      <TableCell>{item.maxStock}</TableCell>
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
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              size="sm" 
                              variant={item.status !== 'in_stock' ? 'default' : 'outline'}
                              onClick={() => {
                                setNewRequest({ 
                                  ...newRequest, 
                                  productId: item.id,
                                  quantity: String(item.maxStock - item.currentStock)
                                });
                                setShowCreateDialog(true);
                              }}
                            >
                              <Plus className="w-4 h-4 ml-1" />
                              طلب إنتاج
                            </Button>
                          </DialogTrigger>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* تبويب طلبات الإنتاج */}
        <TabsContent value="requests" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="flex items-center gap-2">
                  <Factory className="w-5 h-5" />
                  طلبات الإنتاج
                </CardTitle>
                <Button onClick={() => setShowCreateDialog(true)}>
                  <Plus className="w-4 h-4 ml-2" />
                  إنشاء طلب إنتاج
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>رقم الطلب</TableHead>
                    <TableHead>المنتج</TableHead>
                    <TableHead>الكمية</TableHead>
                    <TableHead>القسم</TableHead>
                    <TableHead>الأولوية</TableHead>
                    <TableHead>مقدم الطلب</TableHead>
                    <TableHead>الشيف المسند</TableHead>
                    <TableHead>تاريخ التسليم</TableHead>
                    <TableHead>الحالة</TableHead>
                    <TableHead>إجراءات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {productionRequests.map((request) => (
                    <TableRow key={request.id}>
                      <TableCell className="font-mono">{request.id}</TableCell>
                      <TableCell className="font-medium">{request.productName}</TableCell>
                      <TableCell className="font-bold">{request.quantity}</TableCell>
                      <TableCell>{request.department}</TableCell>
                      <TableCell>{getPriorityBadge(request.priority)}</TableCell>
                      <TableCell>{request.requestedBy}</TableCell>
                      <TableCell>
                        {request.assignedTo ? (
                          <span className="flex items-center gap-1">
                            <ChefHat className="w-4 h-4" />
                            {request.assignedTo}
                          </span>
                        ) : (
                          <Badge variant="outline">غير مسند</Badge>
                        )}
                      </TableCell>
                      <TableCell>{request.dueDate}</TableCell>
                      <TableCell>{getRequestStatusBadge(request.status)}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          {request.status === 'pending' && !request.assignedTo && (
                            <>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => {
                                  setSelectedRequest(request);
                                  setShowAssignDialog(true);
                                }}
                              >
                                إسناد
                              </Button>
                              <Button 
                                size="sm" 
                                variant="ghost"
                                className="text-green-600"
                                onClick={() => handleApproveRequest(request.id)}
                              >
                                <CheckCircle className="w-4 h-4" />
                              </Button>
                              <Button 
                                size="sm" 
                                variant="ghost"
                                className="text-red-600"
                                onClick={() => handleRejectRequest(request.id)}
                              >
                                <XCircle className="w-4 h-4" />
                              </Button>
                            </>
                          )}
                          {request.status === 'approved' && (
                            <Badge className="bg-blue-100 text-blue-800">جاهز للتنفيذ</Badge>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* تبويب جدولة الإنتاج */}
        <TabsContent value="schedule" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                جدول الإنتاج الأسبوعي
              </CardTitle>
              <CardDescription>جدولة طلبات الإنتاج حسب تاريخ التسليم والأولوية</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
                {['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'].map((day, index) => (
                  <Card key={day} className={index === 0 ? 'ring-2 ring-primary' : ''}>
                    <CardHeader className="p-3">
                      <CardTitle className="text-sm text-center">{day}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-2 space-y-2">
                      {productionRequests
                        .filter(r => r.status !== 'completed' && r.status !== 'rejected')
                        .slice(0, 2)
                        .map(request => (
                          <div 
                            key={request.id} 
                            className={`p-2 rounded text-xs ${
                              request.priority === 'urgent' ? 'bg-red-100' :
                              request.priority === 'high' ? 'bg-orange-100' :
                              'bg-blue-100'
                            }`}
                          >
                            <p className="font-medium truncate">{request.productName}</p>
                            <p className="text-muted-foreground">{request.quantity} وحدة</p>
                          </div>
                        ))}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* تبويب حركات المخزون */}
        <TabsContent value="movements" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                حركات المخزون
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>التاريخ</TableHead>
                    <TableHead>المنتج</TableHead>
                    <TableHead>نوع الحركة</TableHead>
                    <TableHead>الكمية</TableHead>
                    <TableHead>المخزون السابق</TableHead>
                    <TableHead>المخزون الجديد</TableHead>
                    <TableHead>المصدر/الوجهة</TableHead>
                    <TableHead>بواسطة</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { date: '2024-01-15 14:30', product: 'كيكة الشوكولاتة', type: 'out', quantity: 10, prev: 55, new: 45, source: 'فرع الرياض', by: 'النظام' },
                    { date: '2024-01-15 10:00', product: 'بسبوسة تقليدية', type: 'in', quantity: 20, prev: 8, new: 28, source: 'الإنتاج', by: 'شيف أحمد' },
                    { date: '2024-01-15 09:00', product: 'تشيز كيك', type: 'out', quantity: 5, prev: 35, new: 30, source: 'فرع جدة', by: 'النظام' },
                    { date: '2024-01-14 16:00', product: 'معمول تمر', type: 'in', quantity: 50, prev: 70, new: 120, source: 'الإنتاج', by: 'شيف علي' },
                  ].map((movement, index) => (
                    <TableRow key={index}>
                      <TableCell className="text-sm">{movement.date}</TableCell>
                      <TableCell className="font-medium">{movement.product}</TableCell>
                      <TableCell>
                        <Badge className={movement.type === 'in' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}>
                          {movement.type === 'in' ? (
                            <span className="flex items-center gap-1">
                              <TrendingUp className="w-3 h-3" />
                              إدخال
                            </span>
                          ) : (
                            <span className="flex items-center gap-1">
                              <TrendingDown className="w-3 h-3" />
                              إخراج
                            </span>
                          )}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-bold">{movement.type === 'in' ? '+' : '-'}{movement.quantity}</TableCell>
                      <TableCell>{movement.prev}</TableCell>
                      <TableCell className="font-bold">{movement.new}</TableCell>
                      <TableCell>{movement.source}</TableCell>
                      <TableCell>{movement.by}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Dialog إنشاء طلب إنتاج */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>إنشاء طلب إنتاج جديد</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>المنتج</Label>
              <Select value={newRequest.productId} onValueChange={(v) => setNewRequest({ ...newRequest, productId: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="اختر المنتج" />
                </SelectTrigger>
                <SelectContent>
                  {inventory.map(item => (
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
              <Label>الأولوية</Label>
              <Select value={newRequest.priority} onValueChange={(v) => setNewRequest({ ...newRequest, priority: v })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="urgent">عاجل</SelectItem>
                  <SelectItem value="high">عالي</SelectItem>
                  <SelectItem value="medium">متوسط</SelectItem>
                  <SelectItem value="low">منخفض</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>تاريخ التسليم المطلوب</Label>
              <Input 
                type="date" 
                value={newRequest.dueDate}
                onChange={(e) => setNewRequest({ ...newRequest, dueDate: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>إسناد إلى شيف (اختياري)</Label>
              <Select value={newRequest.assignedTo} onValueChange={(v) => setNewRequest({ ...newRequest, assignedTo: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="اختر الشيف" />
                </SelectTrigger>
                <SelectContent>
                  {chefs.map(chef => (
                    <SelectItem key={chef.id} value={chef.name}>
                      {chef.name} - {chef.department}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>ملاحظات</Label>
              <Textarea 
                value={newRequest.notes}
                onChange={(e) => setNewRequest({ ...newRequest, notes: e.target.value })}
                placeholder="أي ملاحظات إضافية..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateDialog(false)}>إلغاء</Button>
            <Button onClick={handleCreateRequest}>إنشاء الطلب</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog إسناد الطلب */}
      <Dialog open={showAssignDialog} onOpenChange={setShowAssignDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>إسناد طلب الإنتاج</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p>إسناد طلب إنتاج <strong>{selectedRequest?.productName}</strong> ({selectedRequest?.quantity} وحدة)</p>
            <div className="space-y-2">
              {chefs.filter(c => c.department === selectedRequest?.department || selectedRequest?.department === 'الكل').map(chef => (
                <Button
                  key={chef.id}
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => handleAssignChef(selectedRequest?.id, chef.name)}
                >
                  <ChefHat className="w-4 h-4 ml-2" />
                  {chef.name}
                  <Badge variant="secondary" className="mr-auto">{chef.department}</Badge>
                </Button>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default FactoryInventory;
