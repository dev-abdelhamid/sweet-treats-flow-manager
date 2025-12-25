import React, { useState } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import AppSidebar from '@/components/AppSidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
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
} from '@/components/ui/dialog';
import {
  Factory, Package, ChefHat, Clock, CheckCircle, AlertCircle,
  Search, Filter, RefreshCw, Users, TrendingUp, Truck,
  Play, Pause, Eye, UserPlus, Building2
} from 'lucide-react';
import { useAljoudiaStore, BranchOrder, ProductionTask, Chef, Department } from '@/store/aljoudiaStore';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';

const ProductionManagement = () => {
  const { language, dir } = useLanguage();
  const { toast } = useToast();
  const {
    branchOrders,
    productionTasks,
    chefs,
    departments,
    products,
    factoryInventory,
    getBranchOrders,
    getProductionTasks,
    processBranchOrder,
    updateBranchOrderStatus,
    assignProductionTask,
    getChefs,
    getDepartments,
  } = useAljoudiaStore();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<BranchOrder | null>(null);
  const [assignDialogOpen, setAssignDialogOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<ProductionTask | null>(null);

  const allOrders = getBranchOrders();
  const allTasks = getProductionTasks();
  const allChefs = getChefs().filter(c => c.status === 'active');
  const allDepartments = getDepartments();

  const getStatusBadge = (status: BranchOrder['status']) => {
    const statusConfig = {
      pending: { label: language === 'ar' ? 'جديد' : 'New', color: 'bg-yellow-100 text-yellow-800' },
      processing: { label: language === 'ar' ? 'قيد المراجعة' : 'Processing', color: 'bg-blue-100 text-blue-800' },
      partially_fulfilled: { label: language === 'ar' ? 'جزئي' : 'Partial', color: 'bg-orange-100 text-orange-800' },
      in_production: { label: language === 'ar' ? 'قيد الإنتاج' : 'In Production', color: 'bg-purple-100 text-purple-800' },
      ready: { label: language === 'ar' ? 'جاهز' : 'Ready', color: 'bg-green-100 text-green-800' },
      delivered: { label: language === 'ar' ? 'تم التسليم' : 'Delivered', color: 'bg-emerald-100 text-emerald-800' },
      cancelled: { label: language === 'ar' ? 'ملغي' : 'Cancelled', color: 'bg-red-100 text-red-800' },
    };
    const config = statusConfig[status] || statusConfig.pending;
    return <Badge className={config.color}>{config.label}</Badge>;
  };

  const handleProcessOrder = (orderId: string) => {
    processBranchOrder(orderId);
    toast({
      title: language === 'ar' ? 'تمت معالجة الطلب' : 'Order Processed',
      description: language === 'ar' ? 'تم توزيع المهام على الأقسام' : 'Tasks have been distributed to departments',
    });
  };

  const handleAssignChef = (taskId: string, chefId: string) => {
    assignProductionTask(taskId, chefId);
    setAssignDialogOpen(false);
    toast({
      title: language === 'ar' ? 'تم التعيين' : 'Assigned',
      description: language === 'ar' ? 'تم تعيين الشيف للمهمة' : 'Chef has been assigned to the task',
    });
  };

  const handleUpdateOrderStatus = (orderId: string, status: BranchOrder['status']) => {
    updateBranchOrderStatus(orderId, status);
    toast({
      title: language === 'ar' ? 'تم التحديث' : 'Updated',
      description: language === 'ar' ? 'تم تحديث حالة الطلب' : 'Order status has been updated',
    });
  };

  const filteredOrders = allOrders.filter(order => {
    const matchesSearch = order.branchName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    pending: allOrders.filter(o => o.status === 'pending').length,
    inProduction: allOrders.filter(o => o.status === 'in_production').length,
    ready: allOrders.filter(o => o.status === 'ready').length,
    tasksInProgress: allTasks.filter(t => t.status === 'in_progress').length,
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-purple-50 to-white" dir={dir}>
        <AppSidebar />
        
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                  <Factory className="w-7 h-7 text-primary" />
                  {language === 'ar' ? 'إدارة الإنتاج' : 'Production Management'}
                </h1>
                <p className="text-muted-foreground">
                  {language === 'ar' ? 'مراجعة طلبات الفروع وتوزيع المهام على الشيفات' : 'Review branch orders and distribute tasks to chefs'}
                </p>
              </div>
              <Button variant="outline" className="gap-2">
                <RefreshCw className="w-4 h-4" />
                {language === 'ar' ? 'تحديث' : 'Refresh'}
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="bg-yellow-50 border-yellow-200">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Clock className="w-8 h-8 text-yellow-600" />
                    <div>
                      <p className="text-2xl font-bold text-yellow-700">{stats.pending}</p>
                      <p className="text-sm text-yellow-600">{language === 'ar' ? 'طلبات جديدة' : 'New Orders'}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-purple-50 border-purple-200">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Factory className="w-8 h-8 text-purple-600" />
                    <div>
                      <p className="text-2xl font-bold text-purple-700">{stats.inProduction}</p>
                      <p className="text-sm text-purple-600">{language === 'ar' ? 'قيد الإنتاج' : 'In Production'}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                    <div>
                      <p className="text-2xl font-bold text-green-700">{stats.ready}</p>
                      <p className="text-sm text-green-600">{language === 'ar' ? 'جاهز للتسليم' : 'Ready'}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <ChefHat className="w-8 h-8 text-blue-600" />
                    <div>
                      <p className="text-2xl font-bold text-blue-700">{stats.tasksInProgress}</p>
                      <p className="text-sm text-blue-600">{language === 'ar' ? 'مهام جارية' : 'Active Tasks'}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main Content */}
            <Tabs defaultValue="orders" className="space-y-4">
              <TabsList>
                <TabsTrigger value="orders" className="gap-2">
                  <Package className="w-4 h-4" />
                  {language === 'ar' ? 'طلبات الفروع' : 'Branch Orders'}
                </TabsTrigger>
                <TabsTrigger value="tasks" className="gap-2">
                  <ChefHat className="w-4 h-4" />
                  {language === 'ar' ? 'مهام الإنتاج' : 'Production Tasks'}
                </TabsTrigger>
                <TabsTrigger value="chefs" className="gap-2">
                  <Users className="w-4 h-4" />
                  {language === 'ar' ? 'الشيفات' : 'Chefs'}
                </TabsTrigger>
              </TabsList>

              {/* Orders Tab */}
              <TabsContent value="orders" className="space-y-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row gap-4">
                      <div className="relative flex-1">
                        <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          placeholder={language === 'ar' ? 'ابحث بالفرع أو رقم الطلب...' : 'Search by branch or order ID...'}
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="ps-10"
                        />
                      </div>
                      <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder={language === 'ar' ? 'الحالة' : 'Status'} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">{language === 'ar' ? 'الكل' : 'All'}</SelectItem>
                          <SelectItem value="pending">{language === 'ar' ? 'جديد' : 'New'}</SelectItem>
                          <SelectItem value="processing">{language === 'ar' ? 'قيد المراجعة' : 'Processing'}</SelectItem>
                          <SelectItem value="in_production">{language === 'ar' ? 'قيد الإنتاج' : 'In Production'}</SelectItem>
                          <SelectItem value="ready">{language === 'ar' ? 'جاهز' : 'Ready'}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid gap-4">
                  {filteredOrders.length === 0 ? (
                    <Card className="p-8 text-center">
                      <Package className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                      <p className="text-muted-foreground">{language === 'ar' ? 'لا توجد طلبات' : 'No orders found'}</p>
                    </Card>
                  ) : (
                    filteredOrders.map((order) => (
                      <Card key={order.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                            <div className="flex items-start gap-4">
                              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                                <Building2 className="w-6 h-6 text-primary" />
                              </div>
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <p className="font-bold">{order.branchName}</p>
                                  {getStatusBadge(order.status)}
                                  {order.priority === 'high' && (
                                    <Badge className="bg-red-100 text-red-800">
                                      {language === 'ar' ? 'عاجل' : 'Urgent'}
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-sm text-muted-foreground">
                                  #{order.id.slice(0, 8)} • {order.totalItems} {language === 'ar' ? 'منتج' : 'items'}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  {new Date(order.createdAt).toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US')}
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setSelectedOrder(order)}
                              >
                                <Eye className="w-4 h-4 me-1" />
                                {language === 'ar' ? 'عرض' : 'View'}
                              </Button>
                              
                              {order.status === 'pending' && (
                                <Button
                                  size="sm"
                                  onClick={() => handleProcessOrder(order.id)}
                                >
                                  <Play className="w-4 h-4 me-1" />
                                  {language === 'ar' ? 'معالجة' : 'Process'}
                                </Button>
                              )}
                              
                              {order.status === 'ready' && (
                                <Button
                                  size="sm"
                                  variant="default"
                                  onClick={() => handleUpdateOrderStatus(order.id, 'delivered')}
                                >
                                  <Truck className="w-4 h-4 me-1" />
                                  {language === 'ar' ? 'تأكيد التسليم' : 'Confirm Delivery'}
                                </Button>
                              )}
                            </div>
                          </div>

                          {/* Order Items Preview */}
                          <div className="mt-4 pt-4 border-t">
                            <div className="flex flex-wrap gap-2">
                              {order.items.slice(0, 3).map((item, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {item.productName} × {item.requestedQuantity}
                                </Badge>
                              ))}
                              {order.items.length > 3 && (
                                <Badge variant="secondary" className="text-xs">
                                  +{order.items.length - 3} {language === 'ar' ? 'أخرى' : 'more'}
                                </Badge>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </TabsContent>

              {/* Tasks Tab */}
              <TabsContent value="tasks" className="space-y-4">
                <div className="grid gap-4">
                  {allTasks.length === 0 ? (
                    <Card className="p-8 text-center">
                      <ChefHat className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                      <p className="text-muted-foreground">{language === 'ar' ? 'لا توجد مهام' : 'No tasks found'}</p>
                    </Card>
                  ) : (
                    allTasks.map((task) => (
                      <Card key={task.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                            <div className="flex items-start gap-4">
                              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                <ChefHat className="w-6 h-6 text-purple-600" />
                              </div>
                              <div>
                                <p className="font-bold">{task.productName}</p>
                                <p className="text-sm text-muted-foreground">
                                  {language === 'ar' ? 'الكمية:' : 'Qty:'} {task.quantity}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  {task.chefName || (language === 'ar' ? 'غير معين' : 'Not assigned')}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-4">
                              <Badge variant={
                                task.status === 'completed' ? 'default' :
                                task.status === 'in_progress' ? 'secondary' :
                                task.status === 'assigned' ? 'outline' : 'destructive'
                              }>
                                {task.status === 'completed' ? (language === 'ar' ? 'مكتمل' : 'Completed') :
                                 task.status === 'in_progress' ? (language === 'ar' ? 'جاري' : 'In Progress') :
                                 task.status === 'assigned' ? (language === 'ar' ? 'معين' : 'Assigned') :
                                 (language === 'ar' ? 'قيد الانتظار' : 'Pending')}
                              </Badge>

                              {!task.chefId && (
                                <Dialog open={assignDialogOpen && selectedTask?.id === task.id} onOpenChange={setAssignDialogOpen}>
                                  <DialogTrigger asChild>
                                    <Button
                                      size="sm"
                                      onClick={() => setSelectedTask(task)}
                                    >
                                      <UserPlus className="w-4 h-4 me-1" />
                                      {language === 'ar' ? 'تعيين' : 'Assign'}
                                    </Button>
                                  </DialogTrigger>
                                  <DialogContent>
                                    <DialogHeader>
                                      <DialogTitle>
                                        {language === 'ar' ? 'تعيين شيف للمهمة' : 'Assign Chef to Task'}
                                      </DialogTitle>
                                    </DialogHeader>
                                    <div className="space-y-4 py-4">
                                      <div className="p-4 bg-secondary/30 rounded-lg">
                                        <p className="font-medium">{task.productName}</p>
                                        <p className="text-sm text-muted-foreground">
                                          {language === 'ar' ? 'الكمية:' : 'Qty:'} {task.quantity}
                                        </p>
                                      </div>
                                      <div className="space-y-2">
                                        {allChefs.map((chef) => (
                                          <Button
                                            key={chef.id}
                                            variant="outline"
                                            className="w-full justify-start"
                                            onClick={() => handleAssignChef(task.id, chef.id)}
                                          >
                                            <ChefHat className="w-4 h-4 me-2" />
                                            {chef.name}
                                            <span className="text-muted-foreground ms-auto">{chef.specialty}</span>
                                          </Button>
                                        ))}
                                      </div>
                                    </div>
                                  </DialogContent>
                                </Dialog>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </TabsContent>

              {/* Chefs Tab */}
              <TabsContent value="chefs" className="space-y-4">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {allChefs.map((chef) => {
                    const chefTasks = allTasks.filter(t => t.chefId === chef.id);
                    const activeTasks = chefTasks.filter(t => t.status === 'in_progress').length;
                    const completedTasks = chefTasks.filter(t => t.status === 'completed').length;
                    
                    return (
                      <Card key={chef.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                              <ChefHat className="w-6 h-6 text-primary" />
                            </div>
                            <div className="flex-1">
                              <p className="font-bold">{chef.name}</p>
                              <p className="text-sm text-muted-foreground">{chef.specialty}</p>
                              <div className="flex gap-4 mt-2">
                                <div className="text-center">
                                  <p className="font-bold text-blue-600">{activeTasks}</p>
                                  <p className="text-xs text-muted-foreground">{language === 'ar' ? 'جارية' : 'Active'}</p>
                                </div>
                                <div className="text-center">
                                  <p className="font-bold text-green-600">{completedTasks}</p>
                                  <p className="text-xs text-muted-foreground">{language === 'ar' ? 'مكتملة' : 'Done'}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default ProductionManagement;
