import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Clock, Users, TrendingUp, CheckCircle, PlayCircle, Factory, 
  Package, AlertTriangle, ChefHat, Truck, BarChart3, RefreshCw,
  Plus, Eye, Settings
} from 'lucide-react';
import { usePermissions } from '@/hooks/usePermissions';
import { PermissionGuard } from '@/components/PermissionGuard';
import { useToast } from '@/hooks/use-toast';
import DashboardLayout from '@/components/DashboardLayout';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';

// بيانات محلية للعرض
import { initialDepartments } from '@/data/departments';
import { initialChefs } from '@/data/chefs';
import { initialFactoryInventory, initialProductionRequests } from '@/data/inventory';
// Products now come from Zustand store

export const ProductionDashboard = () => {
  const { canAccess } = usePermissions();
  const { toast } = useToast();
  const { language, dir } = useLanguage();
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');

  const departments = initialDepartments;
  const chefs = initialChefs;
  const inventory = initialFactoryInventory;
  const productionRequests = initialProductionRequests;

  const activeChefs = chefs.filter(c => c.status === 'active');
  const pendingRequests = productionRequests.filter(r => r.status === 'pending');
  const inProgressRequests = productionRequests.filter(r => r.status === 'in_progress');
  const lowStockItems = inventory.filter(i => i.status === 'low_stock' || i.status === 'out_of_stock');

  const handleAutoAssign = (requestId: string) => {
    toast({
      title: language === 'ar' ? 'تم التعيين' : 'Assigned',
      description: language === 'ar' ? 'تم توزيع المهمة تلقائياً' : 'Task has been auto-assigned',
    });
  };

  const stats = {
    pendingOrders: pendingRequests.length,
    inProgress: inProgressRequests.length,
    activeChefs: activeChefs.length,
    lowStock: lowStockItems.length,
    efficiency: 85,
  };

  return (
    <DashboardLayout 
      title={language === 'ar' ? 'إدارة الإنتاج' : 'Production Management'}
      subtitle={language === 'ar' ? 'مراقبة ومتابعة عمليات الإنتاج في جميع الأقسام' : 'Monitor and track production operations across all departments'}
    >
      <div className="space-y-6" dir={dir}>
        {/* روابط سريعة */}
        <div className="flex flex-wrap gap-2">
          <Link to="/admin/factory-inventory">
            <Button variant="outline" className="gap-2">
              <Package className="w-4 h-4" />
              {language === 'ar' ? 'مخزون المصنع' : 'Factory Inventory'}
            </Button>
          </Link>
          <Link to="/admin/production-review">
            <Button variant="outline" className="gap-2">
              <Eye className="w-4 h-4" />
              {language === 'ar' ? 'مراجعة الإنتاج' : 'Production Review'}
            </Button>
          </Link>
          <Link to="/admin/departments">
            <Button variant="outline" className="gap-2">
              <Settings className="w-4 h-4" />
              {language === 'ar' ? 'إدارة الأقسام' : 'Departments'}
            </Button>
          </Link>
          <Link to="/admin/chefs">
            <Button variant="outline" className="gap-2">
              <ChefHat className="w-4 h-4" />
              {language === 'ar' ? 'إدارة الشيفات' : 'Chefs'}
            </Button>
          </Link>
        </div>

        {/* إحصائيات سريعة */}
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-5">
          <Card className="bg-amber-50 border-amber-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Clock className="h-5 w-5 text-amber-600" />
                </div>
                <div className="text-left">
                  <p className="text-2xl font-bold text-amber-700">{stats.pendingOrders}</p>
                  <p className="text-xs text-amber-600">
                    {language === 'ar' ? 'طلبات معلقة' : 'Pending Orders'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <PlayCircle className="h-5 w-5 text-blue-600" />
                </div>
                <div className="text-left">
                  <p className="text-2xl font-bold text-blue-700">{stats.inProgress}</p>
                  <p className="text-xs text-blue-600">
                    {language === 'ar' ? 'قيد الإنتاج' : 'In Progress'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Users className="h-5 w-5 text-green-600" />
                </div>
                <div className="text-left">
                  <p className="text-2xl font-bold text-green-700">{stats.activeChefs}</p>
                  <p className="text-xs text-green-600">
                    {language === 'ar' ? 'شيفات نشطة' : 'Active Chefs'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-red-50 border-red-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                </div>
                <div className="text-left">
                  <p className="text-2xl font-bold text-red-700">{stats.lowStock}</p>
                  <p className="text-xs text-red-600">
                    {language === 'ar' ? 'مخزون منخفض' : 'Low Stock'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-purple-50 border-purple-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-purple-600" />
                </div>
                <div className="text-left">
                  <p className="text-2xl font-bold text-purple-700">{stats.efficiency}%</p>
                  <p className="text-xs text-purple-600">
                    {language === 'ar' ? 'كفاءة الإنتاج' : 'Efficiency'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* أدوات التحكم */}
        <div className="flex flex-wrap items-center gap-4">
          <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder={language === 'ar' ? 'اختر القسم' : 'Select Department'} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{language === 'ar' ? 'جميع الأقسام' : 'All Departments'}</SelectItem>
              {departments.map((dept) => (
                <SelectItem key={dept.id} value={dept.id}>
                  {language === 'ar' ? dept.name : dept.nameEn}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button variant="outline" className="gap-2">
            <RefreshCw className="w-4 h-4" />
            {language === 'ar' ? 'تحديث' : 'Refresh'}
          </Button>

          <PermissionGuard permission="production.assign_tasks">
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              {language === 'ar' ? 'طلب إنتاج جديد' : 'New Production Request'}
            </Button>
          </PermissionGuard>
        </div>

        <Tabs defaultValue="requests" className="space-y-4">
          <TabsList>
            <TabsTrigger value="requests" className="gap-2">
              <Package className="w-4 h-4" />
              {language === 'ar' ? 'طلبات الإنتاج' : 'Production Requests'}
              {pendingRequests.length > 0 && (
                <Badge className="bg-red-500 text-white text-xs">{pendingRequests.length}</Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="departments" className="gap-2">
              <Factory className="w-4 h-4" />
              {language === 'ar' ? 'الأقسام' : 'Departments'}
            </TabsTrigger>
            <TabsTrigger value="chefs" className="gap-2">
              <ChefHat className="w-4 h-4" />
              {language === 'ar' ? 'الشيفات' : 'Chefs'}
            </TabsTrigger>
            <TabsTrigger value="inventory" className="gap-2">
              <Package className="w-4 h-4" />
              {language === 'ar' ? 'المخزون' : 'Inventory'}
            </TabsTrigger>
          </TabsList>

          {/* طلبات الإنتاج */}
          <TabsContent value="requests" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>{language === 'ar' ? 'طلبات الإنتاج المعلقة' : 'Pending Production Requests'}</CardTitle>
                <CardDescription>
                  {language === 'ar' ? 'طلبات تحتاج للموافقة والتعيين' : 'Requests pending approval and assignment'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {productionRequests.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>{language === 'ar' ? 'لا توجد طلبات إنتاج' : 'No production requests'}</p>
                    </div>
                  ) : (
                    productionRequests.map((request) => (
                      <div key={request.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Package className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium">{request.productName}</span>
                              <Badge variant={request.priority === 'high' ? 'destructive' : request.priority === 'urgent' ? 'destructive' : 'secondary'}>
                                {request.priority === 'high' ? (language === 'ar' ? 'عالي' : 'High') :
                                 request.priority === 'urgent' ? (language === 'ar' ? 'عاجل' : 'Urgent') :
                                 request.priority === 'medium' ? (language === 'ar' ? 'متوسط' : 'Medium') :
                                 (language === 'ar' ? 'منخفض' : 'Low')}
                              </Badge>
                              <Badge variant="outline">
                                {request.status === 'pending' ? (language === 'ar' ? 'معلق' : 'Pending') :
                                 request.status === 'approved' ? (language === 'ar' ? 'موافق عليه' : 'Approved') :
                                 request.status === 'in_progress' ? (language === 'ar' ? 'قيد التنفيذ' : 'In Progress') :
                                 request.status === 'completed' ? (language === 'ar' ? 'مكتمل' : 'Completed') :
                                 (language === 'ar' ? 'مرفوض' : 'Rejected')}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {language === 'ar' ? 'الكمية:' : 'Qty:'} {request.requestedQuantity} {request.unit}
                              {' • '}
                              {language === 'ar' ? 'القسم:' : 'Dept:'} {request.departmentName}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {language === 'ar' ? 'السبب:' : 'Reason:'} {request.reason}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <PermissionGuard permission="production.assign_tasks">
                            <Button 
                              size="sm" 
                              onClick={() => handleAutoAssign(request.id)}
                              disabled={request.status !== 'pending'}
                            >
                              {language === 'ar' ? 'توزيع تلقائي' : 'Auto Assign'}
                            </Button>
                          </PermissionGuard>
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* الأقسام */}
          <TabsContent value="departments" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {departments
                .filter(dept => selectedDepartment === 'all' || dept.id === selectedDepartment)
                .map((dept) => {
                  const deptChefs = chefs.filter(c => c.departmentIds?.includes(dept.id));
                  const deptInventory = inventory.filter(i => i.departmentId === dept.id);
                  const deptRequests = productionRequests.filter(r => r.departmentId === dept.id);
                  
                  return (
                    <Card key={dept.id} className="hover:shadow-md transition-shadow">
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-base">
                            {language === 'ar' ? dept.name : dept.nameEn}
                          </CardTitle>
                          <Badge variant={dept.isActive ? 'default' : 'secondary'}>
                            {dept.isActive ? (language === 'ar' ? 'نشط' : 'Active') : (language === 'ar' ? 'غير نشط' : 'Inactive')}
                          </Badge>
                        </div>
                        <CardDescription>
                          {language === 'ar' ? dept.description : dept.descriptionEn}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">
                              {language === 'ar' ? 'الشيفات' : 'Chefs'}
                            </span>
                            <span className="font-bold">{deptChefs.length}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">
                              {language === 'ar' ? 'المنتجات' : 'Products'}
                            </span>
                            <span className="font-bold">{deptInventory.length}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">
                              {language === 'ar' ? 'طلبات معلقة' : 'Pending Requests'}
                            </span>
                            <span className="font-bold">{deptRequests.filter(r => r.status === 'pending').length}</span>
                          </div>
                          <div className="pt-2">
                            <div className="flex justify-between text-xs mb-1">
                              <span>{language === 'ar' ? 'نسبة الإنجاز' : 'Completion Rate'}</span>
                              <span>75%</span>
                            </div>
                            <Progress value={75} className="h-2" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
            </div>
          </TabsContent>

          {/* الشيفات */}
          <TabsContent value="chefs" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {chefs.map((chef) => (
                <Card key={chef.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <ChefHat className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-medium">{language === 'ar' ? chef.name : chef.nameEn}</h4>
                          <Badge variant={
                            chef.status === 'active' ? 'default' :
                            chef.status === 'busy' ? 'secondary' :
                            'outline'
                          }>
                            {chef.status === 'active' ? (language === 'ar' ? 'متاح' : 'Available') :
                             chef.status === 'busy' ? (language === 'ar' ? 'مشغول' : 'Busy') :
                             chef.status === 'on_leave' ? (language === 'ar' ? 'إجازة' : 'On Leave') :
                             (language === 'ar' ? 'غير متاح' : 'Inactive')}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {initialDepartments.find(d => chef.departmentIds?.includes(d.id))?.name || '-'}
                        </p>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="bg-muted/50 rounded p-2 text-center">
                            <p className="font-bold text-primary">{chef.stats.completedTasks}</p>
                            <p className="text-muted-foreground">{language === 'ar' ? 'مهمة' : 'Tasks'}</p>
                          </div>
                          <div className="bg-muted/50 rounded p-2 text-center">
                            <p className="font-bold text-primary">{chef.stats.avgRating}</p>
                            <p className="text-muted-foreground">{language === 'ar' ? 'تقييم' : 'Rating'}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* المخزون */}
          <TabsContent value="inventory" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{language === 'ar' ? 'مخزون المصنع' : 'Factory Inventory'}</CardTitle>
                    <CardDescription>
                      {language === 'ar' ? 'حالة المخزون الحالية' : 'Current inventory status'}
                    </CardDescription>
                  </div>
                  <Link to="/admin/factory-inventory">
                    <Button variant="outline" className="gap-2">
                      <Eye className="w-4 h-4" />
                      {language === 'ar' ? 'عرض الكل' : 'View All'}
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {inventory.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${
                          item.status === 'in_stock' ? 'bg-green-500' :
                          item.status === 'low_stock' ? 'bg-yellow-500' :
                          'bg-red-500'
                        }`} />
                        <div>
                          <p className="font-medium">{item.productName}</p>
                          <p className="text-sm text-muted-foreground">
                            {language === 'ar' ? 'الكود:' : 'Code:'} {item.productCode}
                          </p>
                        </div>
                      </div>
                      <div className="text-left">
                        <p className="font-bold">{item.currentQuantity} / {item.maxStock}</p>
                        <p className="text-xs text-muted-foreground">
                          {language === 'ar' ? `الحد الأدنى: ${item.minStock}` : `Min: ${item.minStock}`}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default ProductionDashboard;
