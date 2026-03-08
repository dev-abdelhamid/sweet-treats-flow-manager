import React, { useState, useEffect, useCallback } from 'react';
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
  DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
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
  BarChart3,
  Zap,
  Bell,
  Settings,
  Play,
  ArrowUpDown,
  Eye
} from 'lucide-react';
import { initialFactoryInventory, initialProductionRequests, type FactoryInventoryItem, type ProductionRequest } from '@/data/inventory';
import { initialDepartments } from '@/data/departments';
import { initialChefs } from '@/data/chefs';
import { useLanguage } from '@/contexts/LanguageContext';

const FactoryInventory = () => {
  const { toast } = useToast();
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  
  const [inventory, setInventory] = useState<FactoryInventoryItem[]>(initialFactoryInventory);
  const [productionRequests, setProductionRequests] = useState<ProductionRequest[]>(initialProductionRequests);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showAssignDialog, setShowAssignDialog] = useState(false);
  const [showSettingsDialog, setShowSettingsDialog] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<ProductionRequest | null>(null);
  const [autoCreateEnabled, setAutoCreateEnabled] = useState(true);
  const [autoAssignEnabled, setAutoAssignEnabled] = useState(false);
  
  const [newRequest, setNewRequest] = useState({
    productId: '',
    quantity: '',
    priority: 'medium' as ProductionRequest['priority'],
    dueDate: '',
    notes: '',
    assignedChefId: ''
  });

  // فحص المخزون المنخفض وإنشاء طلبات إنتاج تلقائية
  const checkAndCreateAutoRequests = useCallback(() => {
    if (!autoCreateEnabled) return;

    const lowStockItems = inventory.filter(
      item => item.currentQuantity <= item.reorderPoint && item.status !== 'reserved'
    );

    lowStockItems.forEach(item => {
      // تحقق من عدم وجود طلب قائم لهذا المنتج
      const existingRequest = productionRequests.find(
        req => req.productId === item.productId && 
        ['pending', 'approved', 'in_progress'].includes(req.status)
      );

      if (!existingRequest) {
        const department = initialDepartments.find(d => d.id === item.departmentId);
        const quantityNeeded = item.maxStock - item.currentQuantity;
        
        const newReq: ProductionRequest = {
          id: `preq_auto_${Date.now()}_${item.productId}`,
          productId: item.productId,
          productCode: item.productCode,
          productName: item.productName,
          departmentId: item.departmentId,
          departmentName: department?.name || 'غير محدد',
          requestedQuantity: quantityNeeded,
          producedQuantity: 0,
          unit: item.unit,
          status: 'pending',
          priority: item.currentQuantity === 0 ? 'urgent' : 'high',
          requestedDate: new Date().toISOString(),
          dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
          reason: item.currentQuantity === 0 
            ? 'نفد المخزون - طلب تلقائي عاجل'
            : 'المخزون أقل من نقطة إعادة الطلب',
          requestedBy: 'system',
          requestedByName: 'النظام التلقائي',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        setProductionRequests(prev => [newReq, ...prev]);
        
        toast({
          title: 'طلب إنتاج تلقائي',
          description: `تم إنشاء طلب إنتاج ${item.productName} بكمية ${quantityNeeded} ${item.unit}`,
        });
      }
    });
  }, [autoCreateEnabled, inventory, productionRequests, toast]);

  // تشغيل الفحص التلقائي عند تحميل الصفحة
  useEffect(() => {
    checkAndCreateAutoRequests();
  }, []);

  // إحصائيات
  const stats = {
    totalProducts: inventory.length,
    inStock: inventory.filter(i => i.status === 'in_stock').length,
    lowStock: inventory.filter(i => i.status === 'low_stock').length,
    outOfStock: inventory.filter(i => i.status === 'out_of_stock').length,
    pendingRequests: productionRequests.filter(r => r.status === 'pending').length,
    inProgress: productionRequests.filter(r => r.status === 'in_progress').length,
    totalValue: inventory.reduce((sum, i) => sum + i.totalValue, 0),
  };

  // تصفية المخزون
  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.productName.includes(searchTerm) || item.productCode.includes(searchTerm);
    const matchesDept = selectedDepartment === 'all' || item.departmentId === selectedDepartment;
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
      case 'reserved':
        return <Badge className="bg-blue-100 text-blue-800">محجوز</Badge>;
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
    if (!product) return;

    const department = initialDepartments.find(d => d.id === product.departmentId);
    const chef = initialChefs.find(c => c.id === newRequest.assignedChefId);
    
    const newPR: ProductionRequest = {
      id: `preq_${Date.now()}`,
      productId: product.productId,
      productCode: product.productCode,
      productName: product.productName,
      departmentId: product.departmentId,
      departmentName: department?.name || '',
      requestedQuantity: parseInt(newRequest.quantity),
      producedQuantity: 0,
      unit: product.unit,
      status: newRequest.assignedChefId ? 'approved' : 'pending',
      priority: newRequest.priority,
      requestedDate: new Date().toISOString(),
      dueDate: newRequest.dueDate || new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      reason: 'طلب يدوي من مدير الإنتاج',
      notes: newRequest.notes,
      assignedChefId: newRequest.assignedChefId || undefined,
      assignedChefName: chef?.name,
      requestedBy: 'admin',
      requestedByName: 'مدير الإنتاج',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setProductionRequests([newPR, ...productionRequests]);
    setShowCreateDialog(false);
    setNewRequest({ productId: '', quantity: '', priority: 'medium', dueDate: '', notes: '', assignedChefId: '' });
    toast({ title: 'تم إنشاء طلب الإنتاج', description: `طلب إنتاج ${product.productName} بكمية ${newRequest.quantity}` });
  };

  const handleAssignChef = (chefId: string) => {
    if (!selectedRequest) return;
    
    const chef = initialChefs.find(c => c.id === chefId);
    setProductionRequests(prev => prev.map(r => 
      r.id === selectedRequest.id 
        ? { ...r, assignedChefId: chefId, assignedChefName: chef?.name, status: 'approved' as const, updatedAt: new Date().toISOString() } 
        : r
    ));
    setShowAssignDialog(false);
    toast({ title: 'تم إسناد الطلب', description: `تم إسناد الطلب إلى ${chef?.name}` });
  };

  const handleApproveRequest = (requestId: string) => {
    setProductionRequests(prev => prev.map(r => 
      r.id === requestId ? { ...r, status: 'approved' as const, updatedAt: new Date().toISOString() } : r
    ));
    toast({ title: 'تم اعتماد الطلب' });
  };

  const handleRejectRequest = (requestId: string) => {
    setProductionRequests(prev => prev.map(r => 
      r.id === requestId ? { ...r, status: 'rejected' as const, rejectionReason: 'مرفوض من الإدارة', updatedAt: new Date().toISOString() } : r
    ));
    toast({ title: 'تم رفض الطلب', variant: 'destructive' });
  };

  const handleCompleteProduction = (requestId: string) => {
    const request = productionRequests.find(r => r.id === requestId);
    if (!request) return;

    // تحديث المخزون
    setInventory(prev => prev.map(item => {
      if (item.productId === request.productId) {
        const newQuantity = item.currentQuantity + request.requestedQuantity;
        return {
          ...item,
          currentQuantity: newQuantity,
          availableQuantity: newQuantity - item.reservedQuantity,
          status: newQuantity > item.minStock ? 'in_stock' as const : 'low_stock' as const,
          totalValue: newQuantity * item.unitCost,
          lastProductionDate: new Date().toISOString(),
          lastMovementDate: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
      }
      return item;
    }));

    // تحديث حالة الطلب
    setProductionRequests(prev => prev.map(r => 
      r.id === requestId 
        ? { ...r, status: 'completed' as const, producedQuantity: r.requestedQuantity, completedAt: new Date().toISOString(), updatedAt: new Date().toISOString() } 
        : r
    ));

    toast({ 
      title: 'تم إكمال الإنتاج', 
      description: `تمت إضافة ${request.requestedQuantity} ${request.unit} من ${request.productName} إلى المخزون` 
    });
  };

  // الحصول على الشيفات المتاحين للقسم
  const getAvailableChefs = (departmentId: string) => {
    return initialChefs.filter(chef => chef.departmentIds.includes(departmentId) && chef.status === 'active');
  };

  return (
    <DashboardLayout title="إدارة مخزون المصنع" subtitle="إدارة المخزون وطلبات الإنتاج التلقائية والجدولة">
      {/* الإحصائيات */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-6">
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
        <Card>
          <CardContent className="p-4 text-center">
            <BarChart3 className="w-8 h-8 mx-auto mb-2 text-emerald-500" />
            <p className="text-2xl font-bold text-emerald-600">{stats.totalValue.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">قيمة المخزون (ر.س)</p>
          </CardContent>
        </Card>
      </div>

      {/* أدوات التحكم */}
      <div className="flex flex-wrap gap-2 mb-4">
        <Button onClick={() => setShowCreateDialog(true)}>
          <Plus className="w-4 h-4 ml-2" />
          طلب إنتاج جديد
        </Button>
        <Button variant="outline" onClick={checkAndCreateAutoRequests}>
          <Zap className="w-4 h-4 ml-2" />
          فحص المخزون المنخفض
        </Button>
        <Button variant="outline" onClick={() => setShowSettingsDialog(true)}>
          <Settings className="w-4 h-4 ml-2" />
          إعدادات التلقائية
        </Button>
      </div>

      <Tabs defaultValue="inventory" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="inventory">المخزون</TabsTrigger>
          <TabsTrigger value="requests">
            طلبات الإنتاج
            {stats.pendingRequests > 0 && (
              <Badge className="mr-2 bg-red-500 text-white">{stats.pendingRequests}</Badge>
            )}
          </TabsTrigger>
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
                      <SelectItem value="all">جميع الأقسام</SelectItem>
                      {initialDepartments.map(dept => (
                        <SelectItem key={dept.id} value={dept.id}>{dept.name}</SelectItem>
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
                  <Button variant="outline" size="icon" onClick={() => setInventory([...initialFactoryInventory])}>
                    <RefreshCw className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>الكود</TableHead>
                    <TableHead>اسم المنتج</TableHead>
                    <TableHead>القسم</TableHead>
                    <TableHead>المخزون الحالي</TableHead>
                    <TableHead>المحجوز</TableHead>
                    <TableHead>المتاح</TableHead>
                    <TableHead>نقطة إعادة الطلب</TableHead>
                    <TableHead>نسبة التوفر</TableHead>
                    <TableHead>الحالة</TableHead>
                    <TableHead>إجراءات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInventory.map((item) => {
                    const dept = initialDepartments.find(d => d.id === item.departmentId);
                    return (
                      <TableRow key={item.id} className={item.status === 'out_of_stock' ? 'bg-red-50' : item.status === 'low_stock' ? 'bg-yellow-50' : ''}>
                        <TableCell className="font-mono text-sm">{item.productCode}</TableCell>
                        <TableCell className="font-medium">{item.productName}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{dept?.name || 'غير محدد'}</Badge>
                        </TableCell>
                        <TableCell>
                          <span className="font-bold">{item.currentQuantity}</span>
                          <span className="text-muted-foreground text-sm mr-1">{item.unit}</span>
                        </TableCell>
                        <TableCell className="text-blue-600">{item.reservedQuantity}</TableCell>
                        <TableCell className="text-green-600 font-bold">{item.availableQuantity}</TableCell>
                        <TableCell>{item.reorderPoint}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress 
                              value={(item.currentQuantity / item.maxStock) * 100} 
                              className="w-20 h-2"
                            />
                            <span className="text-sm">{Math.round((item.currentQuantity / item.maxStock) * 100)}%</span>
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(item.status)}</TableCell>
                        <TableCell>
                          <Button 
                            size="sm" 
                            variant={item.status !== 'in_stock' ? 'default' : 'outline'}
                            onClick={() => {
                              setNewRequest({ 
                                productId: item.id,
                                quantity: String(item.maxStock - item.currentQuantity),
                                priority: item.status === 'out_of_stock' ? 'urgent' : 'high',
                                dueDate: '',
                                notes: '',
                                assignedChefId: ''
                              });
                              setShowCreateDialog(true);
                            }}
                          >
                            <Plus className="w-4 h-4 ml-1" />
                            طلب إنتاج
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* تبويب طلبات الإنتاج */}
        <TabsContent value="requests" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Factory className="w-5 h-5" />
                طلبات الإنتاج
              </CardTitle>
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
                    <TableHead>الشيف المعين</TableHead>
                    <TableHead>مقدم الطلب</TableHead>
                    <TableHead>الحالة</TableHead>
                    <TableHead>تاريخ التسليم</TableHead>
                    <TableHead>إجراءات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {productionRequests.map((request) => (
                    <TableRow key={request.id}>
                      <TableCell className="font-mono text-sm">{request.id.slice(0, 12)}</TableCell>
                      <TableCell className="font-medium">{request.productName}</TableCell>
                      <TableCell>{request.requestedQuantity} {request.unit}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{request.departmentName}</Badge>
                      </TableCell>
                      <TableCell>{getPriorityBadge(request.priority)}</TableCell>
                      <TableCell>
                        {request.assignedChefName ? (
                          <Badge className="bg-green-100 text-green-800">
                            <ChefHat className="w-3 h-3 ml-1" />
                            {request.assignedChefName}
                          </Badge>
                        ) : (
                          <Badge variant="outline">غير معين</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <span className="text-sm text-muted-foreground">
                          {request.requestedByName}
                        </span>
                      </TableCell>
                      <TableCell>{getRequestStatusBadge(request.status)}</TableCell>
                      <TableCell className="text-sm">
                        {new Date(request.dueDate).toLocaleDateString('ar-SA')}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          {request.status === 'pending' && (
                            <>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => {
                                  setSelectedRequest(request);
                                  setShowAssignDialog(true);
                                }}
                              >
                                <ChefHat className="w-4 h-4" />
                              </Button>
                              <Button 
                                size="sm" 
                                className="bg-green-600 hover:bg-green-700"
                                onClick={() => handleApproveRequest(request.id)}
                              >
                                <CheckCircle className="w-4 h-4" />
                              </Button>
                              <Button 
                                size="sm" 
                                variant="destructive"
                                onClick={() => handleRejectRequest(request.id)}
                              >
                                <XCircle className="w-4 h-4" />
                              </Button>
                            </>
                          )}
                          {request.status === 'approved' && (
                            <Button 
                              size="sm"
                              onClick={() => {
                                setSelectedRequest(request);
                                setShowAssignDialog(true);
                              }}
                            >
                              <ChefHat className="w-4 h-4 ml-1" />
                              إسناد
                            </Button>
                          )}
                          {request.status === 'in_progress' && (
                            <Button 
                              size="sm"
                              className="bg-green-600 hover:bg-green-700"
                              onClick={() => handleCompleteProduction(request.id)}
                            >
                              <CheckCircle className="w-4 h-4 ml-1" />
                              إكمال
                            </Button>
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

        {/* تبويب الجدولة */}
        <TabsContent value="schedule" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                جدولة الإنتاج
              </CardTitle>
              <CardDescription>
                عرض الطلبات المجدولة حسب تاريخ التسليم
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {['today', 'tomorrow', 'week'].map((period) => {
                  const now = new Date();
                  const periodRequests = productionRequests.filter(r => {
                    const dueDate = new Date(r.dueDate);
                    if (period === 'today') {
                      return dueDate.toDateString() === now.toDateString() && r.status !== 'completed' && r.status !== 'rejected';
                    } else if (period === 'tomorrow') {
                      const tomorrow = new Date(now);
                      tomorrow.setDate(tomorrow.getDate() + 1);
                      return dueDate.toDateString() === tomorrow.toDateString() && r.status !== 'completed' && r.status !== 'rejected';
                    } else {
                      const weekLater = new Date(now);
                      weekLater.setDate(weekLater.getDate() + 7);
                      return dueDate > now && dueDate <= weekLater && r.status !== 'completed' && r.status !== 'rejected';
                    }
                  });

                  return (
                    <Card key={period}>
                      <CardHeader className="py-3">
                        <CardTitle className="text-lg">
                          {period === 'today' ? 'اليوم' : period === 'tomorrow' ? 'غداً' : 'هذا الأسبوع'}
                          <Badge className="mr-2" variant="secondary">{periodRequests.length}</Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        {periodRequests.length === 0 ? (
                          <p className="text-muted-foreground text-center py-4">لا توجد طلبات</p>
                        ) : (
                          <div className="space-y-2">
                            {periodRequests.map(req => (
                              <div key={req.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                                <div className="flex items-center gap-3">
                                  {getPriorityBadge(req.priority)}
                                  <span className="font-medium">{req.productName}</span>
                                  <span className="text-muted-foreground">{req.requestedQuantity} {req.unit}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  {getRequestStatusBadge(req.status)}
                                  {req.assignedChefName && (
                                    <Badge variant="outline">
                                      <ChefHat className="w-3 h-3 ml-1" />
                                      {req.assignedChefName}
                                    </Badge>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* تبويب حركات المخزون */}
        <TabsContent value="movements" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ArrowUpDown className="w-5 h-5" />
                حركات المخزون الأخيرة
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
                    <TableHead>من</TableHead>
                    <TableHead>إلى</TableHead>
                    <TableHead>المرجع</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>{new Date().toLocaleDateString('ar-SA')}</TableCell>
                    <TableCell>شابورة حلوه</TableCell>
                    <TableCell><Badge className="bg-green-100 text-green-800">إنتاج</Badge></TableCell>
                    <TableCell className="text-green-600">+50</TableCell>
                    <TableCell>الإنتاج</TableCell>
                    <TableCell>المخزون</TableCell>
                    <TableCell className="font-mono text-sm">PR-001</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>{new Date().toLocaleDateString('ar-SA')}</TableCell>
                    <TableCell>كيكة الشوكولاتة</TableCell>
                    <TableCell><Badge className="bg-blue-100 text-blue-800">تحويل</Badge></TableCell>
                    <TableCell className="text-red-600">-10</TableCell>
                    <TableCell>المخزون</TableCell>
                    <TableCell>فرع الرياض</TableCell>
                    <TableCell className="font-mono text-sm">ORD-123</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Dialog: إنشاء طلب إنتاج */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>إنشاء طلب إنتاج جديد</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>المنتج *</Label>
              <Select value={newRequest.productId} onValueChange={(v) => setNewRequest({...newRequest, productId: v})}>
                <SelectTrigger>
                  <SelectValue placeholder="اختر المنتج" />
                </SelectTrigger>
                <SelectContent>
                  {inventory.map(item => (
                    <SelectItem key={item.id} value={item.id}>
                      {item.productName} ({item.currentQuantity} {item.unit})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>الكمية *</Label>
              <Input
                type="number"
                value={newRequest.quantity}
                onChange={(e) => setNewRequest({...newRequest, quantity: e.target.value})}
                placeholder="أدخل الكمية"
              />
            </div>
            <div>
              <Label>الأولوية</Label>
              <Select value={newRequest.priority} onValueChange={(v: ProductionRequest['priority']) => setNewRequest({...newRequest, priority: v})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">منخفض</SelectItem>
                  <SelectItem value="medium">متوسط</SelectItem>
                  <SelectItem value="high">عالي</SelectItem>
                  <SelectItem value="urgent">عاجل</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>تاريخ التسليم</Label>
              <Input
                type="date"
                value={newRequest.dueDate}
                onChange={(e) => setNewRequest({...newRequest, dueDate: e.target.value})}
              />
            </div>
            <div>
              <Label>الشيف المعين (اختياري)</Label>
              <Select value={newRequest.assignedChefId} onValueChange={(v) => setNewRequest({...newRequest, assignedChefId: v})}>
                <SelectTrigger>
                  <SelectValue placeholder="اختر الشيف" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">بدون تعيين</SelectItem>
                  {initialChefs.filter(c => c.status === 'active').map(chef => (
                    <SelectItem key={chef.id} value={chef.id}>
                      {chef.name} - {initialDepartments.find(d => chef.departmentIds.includes(d.id))?.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>ملاحظات</Label>
              <Textarea
                value={newRequest.notes}
                onChange={(e) => setNewRequest({...newRequest, notes: e.target.value})}
                placeholder="ملاحظات إضافية"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateDialog(false)}>إلغاء</Button>
            <Button onClick={handleCreateRequest}>إنشاء الطلب</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog: إسناد الشيف */}
      <Dialog open={showAssignDialog} onOpenChange={setShowAssignDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>إسناد طلب الإنتاج لشيف</DialogTitle>
          </DialogHeader>
          {selectedRequest && (
            <div className="space-y-4">
              <div className="p-4 bg-muted rounded-lg">
                <p className="font-medium">{selectedRequest.productName}</p>
                <p className="text-sm text-muted-foreground">
                  الكمية: {selectedRequest.requestedQuantity} {selectedRequest.unit}
                </p>
                <p className="text-sm text-muted-foreground">
                  القسم: {selectedRequest.departmentName}
                </p>
              </div>
              
              <div>
                <Label>اختر الشيف</Label>
                <div className="space-y-2 mt-2">
                  {getAvailableChefs(selectedRequest.departmentId).map(chef => (
                    <Button
                      key={chef.id}
                      variant="outline"
                      className="w-full justify-start"
                      onClick={() => handleAssignChef(chef.id)}
                    >
                      <ChefHat className="w-4 h-4 ml-2" />
                      {chef.name}
                      <Badge className="mr-auto" variant="secondary">{chef.specialty}</Badge>
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Dialog: إعدادات التلقائية */}
      <Dialog open={showSettingsDialog} onOpenChange={setShowSettingsDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>إعدادات الإنتاج التلقائي</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div>
                <p className="font-medium">إنشاء طلبات تلقائية</p>
                <p className="text-sm text-muted-foreground">
                  إنشاء طلب إنتاج تلقائياً عند انخفاض المخزون
                </p>
              </div>
              <Switch
                checked={autoCreateEnabled}
                onCheckedChange={setAutoCreateEnabled}
              />
            </div>
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div>
                <p className="font-medium">إسناد تلقائي للشيفات</p>
                <p className="text-sm text-muted-foreground">
                  إسناد الطلبات تلقائياً لشيف القسم المختص
                </p>
              </div>
              <Switch
                checked={autoAssignEnabled}
                onCheckedChange={setAutoAssignEnabled}
              />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={() => setShowSettingsDialog(false)}>حفظ</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default FactoryInventory;
