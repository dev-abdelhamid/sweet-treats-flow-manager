import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertTriangle, Clock, Users, TrendingUp, CheckCircle, PlayCircle, Factory } from 'lucide-react';
import { usePermissions } from '@/hooks/usePermissions';
import { PermissionGuard } from '@/components/PermissionGuard';
import { workflowService } from '@/services/workflowService';
import { mockDatabase } from '@/database/mockDatabase';
import { useToast } from '@/hooks/use-toast';
import DashboardLayout from '@/components/DashboardLayout';

export const ProductionDashboard = () => {
  const { canAccess } = usePermissions();
  const { toast } = useToast();
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [orders, setOrders] = useState(mockDatabase.getAllOrders());
  const [tasks, setTasks] = useState(mockDatabase.getAllTasks());

  const handleAutoAssignTasks = async (orderId: string) => {
    try {
      await workflowService.smartTaskDistribution(orderId);
      toast({
        title: "تم التوزيع التلقائي",
        description: "تم توزيع المهام بنجاح",
      });
      setTasks(mockDatabase.getAllTasks());
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل في التوزيع التلقائي",
        variant: "destructive"
      });
    }
  };

  const departments = mockDatabase.getAllDepartments();
  const chefs = mockDatabase.getAllChefs();
  const pendingOrders = orders.filter(o => o.status === 'pending');
  const inProgressTasks = tasks.filter(t => t.status === 'in_progress');

  if (!canAccess.productionDashboard()) {
    return <div>ليس لديك صلاحية للوصول إلى لوحة الإنتاج</div>;
  }

  return (
    <DashboardLayout 
      title="إدارة الإنتاج" 
      subtitle="مراقبة ومتابعة عمليات الإنتاج في جميع الأقسام"
    >
      <div className="space-y-6">
        {/* إحصائيات سريعة */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">الطلبات المعلقة</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingOrders.length}</div>
              <p className="text-xs text-muted-foreground">تحتاج مراجعة</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">قيد الإنتاج</CardTitle>
              <PlayCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{inProgressTasks.length}</div>
              <p className="text-xs text-muted-foreground">مهمة نشطة</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">الشيفات النشطة</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{chefs.filter(c => c.status === 'active').length}</div>
              <p className="text-xs text-muted-foreground">من إجمالي {chefs.length}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">كفاءة الإنتاج</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">85%</div>
              <p className="text-xs text-muted-foreground">معدل الكفاءة العام</p>
            </CardContent>
          </Card>
        </div>

        {/* أدوات التحكم */}
        <div className="flex items-center gap-4">
          <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="اختر القسم" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">جميع الأقسام</SelectItem>
              {departments.map((dept) => (
                <SelectItem key={dept.id} value={dept.id}>
                  {dept.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <PermissionGuard permission="production.assign_tasks">
            <Button variant="outline">
              إعادة توزيع المهام
            </Button>
          </PermissionGuard>
        </div>

        {/* الطلبات المعلقة */}
        <Card>
          <CardHeader>
            <CardTitle>الطلبات المعلقة للمراجعة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingOrders.slice(0, 5).map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">طلب #{order.id.slice(-6)}</span>
                      <Badge variant={order.priority === 'high' ? 'destructive' : 'secondary'}>
                        {order.priority || 'عادي'}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{order.branchName}</p>
                    <p className="text-xs text-muted-foreground">
                      {order.products.length} منتج - {order.totalAmount} ر.س
                    </p>
                  </div>
                  
                  <PermissionGuard permission="production.assign_tasks">
                    <Button 
                      size="sm" 
                      onClick={() => handleAutoAssignTasks(order.id)}
                    >
                      توزيع تلقائي
                    </Button>
                  </PermissionGuard>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* إحصائيات الأقسام */}
        <div className="grid gap-4 md:grid-cols-3">
          {departments.map((dept) => {
            const deptTasks = tasks.filter(t => t.departmentId === dept.id);
            const deptChefs = chefs.filter(c => c.departmentId === dept.id);
            return (
              <Card key={dept.id}>
                <CardHeader>
                  <CardTitle className="text-base">{dept.name}</CardTitle>
                  <CardDescription>{dept.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">المهام النشطة</span>
                      <span className="font-bold">{deptTasks.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">الشيفات</span>
                      <span className="font-bold">{deptChefs.length}</span>
                    </div>
                    <Progress 
                      value={Math.min((deptTasks.length / 10) * 100, 100)} 
                      className="mt-2"
                    />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ProductionDashboard;