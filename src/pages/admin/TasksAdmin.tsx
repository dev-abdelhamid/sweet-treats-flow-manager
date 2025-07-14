
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Clock, User, PlayCircle, CheckCircle, AlertCircle, Search, Timer } from 'lucide-react';
import { taskService } from '@/services';
import { Task } from '@/store/aljoudiaStore';
import { toast } from 'sonner';

const TasksAdmin = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [metrics, setMetrics] = useState<any>({
    totalTasks: 0,
    pendingTasks: 0,
    inProgressTasks: 0,
    completedTasks: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTasksData();
  }, [selectedDepartment]);

  const loadTasksData = async () => {
    try {
      setLoading(true);
      const [tasksData, metricsData] = await Promise.all([
        taskService.getTasksForReview(selectedDepartment === 'all' ? undefined : selectedDepartment),
        taskService.getProductionMetrics()
      ]);
      
      setTasks(tasksData);
      setMetrics(metricsData);
    } catch (error) {
      toast.error('فشل في تحميل بيانات المهام');
      console.error('Error loading tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAssignTask = async (taskId: string, chefId: string) => {
    try {
      await taskService.assignTask({
        taskId,
        chefId,
        departmentId: selectedDepartment === 'all' ? 'dept-1' : selectedDepartment,
        estimatedDuration: 60,
        priority: 'medium'
      });
      await loadTasksData();
      toast.success('تم تكليف المهمة بنجاح');
    } catch (error) {
      toast.error('فشل في تكليف المهمة');
      console.error('Error assigning task:', error);
    }
  };

  const handleStartTask = async (taskId: string) => {
    try {
      const task = tasks.find(t => t.id === taskId);
      if (task?.chefId) {
        await taskService.startTask(taskId, task.chefId);
        await loadTasksData();
        toast.success('تم بدء المهمة');
      }
    } catch (error) {
      toast.error('فشل في بدء المهمة');
      console.error('Error starting task:', error);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusMap = {
      pending: { label: 'في الانتظار', className: 'bg-gray-100 text-gray-800' },
      assigned: { label: 'مكلفة', className: 'bg-blue-100 text-blue-800' },
      in_progress: { label: 'قيد التنفيذ', className: 'bg-yellow-100 text-yellow-800' },
      completed: { label: 'مكتملة', className: 'bg-green-100 text-green-800' },
      reviewed: { label: 'تم المراجعة', className: 'bg-purple-100 text-purple-800' },
      cancelled: { label: 'ملغية', className: 'bg-red-100 text-red-800' }
    };
    return statusMap[status as keyof typeof statusMap] || statusMap.pending;
  };

  const getPriorityBadge = (priority: string) => {
    const priorityMap = {
      high: { label: 'عالية', className: 'bg-red-500 text-white' },
      medium: { label: 'متوسطة', className: 'bg-orange-500 text-white' },
      low: { label: 'منخفضة', className: 'bg-gray-500 text-white' }
    };
    return priorityMap[priority as keyof typeof priorityMap] || priorityMap.medium;
  };

  const filteredTasks = tasks.filter(task =>
    task.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getTasksByStatus = (status: string) => {
    return tasks.filter(task => task.status === status);
  };

  const departments = [
    { id: 'all', name: 'جميع الأقسام' },
    { id: 'dept-1', name: 'قسم الكيك' },
    { id: 'dept-2', name: 'قسم الحلويات الشرقية' },
    { id: 'dept-3', name: 'قسم المعجنات' }
  ];

  const chefs = [
    { id: 'chef-1', name: 'محمد الأحمد' },
    { id: 'chef-2', name: 'أمينة الزهراني' },
    { id: 'chef-3', name: 'سالم الحربي' }
  ];

  return (
    <DashboardLayout title="إدارة المهام" subtitle="متابعة وإدارة مهام الإنتاج">
      <div className="space-y-6">
        {/* إحصائيات المهام */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي المهام</p>
                  <p className="text-2xl font-bold text-blue-600">{metrics.totalTasks}</p>
                </div>
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">في الانتظار</p>
                  <p className="text-2xl font-bold text-gray-600">{metrics.pendingTasks}</p>
                </div>
                <AlertCircle className="w-8 h-8 text-gray-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">قيد التنفيذ</p>
                  <p className="text-2xl font-bold text-yellow-600">{metrics.inProgressTasks}</p>
                </div>
                <PlayCircle className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">مكتملة</p>
                  <p className="text-2xl font-bold text-green-600">{metrics.completedTasks}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="all">جميع المهام</TabsTrigger>
            <TabsTrigger value="pending">في الانتظار</TabsTrigger>
            <TabsTrigger value="assigned">مكلفة</TabsTrigger>
            <TabsTrigger value="in_progress">قيد التنفيذ</TabsTrigger>
            <TabsTrigger value="completed">مكتملة</TabsTrigger>
            <TabsTrigger value="reviewed">تم المراجعة</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        placeholder="البحث في المهام..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pr-10"
                      />
                    </div>
                  </div>
                  
                  <select
                    value={selectedDepartment}
                    onChange={(e) => setSelectedDepartment(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {departments.map((dept) => (
                      <option key={dept.id} value={dept.id}>
                        {dept.name}
                      </option>
                    ))}
                  </select>
                </div>
              </CardHeader>
              
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>رقم المهمة</TableHead>
                      <TableHead>المنتج</TableHead>
                      <TableHead>الكمية</TableHead>
                      <TableHead>الشيف</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>الأولوية</TableHead>
                      <TableHead>موعد التسليم</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTasks.map((task) => (
                      <TableRow key={task.id}>
                        <TableCell className="font-medium">{task.id}</TableCell>
                        <TableCell>{task.productName}</TableCell>
                        <TableCell>{task.quantity}</TableCell>
                        <TableCell>
                          {task.chefId ? (
                            <div className="flex items-center gap-2">
                              <User className="w-4 h-4" />
                              {chefs.find(chef => chef.id === task.chefId)?.name || task.chefId}
                            </div>
                          ) : (
                            <span className="text-gray-500">غير مكلف</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusBadge(task.status).className}>
                            {getStatusBadge(task.status).label}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={getPriorityBadge(task.priority).className}>
                            {getPriorityBadge(task.priority).label}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {new Date(task.dueDate).toLocaleDateString('ar-SA')}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            {task.status === 'pending' && (
                              <select
                                onChange={(e) => handleAssignTask(task.id, e.target.value)}
                                className="px-2 py-1 text-xs border border-gray-300 rounded"
                              >
                                <option value="">تكليف شيف</option>
                                {chefs.map((chef) => (
                                  <option key={chef.id} value={chef.id}>
                                    {chef.name}
                                  </option>
                                ))}
                              </select>
                            )}
                            {task.status === 'assigned' && (
                              <Button 
                                size="sm" 
                                onClick={() => handleStartTask(task.id)}
                                className="bg-green-600 hover:bg-green-700"
                              >
                                <PlayCircle className="w-4 h-4" />
                              </Button>
                            )}
                            {task.status === 'in_progress' && (
                              <Badge className="bg-yellow-100 text-yellow-800">
                                <Timer className="w-3 h-3 ml-1" />
                                قيد التنفيذ
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                
                {filteredTasks.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <Clock className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>لا توجد مهام متطابقة مع البحث</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* باقي التبويبات */}
          {['pending', 'assigned', 'in_progress', 'completed', 'reviewed'].map(status => (
            <TabsContent key={status} value={status} className="space-y-4">
              <Card>
                <CardContent className="p-6">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>رقم المهمة</TableHead>
                        <TableHead>المنتج</TableHead>
                        <TableHead>الكمية</TableHead>
                        <TableHead>الشيف</TableHead>
                        <TableHead>موعد التسليم</TableHead>
                        <TableHead>الإجراءات</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {getTasksByStatus(status).map((task) => (
                        <TableRow key={task.id}>
                          <TableCell className="font-medium">{task.id}</TableCell>
                          <TableCell>{task.productName}</TableCell>
                          <TableCell>{task.quantity}</TableCell>
                          <TableCell>
                            {task.chefId ? (
                              chefs.find(chef => chef.id === task.chefId)?.name || task.chefId
                            ) : (
                              <span className="text-gray-500">غير مكلف</span>
                            )}
                          </TableCell>
                          <TableCell>
                            {new Date(task.dueDate).toLocaleDateString('ar-SA')}
                          </TableCell>
                          <TableCell>
                            <Button variant="outline" size="sm">
                              عرض التفاصيل
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  
                  {getTasksByStatus(status).length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <Clock className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p>لا توجد مهام في هذه الحالة</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default TasksAdmin;
