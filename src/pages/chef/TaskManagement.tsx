
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { 
  ChefHat, 
  Clock, 
  Play, 
  CheckCircle, 
  AlertCircle,
  Package,
  Timer,
  Star
} from 'lucide-react';
import { aljoudiaStore, type Task } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

const TaskManagement = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [workNotes, setWorkNotes] = useState('');
  const { toast } = useToast();

  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  const currentChef = aljoudiaStore.getChefs().find(c => c.email === currentUser.email);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = () => {
    const allTasks = aljoudiaStore.getTasks();
    const chefTasks = allTasks.filter(task => task.chefId === currentChef?.id);
    setTasks(chefTasks);
  };

  const handleStartTask = (taskId: string) => {
    try {
      aljoudiaStore.updateTaskStatus(taskId, 'in_progress');
      
      // إضافة إشعار للإدارة
      aljoudiaStore.addNotification({
        userId: 'production',
        title: 'بدء تنفيذ مهمة',
        message: `تم بدء تنفيذ المهمة ${taskId} بواسطة ${currentChef?.name}`,
        type: 'info',
        isRead: false,
      });

      loadTasks();
      toast({
        title: "تم بدء المهمة",
        description: "تم بدء تنفيذ المهمة بنجاح"
      });
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء بدء المهمة",
        variant: "destructive"
      });
    }
  };

  const handleCompleteTask = (taskId: string) => {
    try {
      const notes = workNotes || 'تم إنجاز المهمة';
      aljoudiaStore.updateTaskStatus(taskId, 'completed', notes);
      
      // إضافة إشعار للإدارة
      aljoudiaStore.addNotification({
        userId: 'production',
        title: 'اكتمال مهمة',
        message: `تم إنجاز المهمة ${taskId} بواسطة ${currentChef?.name}`,
        type: 'success',
        isRead: false,
      });

      // تحديث إحصائيات الشيف
      if (currentChef) {
        aljoudiaStore.updateChef(currentChef.id, {
          completedOrders: currentChef.completedOrders + 1
        });
      }

      loadTasks();
      setIsDialogOpen(false);
      setWorkNotes('');
      toast({
        title: "تم إنجاز المهمة",
        description: "تم إنجاز المهمة وإرسال إشعار للإدارة"
      });
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء إنجاز المهمة",
        variant: "destructive"
      });
    }
  };

  const getStatusBadge = (status: string) => {
    const statusMap = {
      assigned: { label: 'مسندة', className: 'bg-blue-100 text-blue-800' },
      in_progress: { label: 'قيد التنفيذ', className: 'bg-yellow-100 text-yellow-800' },
      completed: { label: 'مكتملة', className: 'bg-green-100 text-green-800' },
      reviewed: { label: 'تمت المراجعة', className: 'bg-purple-100 text-purple-800' },
      cancelled: { label: 'ملغية', className: 'bg-red-100 text-red-800' }
    };
    return statusMap[status as keyof typeof statusMap] || statusMap.assigned;
  };

  const getPriorityBadge = (priority: string) => {
    const priorityMap = {
      high: { label: 'عالية', className: 'bg-red-100 text-red-800' },
      medium: { label: 'متوسطة', className: 'bg-yellow-100 text-yellow-800' },
      low: { label: 'منخفضة', className: 'bg-green-100 text-green-800' }
    };
    return priorityMap[priority as keyof typeof priorityMap] || priorityMap.medium;
  };

  const getTasksByStatus = (status: string) => {
    return tasks.filter(task => task.status === status);
  };

  const getTaskStats = () => {
    const assignedTasks = tasks.filter(t => t.status === 'assigned').length;
    const inProgressTasks = tasks.filter(t => t.status === 'in_progress').length;
    const completedTasks = tasks.filter(t => t.status === 'completed').length;
    const totalTasks = tasks.length;
    
    return { assignedTasks, inProgressTasks, completedTasks, totalTasks };
  };

  const stats = getTaskStats();

  return (
    <DashboardLayout title="إدارة المهام" subtitle="متابعة وتنفيذ المهام المسندة">
      <div className="space-y-6">
        {/* الإحصائيات السريعة */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي المهام</p>
                  <p className="text-2xl font-bold text-judia-primary">{stats.totalTasks}</p>
                </div>
                <ChefHat className="w-8 h-8 text-judia-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">مهام مسندة</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.assignedTasks}</p>
                </div>
                <AlertCircle className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">قيد التنفيذ</p>
                  <p className="text-2xl font-bold text-yellow-600">{stats.inProgressTasks}</p>
                </div>
                <Timer className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">مكتملة</p>
                  <p className="text-2xl font-bold text-green-600">{stats.completedTasks}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="assigned" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="assigned">مهام مسندة ({stats.assignedTasks})</TabsTrigger>
            <TabsTrigger value="in_progress">قيد التنفيذ ({stats.inProgressTasks})</TabsTrigger>
            <TabsTrigger value="completed">مكتملة ({stats.completedTasks})</TabsTrigger>
            <TabsTrigger value="all">جميع المهام</TabsTrigger>
          </TabsList>

          <TabsContent value="assigned" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  المهام المسندة - جاهزة للبدء
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">المهمة</TableHead>
                      <TableHead className="text-right">المنتج</TableHead>
                      <TableHead className="text-right">الكمية</TableHead>
                      <TableHead className="text-right">الأولوية</TableHead>
                      <TableHead className="text-right">تاريخ الاستحقاق</TableHead>
                      <TableHead className="text-center">الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {getTasksByStatus('assigned').map((task) => (
                      <TableRow key={task.id}>
                        <TableCell className="font-medium">{task.id}</TableCell>
                        <TableCell>{task.productName}</TableCell>
                        <TableCell className="font-medium">{task.quantity}</TableCell>
                        <TableCell>
                          <Badge className={getPriorityBadge(task.priority).className}>
                            {getPriorityBadge(task.priority).label}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-gray-500">
                          {new Date(task.dueDate).toLocaleDateString('ar-SA')}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2 justify-center">
                            <Button
                              size="sm"
                              onClick={() => handleStartTask(task.id)}
                              className="bg-blue-600 hover:bg-blue-700"
                            >
                              <Play className="w-4 h-4 ml-2" />
                              بدء التنفيذ
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                {getTasksByStatus('assigned').length === 0 && (
                  <div className="text-center py-12">
                    <AlertCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد مهام مسندة</h3>
                    <p className="text-gray-600">لا توجد مهام جديدة مسندة إليك حالياً</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="in_progress" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Timer className="w-5 h-5" />
                  المهام قيد التنفيذ
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">المهمة</TableHead>
                      <TableHead className="text-right">المنتج</TableHead>
                      <TableHead className="text-right">الكمية</TableHead>
                      <TableHead className="text-right">بدء التنفيذ</TableHead>
                      <TableHead className="text-right">الحالة</TableHead>
                      <TableHead className="text-center">الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {getTasksByStatus('in_progress').map((task) => (
                      <TableRow key={task.id}>
                        <TableCell className="font-medium">{task.id}</TableCell>
                        <TableCell>{task.productName}</TableCell>
                        <TableCell className="font-medium">{task.quantity}</TableCell>
                        <TableCell className="text-gray-500">
                          {task.startedAt ? new Date(task.startedAt).toLocaleDateString('ar-SA') : '-'}
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusBadge(task.status).className}>
                            {getStatusBadge(task.status).label}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2 justify-center">
                            <Dialog open={isDialogOpen && selectedTask?.id === task.id} 
                                    onOpenChange={(open) => {
                                      setIsDialogOpen(open);
                                      if (open) setSelectedTask(task);
                                    }}>
                              <DialogTrigger asChild>
                                <Button
                                  size="sm"
                                  className="bg-green-600 hover:bg-green-700"
                                >
                                  <CheckCircle className="w-4 h-4 ml-2" />
                                  إنجاز المهمة
                                </Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>إنجاز المهمة {task.id}</DialogTitle>
                                </DialogHeader>
                                
                                <div className="space-y-4">
                                  <div>
                                    <p className="text-sm font-medium text-gray-700 mb-2">
                                      تفاصيل المهمة:
                                    </p>
                                    <div className="bg-gray-50 p-3 rounded">
                                      <p><strong>المنتج:</strong> {task.productName}</p>
                                      <p><strong>الكمية:</strong> {task.quantity}</p>
                                      <p><strong>الأولوية:</strong> {getPriorityBadge(task.priority).label}</p>
                                    </div>
                                  </div>

                                  <div>
                                    <label className="text-sm font-medium text-gray-700 block mb-2">
                                      ملاحظات الإنجاز (اختياري)
                                    </label>
                                    <Textarea
                                      value={workNotes}
                                      onChange={(e) => setWorkNotes(e.target.value)}
                                      placeholder="أي ملاحظات حول عملية الإنتاج..."
                                      rows={3}
                                    />
                                  </div>

                                  <div className="flex gap-2 pt-4 border-t">
                                    <Button
                                      onClick={() => handleCompleteTask(task.id)}
                                      className="bg-green-600 hover:bg-green-700 flex-1"
                                    >
                                      <CheckCircle className="w-4 h-4 ml-2" />
                                      تأكيد الإنجاز
                                    </Button>
                                    <Button
                                      variant="outline"
                                      onClick={() => {
                                        setIsDialogOpen(false);
                                        setWorkNotes('');
                                      }}
                                    >
                                      إلغاء
                                    </Button>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                {getTasksByStatus('in_progress').length === 0 && (
                  <div className="text-center py-12">
                    <Timer className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد مهام قيد التنفيذ</h3>
                    <p className="text-gray-600">لا توجد مهام قيد التنفيذ حالياً</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  المهام المكتملة
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">المهمة</TableHead>
                      <TableHead className="text-right">المنتج</TableHead>
                      <TableHead className="text-right">الكمية</TableHead>
                      <TableHead className="text-right">تاريخ الإنجاز</TableHead>
                      <TableHead className="text-right">الحالة</TableHead>
                      <TableHead className="text-right">الملاحظات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {getTasksByStatus('completed').map((task) => (
                      <TableRow key={task.id}>
                        <TableCell className="font-medium">{task.id}</TableCell>
                        <TableCell>{task.productName}</TableCell>
                        <TableCell className="font-medium">{task.quantity}</TableCell>
                        <TableCell className="text-gray-500">
                          {task.completedAt ? new Date(task.completedAt).toLocaleDateString('ar-SA') : '-'}
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusBadge(task.status).className}>
                            {getStatusBadge(task.status).label}
                          </Badge>
                        </TableCell>
                        <TableCell className="max-w-xs truncate">
                          {task.notes || 'لا توجد ملاحظات'}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                {getTasksByStatus('completed').length === 0 && (
                  <div className="text-center py-12">
                    <CheckCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد مهام مكتملة</h3>
                    <p className="text-gray-600">لم تقم بإنجاز أي مهام بعد</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="all" className="space-y-4">
            <Card>
              <CardContent className="p-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">المهمة</TableHead>
                      <TableHead className="text-right">المنتج</TableHead>
                      <TableHead className="text-right">الكمية</TableHead>
                      <TableHead className="text-right">الأولوية</TableHead>
                      <TableHead className="text-right">الحالة</TableHead>
                      <TableHead className="text-right">تاريخ الاستحقاق</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {tasks.map((task) => (
                      <TableRow key={task.id}>
                        <TableCell className="font-medium">{task.id}</TableCell>
                        <TableCell>{task.productName}</TableCell>
                        <TableCell className="font-medium">{task.quantity}</TableCell>
                        <TableCell>
                          <Badge className={getPriorityBadge(task.priority).className}>
                            {getPriorityBadge(task.priority).label}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusBadge(task.status).className}>
                            {getStatusBadge(task.status).label}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-gray-500">
                          {new Date(task.dueDate).toLocaleDateString('ar-SA')}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default TaskManagement;
