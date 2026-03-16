
import React, { useMemo, useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table';
import {
  Activity, Package, Factory, Clock, CheckCircle, AlertTriangle,
  Truck, ArrowRight, ChefHat, RefreshCw, Eye
} from 'lucide-react';
import { useAljoudiaStore, BranchOrder, ProductionTask } from '@/store/aljoudiaStore';

const LiveOperationsDashboard = () => {
  const { branchOrders, productionTasks, orders, factoryInventory, branchInventory, branches, products } = useAljoudiaStore();
  const [filterBranch, setFilterBranch] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');

  // Pending branch orders (not delivered/cancelled)
  const pendingBranchOrders = useMemo(() => {
    return branchOrders.filter(o => !['delivered', 'cancelled'].includes(o.status))
      .filter(o => filterBranch === 'all' || o.branchId === filterBranch)
      .filter(o => filterPriority === 'all' || o.priority === filterPriority)
      .sort((a, b) => {
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        return (priorityOrder[a.priority] || 2) - (priorityOrder[b.priority] || 2);
      });
  }, [branchOrders, filterBranch, filterPriority]);

  // Pending customer orders
  const pendingCustomerOrders = useMemo(() => {
    return orders.filter(o => !['completed', 'cancelled', 'delivered'].includes(o.status))
      .filter(o => filterBranch === 'all' || o.branchId === filterBranch)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [orders, filterBranch]);

  // Active production tasks
  const activeProductionTasks = useMemo(() => {
    return productionTasks.filter(t => !['completed', 'rejected'].includes(t.status))
      .sort((a, b) => {
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        return (priorityOrder[a.priority] || 2) - (priorityOrder[b.priority] || 2);
      });
  }, [productionTasks]);

  // Link production tasks to branch orders
  const getLinkedTasks = (branchOrderId: string) => {
    return productionTasks.filter(t => t.branchOrderId === branchOrderId);
  };

  // Stats
  const stats = useMemo(() => ({
    pendingBranchOrders: pendingBranchOrders.length,
    pendingCustomerOrders: pendingCustomerOrders.length,
    activeProduction: activeProductionTasks.length,
    completedToday: productionTasks.filter(t => t.status === 'completed' && t.completedAt && new Date(t.completedAt).toDateString() === new Date().toDateString()).length,
    lowStockItems: factoryInventory.filter(i => i.quantity <= i.minQuantity).length,
    highPriorityOrders: pendingBranchOrders.filter(o => o.priority === 'high').length,
  }), [pendingBranchOrders, pendingCustomerOrders, activeProductionTasks, productionTasks, factoryInventory]);

  const getOrderStatusBadge = (status: string) => {
    const map: Record<string, { label: string; cls: string }> = {
      pending: { label: 'قيد الانتظار', cls: 'bg-yellow-100 text-yellow-800' },
      processing: { label: 'قيد المعالجة', cls: 'bg-blue-100 text-blue-800' },
      partially_fulfilled: { label: 'مكتمل جزئياً', cls: 'bg-orange-100 text-orange-800' },
      in_production: { label: 'في الإنتاج', cls: 'bg-purple-100 text-purple-800' },
      ready: { label: 'جاهز', cls: 'bg-green-100 text-green-800' },
      in_progress: { label: 'قيد التنفيذ', cls: 'bg-blue-100 text-blue-800' },
      approved: { label: 'معتمد', cls: 'bg-teal-100 text-teal-800' },
    };
    return map[status] || { label: status, cls: 'bg-muted text-muted-foreground' };
  };

  const getTaskStatusBadge = (status: string) => {
    const map: Record<string, { label: string; cls: string }> = {
      pending: { label: 'بانتظار التعيين', cls: 'bg-yellow-100 text-yellow-800' },
      assigned: { label: 'معيّن', cls: 'bg-blue-100 text-blue-800' },
      accepted: { label: 'مقبول', cls: 'bg-teal-100 text-teal-800' },
      in_progress: { label: 'قيد التنفيذ', cls: 'bg-purple-100 text-purple-800' },
    };
    return map[status] || { label: status, cls: 'bg-muted text-muted-foreground' };
  };

  const getSourceLabel = (task: ProductionTask) => {
    const map: Record<string, { label: string; cls: string }> = {
      branch_restock: { label: `طلب فرع: ${task.sourceBranchName || ''}`, cls: 'bg-blue-500 text-white' },
      wholesale_order: { label: 'طلب جملة', cls: 'bg-orange-500 text-white' },
      custom_order: { label: 'طلب مخصص', cls: 'bg-pink-500 text-white' },
      internal_production: { label: 'إنتاج داخلي', cls: 'bg-green-500 text-white' },
      low_stock_auto: { label: 'تلقائي - مخزون منخفض', cls: 'bg-red-500 text-white' },
    };
    return map[task.sourceType] || { label: task.sourceType, cls: 'bg-muted text-muted-foreground' };
  };

  const getPriorityBadge = (priority: string) => {
    const map: Record<string, { label: string; cls: string }> = {
      high: { label: 'عاجل', cls: 'bg-red-500 text-white' },
      medium: { label: 'متوسط', cls: 'bg-orange-500 text-white' },
      low: { label: 'منخفض', cls: 'bg-muted text-muted-foreground' },
    };
    return map[priority] || { label: priority, cls: '' };
  };

  const getChannelLabel = (channel: string) => {
    const map: Record<string, string> = {
      branch_pos: 'نقطة بيع',
      branch_online: 'أونلاين',
      factory_retail: 'بيع مصنع',
      factory_wholesale: 'جملة',
      custom_order: 'طلب مخصص',
      branch_restock: 'تموين فرع',
    };
    return map[channel] || channel;
  };

  return (
    <DashboardLayout title="لوحة المتابعة المباشرة" subtitle="متابعة حالة جميع الطلبات والإنتاج والمخزون في الوقت الفعلي">
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          <Card className={stats.highPriorityOrders > 0 ? 'border-red-300 bg-red-50/50' : ''}>
            <CardContent className="p-4 text-center">
              <AlertTriangle className="w-7 h-7 mx-auto mb-1 text-red-500" />
              <p className="text-xl font-bold text-red-600">{stats.highPriorityOrders}</p>
              <p className="text-xs text-muted-foreground">طلبات عاجلة</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Package className="w-7 h-7 mx-auto mb-1 text-blue-500" />
              <p className="text-xl font-bold text-blue-600">{stats.pendingBranchOrders}</p>
              <p className="text-xs text-muted-foreground">طلبات فروع معلقة</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Truck className="w-7 h-7 mx-auto mb-1 text-indigo-500" />
              <p className="text-xl font-bold text-indigo-600">{stats.pendingCustomerOrders}</p>
              <p className="text-xs text-muted-foreground">طلبات عملاء معلقة</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Factory className="w-7 h-7 mx-auto mb-1 text-purple-500" />
              <p className="text-xl font-bold text-purple-600">{stats.activeProduction}</p>
              <p className="text-xs text-muted-foreground">مهام إنتاج نشطة</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <CheckCircle className="w-7 h-7 mx-auto mb-1 text-green-500" />
              <p className="text-xl font-bold text-green-600">{stats.completedToday}</p>
              <p className="text-xs text-muted-foreground">إنتاج مكتمل اليوم</p>
            </CardContent>
          </Card>
          <Card className={stats.lowStockItems > 0 ? 'border-orange-300 bg-orange-50/50' : ''}>
            <CardContent className="p-4 text-center">
              <AlertTriangle className="w-7 h-7 mx-auto mb-1 text-orange-500" />
              <p className="text-xl font-bold text-orange-600">{stats.lowStockItems}</p>
              <p className="text-xs text-muted-foreground">منتجات مخزون منخفض</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          <Select value={filterBranch} onValueChange={setFilterBranch}>
            <SelectTrigger className="w-48"><SelectValue placeholder="الفرع" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">جميع الفروع</SelectItem>
              {branches.map(b => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={filterPriority} onValueChange={setFilterPriority}>
            <SelectTrigger className="w-40"><SelectValue placeholder="الأولوية" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">جميع الأولويات</SelectItem>
              <SelectItem value="high">عاجل</SelectItem>
              <SelectItem value="medium">متوسط</SelectItem>
              <SelectItem value="low">منخفض</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Tabs defaultValue="branch-orders" className="space-y-4">
          <TabsList>
            <TabsTrigger value="branch-orders">
              طلبات الفروع
              {stats.pendingBranchOrders > 0 && <Badge className="mr-2 bg-red-500 text-white text-xs">{stats.pendingBranchOrders}</Badge>}
            </TabsTrigger>
            <TabsTrigger value="customer-orders">
              طلبات العملاء
              {stats.pendingCustomerOrders > 0 && <Badge className="mr-2 bg-blue-500 text-white text-xs">{stats.pendingCustomerOrders}</Badge>}
            </TabsTrigger>
            <TabsTrigger value="production">
              مهام الإنتاج
              {stats.activeProduction > 0 && <Badge className="mr-2 bg-purple-500 text-white text-xs">{stats.activeProduction}</Badge>}
            </TabsTrigger>
            <TabsTrigger value="inventory-alerts">تنبيهات المخزون</TabsTrigger>
          </TabsList>

          {/* Branch Orders with linked production */}
          <TabsContent value="branch-orders" className="space-y-4">
            {pendingBranchOrders.length === 0 ? (
              <Card><CardContent className="py-12 text-center text-muted-foreground">
                <CheckCircle className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>لا توجد طلبات فروع معلقة</p>
              </CardContent></Card>
            ) : (
              pendingBranchOrders.map(order => {
                const linkedTasks = getLinkedTasks(order.id);
                const priorityInfo = getPriorityBadge(order.priority);
                const statusInfo = getOrderStatusBadge(order.status);
                return (
                  <Card key={order.id} className={order.priority === 'high' ? 'border-red-200' : ''}>
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${order.priority === 'high' ? 'bg-red-100' : 'bg-blue-100'}`}>
                            <Package className={`w-5 h-5 ${order.priority === 'high' ? 'text-red-600' : 'text-blue-600'}`} />
                          </div>
                          <div>
                            <h3 className="font-bold">{order.branchName}</h3>
                            <p className="text-sm text-muted-foreground">
                              {order.totalItems} منتج • {new Date(order.createdAt).toLocaleDateString('ar-SA')}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={priorityInfo.cls}>{priorityInfo.label}</Badge>
                          <Badge className={statusInfo.cls}>{statusInfo.label}</Badge>
                        </div>
                      </div>

                      {/* Order items */}
                      <div className="bg-muted/50 rounded-lg p-3 mb-3">
                        {order.items.map((item, i) => (
                          <div key={i} className="flex items-center justify-between py-1 text-sm">
                            <span>{item.productName}</span>
                            <div className="flex items-center gap-3">
                              <span>طلب: {item.requestedQuantity}</span>
                              <span className={item.status === 'available' ? 'text-green-600' : item.status === 'partial' ? 'text-orange-600' : 'text-red-600'}>
                                متاح: {item.availableQuantity}
                              </span>
                              <Badge variant="outline" className="text-xs">
                                {item.status === 'available' ? 'متوفر' : item.status === 'partial' ? 'جزئي' : 'بانتظار الإنتاج'}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Linked production tasks */}
                      {linkedTasks.length > 0 && (
                        <div className="border-t pt-3">
                          <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                            <ChefHat className="w-4 h-4 text-purple-600" />
                            مهام الإنتاج المرتبطة ({linkedTasks.length})
                          </h4>
                          <div className="space-y-2">
                            {linkedTasks.map(task => {
                              const taskStatus = getTaskStatusBadge(task.status);
                              return (
                                <div key={task.id} className="flex items-center justify-between bg-purple-50/50 rounded p-2 text-sm">
                                  <div className="flex items-center gap-2">
                                    <Factory className="w-4 h-4 text-purple-500" />
                                    <span className="font-medium">{task.productName}</span>
                                    <span className="text-muted-foreground">× {task.quantity}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    {task.chefName && <span className="text-xs text-muted-foreground">{task.chefName}</span>}
                                    <Badge className={taskStatus.cls}>{taskStatus.label}</Badge>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })
            )}
          </TabsContent>

          {/* Customer Orders */}
          <TabsContent value="customer-orders" className="space-y-4">
            {pendingCustomerOrders.length === 0 ? (
              <Card><CardContent className="py-12 text-center text-muted-foreground">
                <CheckCircle className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>لا توجد طلبات عملاء معلقة</p>
              </CardContent></Card>
            ) : (
              <Card>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>رقم الطلب</TableHead>
                        <TableHead>العميل</TableHead>
                        <TableHead>الفرع</TableHead>
                        <TableHead>القناة</TableHead>
                        <TableHead>المنتجات</TableHead>
                        <TableHead>المبلغ</TableHead>
                        <TableHead>طريقة التسليم</TableHead>
                        <TableHead>الحالة</TableHead>
                        <TableHead>التاريخ</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {pendingCustomerOrders.map(order => {
                        const statusInfo = getOrderStatusBadge(order.status);
                        return (
                          <TableRow key={order.id}>
                            <TableCell className="font-mono text-xs">{order.id.slice(0, 8)}</TableCell>
                            <TableCell>
                              {order.customerInfo ? (
                                <div>
                                  <p className="font-medium">{order.customerInfo.name}</p>
                                  <p className="text-xs text-muted-foreground">{order.customerInfo.phone}</p>
                                </div>
                              ) : '-'}
                            </TableCell>
                            <TableCell>{order.branchName}</TableCell>
                            <TableCell><Badge variant="outline">{getChannelLabel(order.channel)}</Badge></TableCell>
                            <TableCell>{order.products.length} منتج</TableCell>
                            <TableCell className="font-bold">{order.totalAmount.toFixed(2)} ر.س</TableCell>
                            <TableCell>
                              {order.deliveryMethod === 'delivery' ? (
                                <Badge className="bg-blue-100 text-blue-800"><Truck className="w-3 h-3 ml-1" />توصيل</Badge>
                              ) : (
                                <Badge className="bg-green-100 text-green-800">استلام</Badge>
                              )}
                            </TableCell>
                            <TableCell><Badge className={statusInfo.cls}>{statusInfo.label}</Badge></TableCell>
                            <TableCell className="text-xs">{new Date(order.createdAt).toLocaleDateString('ar-SA')}</TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Production Tasks */}
          <TabsContent value="production" className="space-y-4">
            {activeProductionTasks.length === 0 ? (
              <Card><CardContent className="py-12 text-center text-muted-foreground">
                <CheckCircle className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>لا توجد مهام إنتاج نشطة</p>
              </CardContent></Card>
            ) : (
              <Card>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>المنتج</TableHead>
                        <TableHead>الكمية</TableHead>
                        <TableHead>المصدر</TableHead>
                        <TableHead>القسم</TableHead>
                        <TableHead>الشيف</TableHead>
                        <TableHead>الأولوية</TableHead>
                        <TableHead>الحالة</TableHead>
                        <TableHead>الموعد</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {activeProductionTasks.map(task => {
                        const statusInfo = getTaskStatusBadge(task.status);
                        const sourceInfo = getSourceLabel(task);
                        const priorityInfo = getPriorityBadge(task.priority);
                        return (
                          <TableRow key={task.id}>
                            <TableCell className="font-medium">{task.productName}</TableCell>
                            <TableCell>{task.producedQuantity || 0}/{task.quantity}</TableCell>
                            <TableCell><Badge className={sourceInfo.cls + ' text-xs'}>{sourceInfo.label}</Badge></TableCell>
                            <TableCell>{task.departmentId}</TableCell>
                            <TableCell>{task.chefName || <span className="text-muted-foreground">غير معيّن</span>}</TableCell>
                            <TableCell><Badge className={priorityInfo.cls}>{priorityInfo.label}</Badge></TableCell>
                            <TableCell><Badge className={statusInfo.cls}>{statusInfo.label}</Badge></TableCell>
                            <TableCell className="text-xs">{new Date(task.dueDate).toLocaleDateString('ar-SA')}</TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Inventory Alerts */}
          <TabsContent value="inventory-alerts" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Factory low stock */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Factory className="w-5 h-5 text-orange-600" />
                    مخزون المصنع المنخفض
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[300px]">
                    {factoryInventory.filter(i => i.quantity <= i.minQuantity).length === 0 ? (
                      <p className="text-center text-muted-foreground py-8">جميع المنتجات بمستويات آمنة</p>
                    ) : (
                      <div className="space-y-2">
                        {factoryInventory.filter(i => i.quantity <= i.minQuantity).map(item => (
                          <div key={item.id} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg border border-orange-200">
                            <div>
                              <p className="font-medium">{item.productName}</p>
                              <p className="text-xs text-muted-foreground">الحد الأدنى: {item.minQuantity}</p>
                            </div>
                            <div className="text-left">
                              <p className={`font-bold ${item.quantity === 0 ? 'text-red-600' : 'text-orange-600'}`}>{item.quantity}</p>
                              {item.quantity === 0 && <Badge className="bg-red-500 text-white text-xs">نفد</Badge>}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </ScrollArea>
                </CardContent>
              </Card>

              {/* Branch low stock */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Package className="w-5 h-5 text-red-600" />
                    مخزون الفروع المنخفض
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[300px]">
                    {branchInventory.filter(i => i.quantity <= i.minQuantity).length === 0 ? (
                      <p className="text-center text-muted-foreground py-8">جميع الفروع بمستويات آمنة</p>
                    ) : (
                      <div className="space-y-2">
                        {branchInventory.filter(i => i.quantity <= i.minQuantity).map(item => {
                          const branch = branches.find(b => b.id === item.branchId);
                          return (
                            <div key={item.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                              <div>
                                <p className="font-medium">{item.productName}</p>
                                <p className="text-xs text-muted-foreground">{branch?.name || item.branchId}</p>
                              </div>
                              <div className="text-left">
                                <p className={`font-bold ${item.quantity === 0 ? 'text-red-600' : 'text-orange-600'}`}>{item.quantity}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default LiveOperationsDashboard;
