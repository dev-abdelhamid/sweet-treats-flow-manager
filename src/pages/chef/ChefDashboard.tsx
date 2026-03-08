
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import {
  ChefHat, Clock, CheckCircle, Package, TrendingUp, AlertCircle,
  Play, Timer, Factory, Plus, Warehouse, Eye
} from 'lucide-react';
import { useAljoudiaStore } from '@/store/aljoudiaStore';
import { initialChefs } from '@/data/chefs';
import { initialDepartments } from '@/data/departments';
import { initialFactoryInventory } from '@/data/inventory';

const ChefDashboard = () => {
  const { toast } = useToast();
  const {
    currentUser,
    productionTasks,
    factoryInventory,
    startProductionTask,
    acceptProductionTask,
    completeProductionTask,
  } = useAljoudiaStore();

  const [showRequestDialog, setShowRequestDialog] = useState(false);
  const [newRequest, setNewRequest] = useState({
    productName: '', quantity: '', unit: 'قطعة', priority: 'medium', notes: ''
  });

  // Find chef data
  const chefData = initialChefs.find(c =>
    c.email === currentUser?.email || c.departmentIds?.some(did => did === currentUser?.departmentId)
  ) || initialChefs[0];

  const dept = initialDepartments.find(d => chefData.departmentIds?.includes(d.id));

  // Get chef's tasks from store
  const myTasks = productionTasks.filter(t => t.chefId === chefData.id || chefData.departmentIds?.includes(t.departmentId || ''));
  const pendingTasks = myTasks.filter(t => ['pending', 'assigned', 'accepted'].includes(t.status));
  const inProgressTasks = myTasks.filter(t => t.status === 'in_progress');
  const completedTasks = myTasks.filter(t => t.status === 'completed');

  // Department inventory
  const deptInventory = initialFactoryInventory.filter(i => chefData.departmentIds?.includes(i.departmentId));
  const lowStockItems = deptInventory.filter(i => i.currentQuantity <= i.reorderPoint);

  // Working hours calculation
  const workStart = parseInt(chefData.workingHours.start.split(':')[0]);
  const workEnd = parseInt(chefData.workingHours.end.split(':')[0]);
  const totalMinutes = (workEnd - workStart) * 60;
  const usedMinutes = (inProgressTasks.length + completedTasks.length) * chefData.stats.avgTaskDuration;
  const utilization = Math.min((usedMinutes / totalMinutes) * 100, 100);

  const handleAcceptTask = (taskId: string) => {
    acceptProductionTask(taskId);
    toast({ title: 'تم قبول المهمة' });
  };

  const handleStartTask = (taskId: string) => {
    startProductionTask(taskId);
    toast({ title: 'تم بدء التنفيذ' });
  };

  const handleCompleteTask = (taskId: string) => {
    completeProductionTask(taskId);
    toast({ title: '✅ تم إكمال المهمة وتحديث المخزون' });
  };

  const handleRequestProduction = () => {
    if (!newRequest.productName || !newRequest.quantity) {
      toast({ title: 'خطأ', description: 'يرجى ملء جميع الحقول', variant: 'destructive' });
      return;
    }
    // In a real system this would go to the store
    toast({
      title: 'تم إرسال طلب الإنتاج',
      description: `طلب إنتاج ${newRequest.quantity} ${newRequest.unit} من ${newRequest.productName} - ينتظر موافقة الإدارة`,
    });
    setShowRequestDialog(false);
    setNewRequest({ productName: '', quantity: '', unit: 'قطعة', priority: 'medium', notes: '' });
  };

  return (
    <DashboardLayout title={`مرحباً ${chefData.name}`} subtitle={`${dept?.name} • ${chefData.specialty}`}>
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <Card className="border-orange-200 bg-orange-50">
            <CardContent className="p-4 text-center">
              <Package className="w-7 h-7 mx-auto mb-1 text-orange-600" />
              <p className="text-2xl font-bold text-orange-800">{pendingTasks.length}</p>
              <p className="text-xs text-orange-600">مهام معلقة</p>
            </CardContent>
          </Card>
          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="p-4 text-center">
              <Timer className="w-7 h-7 mx-auto mb-1 text-blue-600" />
              <p className="text-2xl font-bold text-blue-800">{inProgressTasks.length}</p>
              <p className="text-xs text-blue-600">قيد التنفيذ</p>
            </CardContent>
          </Card>
          <Card className="border-green-200 bg-green-50">
            <CardContent className="p-4 text-center">
              <CheckCircle className="w-7 h-7 mx-auto mb-1 text-green-600" />
              <p className="text-2xl font-bold text-green-800">{completedTasks.length}</p>
              <p className="text-xs text-green-600">مكتملة اليوم</p>
            </CardContent>
          </Card>
          <Card className="border-purple-200 bg-purple-50">
            <CardContent className="p-4 text-center">
              <TrendingUp className="w-7 h-7 mx-auto mb-1 text-purple-600" />
              <p className="text-2xl font-bold text-purple-800">{Math.round(utilization)}%</p>
              <p className="text-xs text-purple-600">استغلال القدرة</p>
            </CardContent>
          </Card>
          <Card className={lowStockItems.length > 0 ? 'border-red-200 bg-red-50' : ''}>
            <CardContent className="p-4 text-center">
              <AlertCircle className={`w-7 h-7 mx-auto mb-1 ${lowStockItems.length > 0 ? 'text-red-600' : 'text-gray-400'}`} />
              <p className="text-2xl font-bold text-red-800">{lowStockItems.length}</p>
              <p className="text-xs text-red-600">مخزون منخفض</p>
            </CardContent>
          </Card>
        </div>

        {/* Capacity Bar */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">القدرة الإنتاجية لليوم</span>
              <span className="text-sm text-muted-foreground">{chefData.workingHours.start} - {chefData.workingHours.end}</span>
            </div>
            <Progress value={utilization} className="h-3" />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>مستخدم: {usedMinutes} دقيقة</span>
              <span>متاح: {Math.max(totalMinutes - usedMinutes, 0)} دقيقة</span>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => setShowRequestDialog(true)}>
            <Plus className="w-4 h-4 ml-2" />طلب إنتاج لقسمي
          </Button>
          <Button variant="outline">
            <Warehouse className="w-4 h-4 ml-2" />مخزون القسم
          </Button>
        </div>

        {/* Low stock alert for department */}
        {lowStockItems.length > 0 && (
          <Card className="border-orange-300 bg-orange-50">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5" />
                <div className="flex-1">
                  <p className="font-semibold text-orange-800 mb-1">منتجات قسمك تحتاج إنتاج</p>
                  <div className="flex flex-wrap gap-2">
                    {lowStockItems.map(item => (
                      <Badge key={item.id} variant="outline" className="border-orange-300 text-orange-700">
                        {item.productName}: {item.currentQuantity}/{item.minStock} {item.unit}
                      </Badge>
                    ))}
                  </div>
                </div>
                <Button size="sm" onClick={() => setShowRequestDialog(true)}>
                  <Plus className="w-4 h-4 ml-1" />طلب إنتاج
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <Tabs defaultValue="active" className="space-y-4">
          <TabsList>
            <TabsTrigger value="active" className="gap-1">
              <Timer className="w-4 h-4" />المهام النشطة ({pendingTasks.length + inProgressTasks.length})
            </TabsTrigger>
            <TabsTrigger value="completed" className="gap-1">
              <CheckCircle className="w-4 h-4" />المكتملة ({completedTasks.length})
            </TabsTrigger>
            <TabsTrigger value="inventory" className="gap-1">
              <Warehouse className="w-4 h-4" />مخزون القسم ({deptInventory.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-3">
            {[...inProgressTasks, ...pendingTasks].length === 0 ? (
              <Card className="p-8 text-center">
                <ChefHat className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">لا توجد مهام حالياً</p>
                <Button className="mt-4" onClick={() => setShowRequestDialog(true)}>
                  <Plus className="w-4 h-4 ml-2" />طلب إنتاج جديد
                </Button>
              </Card>
            ) : (
              [...inProgressTasks, ...pendingTasks].map(task => (
                <Card key={task.id} className={`border-l-4 ${
                  task.status === 'in_progress' ? 'border-l-yellow-500' :
                  task.status === 'assigned' ? 'border-l-blue-500' : 'border-l-gray-300'
                }`}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: dept?.color || '#666', color: '#fff' }}>
                          <ChefHat className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-bold">{task.productName}</p>
                          <p className="text-sm text-muted-foreground">
                            الكمية: {task.quantity} • الأولوية: {task.priority === 'high' ? 'عالية' : task.priority === 'medium' ? 'متوسطة' : 'منخفضة'}
                          </p>
                          {task.dueDate && (
                            <p className="text-xs text-muted-foreground">
                              التسليم: {new Date(task.dueDate).toLocaleDateString('ar-SA')}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={
                          task.status === 'in_progress' ? 'bg-yellow-100 text-yellow-800' :
                          task.status === 'assigned' ? 'bg-blue-100 text-blue-800' :
                          task.status === 'accepted' ? 'bg-indigo-100 text-indigo-800' :
                          'bg-gray-100 text-gray-800'
                        }>
                          {task.status === 'in_progress' ? 'قيد التنفيذ' :
                           task.status === 'assigned' ? 'معين لك' :
                           task.status === 'accepted' ? 'مقبول' : 'معلق'}
                        </Badge>
                        {task.priority === 'high' && <Badge className="bg-red-500 text-white">عاجل</Badge>}

                        {task.status === 'assigned' && (
                          <Button size="sm" variant="outline" onClick={() => handleAcceptTask(task.id)}>قبول</Button>
                        )}
                        {(task.status === 'accepted' || task.status === 'assigned') && (
                          <Button size="sm" onClick={() => handleStartTask(task.id)}>
                            <Play className="w-4 h-4 ml-1" />بدء
                          </Button>
                        )}
                        {task.status === 'in_progress' && (
                          <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => handleCompleteTask(task.id)}>
                            <CheckCircle className="w-4 h-4 ml-1" />إكمال
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="completed" className="space-y-3">
            {completedTasks.length === 0 ? (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground">لا مهام مكتملة بعد</p>
              </Card>
            ) : (
              completedTasks.map(task => (
                <Card key={task.id} className="border-l-4 border-l-green-500">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-bold text-green-800">{task.productName}</p>
                        <p className="text-sm text-green-600">الكمية: {task.quantity} • تم بنجاح</p>
                        {task.completedAt && <p className="text-xs text-muted-foreground">{new Date(task.completedAt).toLocaleString('ar-SA')}</p>}
                      </div>
                      <Badge className="bg-green-100 text-green-800">✓ مكتمل + مخزون</Badge>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="inventory" className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {deptInventory.map(item => (
                <Card key={item.id} className={item.currentQuantity <= item.reorderPoint ? 'border-red-300' : ''}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-bold">{item.productName}</p>
                      <Badge className={
                        item.status === 'in_stock' ? 'bg-green-100 text-green-800' :
                        item.status === 'low_stock' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }>
                        {item.status === 'in_stock' ? 'متوفر' : item.status === 'low_stock' ? 'منخفض' : 'نفد'}
                      </Badge>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>الكمية الحالية</span>
                        <span className="font-bold">{item.currentQuantity} {item.unit}</span>
                      </div>
                      <Progress value={Math.min((item.currentQuantity / item.maxStock) * 100, 100)} className="h-2" />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>الحد الأدنى: {item.minStock}</span>
                        <span>الحد الأقصى: {item.maxStock}</span>
                      </div>
                    </div>
                    {item.currentQuantity <= item.reorderPoint && (
                      <Button size="sm" className="w-full mt-3" variant="outline" onClick={() => {
                        setNewRequest({...newRequest, productName: item.productName, unit: item.unit, quantity: String(item.maxStock - item.currentQuantity)});
                        setShowRequestDialog(true);
                      }}>
                        <Plus className="w-4 h-4 ml-1" />طلب إنتاج
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
              {deptInventory.length === 0 && (
                <Card className="col-span-2 p-8 text-center">
                  <p className="text-muted-foreground">لا توجد بيانات مخزون لهذا القسم</p>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Chef Production Request Dialog */}
      <Dialog open={showRequestDialog} onOpenChange={setShowRequestDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Factory className="w-5 h-5" />
              طلب إنتاج لقسم {dept?.name}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="bg-muted/50 p-3 rounded-lg text-sm">
              <p>عند الموافقة من الإدارة، سيتم جدولة هذا الإنتاج تلقائياً وإضافة الكمية المُنتجة لمخزون المصنع.</p>
            </div>
            <div>
              <Label>المنتج *</Label>
              <Input value={newRequest.productName} onChange={e => setNewRequest({...newRequest, productName: e.target.value})} placeholder="اسم المنتج" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>الكمية *</Label>
                <Input type="number" value={newRequest.quantity} onChange={e => setNewRequest({...newRequest, quantity: e.target.value})} />
              </div>
              <div>
                <Label>الوحدة</Label>
                <Select value={newRequest.unit} onValueChange={v => setNewRequest({...newRequest, unit: v})}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="قطعة">قطعة</SelectItem>
                    <SelectItem value="كيلو">كيلو</SelectItem>
                    <SelectItem value="صينية">صينية</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label>الأولوية</Label>
              <Select value={newRequest.priority} onValueChange={v => setNewRequest({...newRequest, priority: v})}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">منخفض</SelectItem>
                  <SelectItem value="medium">متوسط</SelectItem>
                  <SelectItem value="high">عالي - عاجل</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>سبب الطلب</Label>
              <Textarea value={newRequest.notes} onChange={e => setNewRequest({...newRequest, notes: e.target.value})} placeholder="مثال: المخزون منخفض ويوجد طلبات فروع قادمة" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRequestDialog(false)}>إلغاء</Button>
            <Button onClick={handleRequestProduction}>
              <Factory className="w-4 h-4 ml-2" />إرسال طلب الإنتاج
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default ChefDashboard;
