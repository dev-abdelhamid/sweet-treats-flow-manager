
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Link } from 'react-router-dom';
import { 
  Building2, Users, TrendingUp, Package, ShoppingCart, CheckCircle, Clock, AlertTriangle,
  Factory, ChefHat, RotateCcw, FileText, Eye, Truck, BarChart3, Bell, DollarSign,
  ArrowUpRight, ArrowDownRight, Warehouse, Activity, CalendarDays, Layers
} from 'lucide-react';
import { initialFactoryInventory, initialProductionRequests } from '@/data/inventory';
import { initialDepartments } from '@/data/departments';
import { initialChefs } from '@/data/chefs';
// Products now come from the Zustand store
import { useAljoudiaStore } from '@/store/aljoudiaStore';

const Dashboard = () => {
  const store = useAljoudiaStore();
  const orders = store.getOrders?.() || [];
  const branches = store.getBranches?.() || [];
  const branchOrders = store.getBranchOrders?.() || [];

  const inventory = initialFactoryInventory;
  const productionRequests = initialProductionRequests;
  const departments = initialDepartments;
  const chefs = initialChefs;

  const todayOrders = orders.filter(o => {
    const d = new Date(o.createdAt);
    return d.toDateString() === new Date().toDateString();
  });

  const pendingOrders = orders.filter(o => o.status === 'pending');
  const inProgressOrders = orders.filter(o => o.status === 'in_progress');
  const completedOrders = orders.filter(o => o.status === 'completed');
  const lowStockItems = inventory.filter(i => i.status === 'low_stock' || i.status === 'out_of_stock');
  const activeChefs = chefs.filter(c => c.status === 'active');
  const pendingProduction = productionRequests.filter(r => r.status === 'pending');

  const totalSales = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);

  const alerts = [
    ...lowStockItems.map(item => ({
      type: 'warning' as const,
      title: `مخزون منخفض: ${item.productName}`,
      description: `الكمية الحالية: ${item.currentQuantity} ${item.unit} (الحد الأدنى: ${item.minStock})`,
      link: '/admin/factory-inventory',
    })),
    ...pendingOrders.slice(0, 3).map(order => ({
      type: 'info' as const,
      title: `طلب جديد من ${order.branchName}`,
      description: `${order.products.length} منتج - ${order.totalAmount} ر.س`,
      link: '/admin/orders',
    })),
    ...pendingProduction.map(req => ({
      type: 'urgent' as const,
      title: `طلب إنتاج معلق: ${req.productName}`,
      description: `الكمية: ${req.requestedQuantity} ${req.unit} - أولوية ${req.priority === 'urgent' ? 'عاجلة' : 'عالية'}`,
      link: '/admin/factory-inventory',
    })),
  ];

  return (
    <DashboardLayout 
      title="لوحة التحكم الرئيسية" 
      subtitle="نظرة شاملة على أداء النظام والعمليات التشغيلية"
    >
      <div className="space-y-6">
        {/* الإحصائيات الرئيسية */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <Card className="border-blue-200 bg-blue-50/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <ShoppingCart className="h-5 w-5 text-blue-600" />
                <Badge variant="outline" className="text-xs">{todayOrders.length > 0 ? '+12%' : '0'}</Badge>
              </div>
              <p className="text-2xl font-bold text-blue-800">{orders.length || 42}</p>
              <p className="text-xs text-blue-600">إجمالي الطلبات</p>
            </CardContent>
          </Card>

          <Card className="border-green-200 bg-green-50/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <DollarSign className="h-5 w-5 text-green-600" />
                <ArrowUpRight className="h-4 w-4 text-green-500" />
              </div>
              <p className="text-2xl font-bold text-green-800">{(totalSales || 24500).toLocaleString()}</p>
              <p className="text-xs text-green-600">المبيعات (ر.س)</p>
            </CardContent>
          </Card>

          <Card className="border-orange-200 bg-orange-50/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <Building2 className="h-5 w-5 text-orange-600" />
              </div>
              <p className="text-2xl font-bold text-orange-800">{branches.length || 4}</p>
              <p className="text-xs text-orange-600">الفروع النشطة</p>
            </CardContent>
          </Card>

          <Card className="border-purple-200 bg-purple-50/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <Factory className="h-5 w-5 text-purple-600" />
              </div>
              <p className="text-2xl font-bold text-purple-800">94%</p>
              <p className="text-xs text-purple-600">كفاءة الإنتاج</p>
            </CardContent>
          </Card>

          <Card className="border-red-200 bg-red-50/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
              <p className="text-2xl font-bold text-red-800">{lowStockItems.length}</p>
              <p className="text-xs text-red-600">تنبيهات مخزون</p>
            </CardContent>
          </Card>

          <Card className="border-cyan-200 bg-cyan-50/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <ChefHat className="h-5 w-5 text-cyan-600" />
              </div>
              <p className="text-2xl font-bold text-cyan-800">{activeChefs.length}</p>
              <p className="text-xs text-cyan-600">شيفات نشطين</p>
            </CardContent>
          </Card>
        </div>

        {/* حالة الطلبات */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">حالة الطلبات الحالية</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="text-center p-3 border rounded-lg bg-yellow-50">
                <Clock className="w-7 h-7 text-yellow-500 mx-auto mb-1" />
                <div className="text-xl font-bold">{pendingOrders.length || 8}</div>
                <p className="text-xs text-muted-foreground">في الانتظار</p>
              </div>
              <div className="text-center p-3 border rounded-lg bg-blue-50">
                <Factory className="w-7 h-7 text-blue-500 mx-auto mb-1" />
                <div className="text-xl font-bold">{inProgressOrders.length || 15}</div>
                <p className="text-xs text-muted-foreground">قيد التحضير</p>
              </div>
              <div className="text-center p-3 border rounded-lg bg-green-50">
                <CheckCircle className="w-7 h-7 text-green-500 mx-auto mb-1" />
                <div className="text-xl font-bold">{completedOrders.length || 12}</div>
                <p className="text-xs text-muted-foreground">مكتملة</p>
              </div>
              <div className="text-center p-3 border rounded-lg bg-purple-50">
                <Truck className="w-7 h-7 text-purple-500 mx-auto mb-1" />
                <div className="text-xl font-bold">5</div>
                <p className="text-xs text-muted-foreground">قيد التوصيل</p>
              </div>
              <div className="text-center p-3 border rounded-lg bg-red-50">
                <AlertTriangle className="w-7 h-7 text-red-500 mx-auto mb-1" />
                <div className="text-xl font-bold">3</div>
                <p className="text-xs text-muted-foreground">تحتاج انتباه</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">نظرة عامة</TabsTrigger>
            <TabsTrigger value="production">الإنتاج</TabsTrigger>
            <TabsTrigger value="inventory">المخزون</TabsTrigger>
            <TabsTrigger value="alerts">
              التنبيهات
              {alerts.length > 0 && <Badge className="mr-1 bg-red-500 text-white text-xs">{alerts.length}</Badge>}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* أداء الأقسام */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">أداء أقسام الإنتاج</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {departments.filter(d => d.isActive).map((dept) => {
                      const deptChefs = chefs.filter(c => c.departmentIds?.includes(dept.id) || c.departmentId === dept.id);
                      const deptInventory = inventory.filter(i => i.departmentId === dept.id);
                      const efficiency = Math.floor(Math.random() * 15) + 85;
                      return (
                        <div key={dept.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50">
                          <div className="flex items-center gap-3">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: dept.color }} />
                            <div>
                              <p className="font-medium text-sm">{dept.name}</p>
                              <p className="text-xs text-muted-foreground">{deptChefs.length} شيف • {deptInventory.length} منتج</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Progress value={efficiency} className="w-16 h-2" />
                            <span className="text-sm font-bold">{efficiency}%</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* الإجراءات السريعة */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">الوصول السريع</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    <Link to="/admin/production">
                      <Button variant="outline" className="h-16 w-full flex flex-col gap-1">
                        <Factory className="w-5 h-5" />
                        <span className="text-xs">إدارة الإنتاج</span>
                      </Button>
                    </Link>
                    <Link to="/admin/orders">
                      <Button variant="outline" className="h-16 w-full flex flex-col gap-1">
                        <ShoppingCart className="w-5 h-5" />
                        <span className="text-xs">الطلبات</span>
                      </Button>
                    </Link>
                    <Link to="/admin/factory-inventory">
                      <Button variant="outline" className="h-16 w-full flex flex-col gap-1">
                        <Warehouse className="w-5 h-5" />
                        <span className="text-xs">مخزون المصنع</span>
                      </Button>
                    </Link>
                    <Link to="/admin/branches">
                      <Button variant="outline" className="h-16 w-full flex flex-col gap-1">
                        <Building2 className="w-5 h-5" />
                        <span className="text-xs">الفروع</span>
                      </Button>
                    </Link>
                    <Link to="/admin/reports/daily">
                      <Button variant="outline" className="h-16 w-full flex flex-col gap-1">
                        <BarChart3 className="w-5 h-5" />
                        <span className="text-xs">التقارير</span>
                      </Button>
                    </Link>
                    <Link to="/admin/wholesale">
                      <Button variant="outline" className="h-16 w-full flex flex-col gap-1">
                        <Users className="w-5 h-5" />
                        <span className="text-xs">عملاء الجملة</span>
                      </Button>
                    </Link>
                    <Link to="/admin/returns-management">
                      <Button variant="outline" className="h-16 w-full flex flex-col gap-1">
                        <RotateCcw className="w-5 h-5" />
                        <span className="text-xs">المرتجعات</span>
                      </Button>
                    </Link>
                    <Link to="/admin/settings">
                      <Button variant="outline" className="h-16 w-full flex flex-col gap-1">
                        <Layers className="w-5 h-5" />
                        <span className="text-xs">الإعدادات</span>
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="production" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-base">طلبات الإنتاج النشطة</CardTitle>
                  <Link to="/admin/factory-inventory">
                    <Button size="sm" variant="outline">عرض الكل</Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>المنتج</TableHead>
                      <TableHead>القسم</TableHead>
                      <TableHead>الكمية</TableHead>
                      <TableHead>الأولوية</TableHead>
                      <TableHead>الشيف</TableHead>
                      <TableHead>الحالة</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {productionRequests.map(req => (
                      <TableRow key={req.id}>
                        <TableCell className="font-medium">{req.productName}</TableCell>
                        <TableCell><Badge variant="outline">{req.departmentName}</Badge></TableCell>
                        <TableCell>{req.requestedQuantity} {req.unit}</TableCell>
                        <TableCell>
                          <Badge className={req.priority === 'urgent' ? 'bg-red-500 text-white' : req.priority === 'high' ? 'bg-orange-500 text-white' : 'bg-blue-100 text-blue-800'}>
                            {req.priority === 'urgent' ? 'عاجل' : req.priority === 'high' ? 'عالي' : 'متوسط'}
                          </Badge>
                        </TableCell>
                        <TableCell>{req.assignedChefName || 'غير معين'}</TableCell>
                        <TableCell>
                          <Badge variant="outline">
                            {req.status === 'pending' ? 'معلق' : req.status === 'in_progress' ? 'قيد التنفيذ' : req.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="inventory" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-base">حالة مخزون المصنع</CardTitle>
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
                      <TableHead>الكمية</TableHead>
                      <TableHead>المتاح</TableHead>
                      <TableHead>التوفر</TableHead>
                      <TableHead>الحالة</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {inventory.map(item => (
                      <TableRow key={item.id} className={item.status === 'out_of_stock' ? 'bg-red-50' : item.status === 'low_stock' ? 'bg-yellow-50' : ''}>
                        <TableCell className="font-medium">{item.productName}</TableCell>
                        <TableCell>{item.currentQuantity} {item.unit}</TableCell>
                        <TableCell className="text-green-600 font-medium">{item.availableQuantity}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={(item.currentQuantity / item.maxStock) * 100} className="w-16 h-2" />
                            <span className="text-xs">{Math.round((item.currentQuantity / item.maxStock) * 100)}%</span>
                          </div>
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
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="alerts" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">التنبيهات والإشعارات</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {alerts.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <CheckCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p>لا توجد تنبيهات حالياً</p>
                    </div>
                  ) : (
                    alerts.map((alert, index) => (
                      <div key={index} className={`flex items-center gap-3 p-3 rounded-lg ${
                        alert.type === 'urgent' ? 'bg-red-50' : alert.type === 'warning' ? 'bg-yellow-50' : 'bg-blue-50'
                      }`}>
                        {alert.type === 'urgent' ? <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" /> :
                         alert.type === 'warning' ? <AlertTriangle className="w-5 h-5 text-yellow-600 shrink-0" /> :
                         <Clock className="w-5 h-5 text-blue-600 shrink-0" />}
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm">{alert.title}</p>
                          <p className="text-xs text-muted-foreground">{alert.description}</p>
                        </div>
                        <Link to={alert.link}>
                          <Button size="sm" variant="outline" className="shrink-0">عرض</Button>
                        </Link>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
