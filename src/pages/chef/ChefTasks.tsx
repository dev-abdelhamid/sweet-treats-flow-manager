
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { 
  Clock, 
  Play, 
  Pause, 
  CheckCircle, 
  AlertTriangle,
  Package,
  Timer,
  ChefHat,
  Calendar
} from 'lucide-react';
import { aljoudiaStore, type Task } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

const ChefTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [taskNotes, setTaskNotes] = useState<{[key: string]: string}>({});
  const { toast } = useToast();
  
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  const chefId = currentUser.id;

  useEffect(() => {
    loadTasks();
    const interval = setInterval(loadTasks, 5000);
    return () => clearInterval(interval);
  }, []);

  const loadTasks = () => {
    // جلب المهام المخصصة للشيف الحالي
    const allTasks = aljoudiaStore.getTasks();
    const chefTasks = allTasks.filter(task => task.assignedTo === chefId);
    setTasks(chefTasks);
  };

  const handleStartTask = (taskId: string) => {
    try {
      aljoudiaStore.updateTaskStatus(taskId, 'in_progress');
      
      // إضافة إشعار للإنتاج
      aljoudiaStore.addNotification({
        userId: 'technical',
        title: 'تم بدء تنفيذ مهمة',
        message: `بدأ الشيف في تنفيذ المهمة ${taskId}`,
        type: 'info',
        isRead: false
      });

      toast({
        title: "تم بدء المهمة",
        description: "تم تسجيل بداية العمل على المهمة"
      });

      loadTasks();
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء بدء المهمة",
        variant: "destructive"
      });
    }
  };

  const handlePauseTask = (taskId: string) => {
    try {
      aljoudiaStore.updateTaskStatus(taskId, 'assigned');
      
      toast({
        title: "تم إيقاف المهمة مؤقتاً",
        description: "يمكنك استكمال العمل لاحقاً"
      });

      loadTasks();
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء إيقاف المهمة",
        variant: "destructive"
      });
    }
  };

  const handleCompleteTask = (taskId: string) => {
    try {
      const notes = taskNotes[taskId] || '';
      
      aljoudiaStore.updateTask(taskId, {
        status: 'reviewed',
        notes: notes,
        completedAt: new Date().toISOString()
      });

      // إضافة إشعار للإنتاج
      aljoudiaStore.addNotification({
        userId: 'technical',
        title: 'تم إنجاز مهمة جديدة',
        message: `تم إنجاز المهمة ${taskId} وهي في انتظار المراجعة`,
        type: 'success',
        isRead: false
      });

      // تحديث حالة الطلب إذا تم إنجاز جميع مهامه
      const task = tasks.find(t => t.id === taskId);
      if (task) {
        const orderTasks = tasks.filter(t => t.orderId === task.orderId);
        const completedTasks = orderTasks.filter(t => t.status === 'reviewed' || t.id === taskId);
        
        if (completedTasks.length === orderTasks.length) {
          aljoudiaStore.updateOrderStatus(task.orderId, 'in_progress');
        }
      }

      toast({
        title: "تم إنجاز المهمة",
        description: "تم إرسال المهمة للمراجعة"
      });

      // إعادة تعيين الملاحظات
      setTaskNotes(prev => {
        const newNotes = { ...prev };
        delete newNotes[taskId];
        return newNotes;
      });

      loadTasks();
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
      assigned: { label: 'مخصصة', className: 'bg-blue-100 text-blue-800', icon: Clock },
      in_progress: { label: 'قيد التنفيذ', className: 'bg-purple-100 text-purple-800', icon: Play },
      reviewed: { label: 'مراجعة', className: 'bg-orange-100 text-orange-800', icon: CheckCircle },
      completed: { label: 'مكتملة', className: 'bg-green-100 text-green-800', icon: CheckCircle }
    };
    return statusMap[status as keyof typeof statusMap] || statusMap.assigned;
  };

  const getPriorityBadge = (priority: string) => {
    const priorityMap = {
      high: { label: 'عالية', className: 'bg-red-500 text-white' },
      medium: { label: 'متوسطة', className: 'bg-orange-500 text-white' },
      low: { label: 'منخفضة', className: 'bg-gray-500 text-white' }
    };
    return priorityMap[priority as keyof typeof priorityMap] || priorityMap.medium;
  };

  const getTasksByStatus = (status: string) => {
    return tasks.filter(task => task.status === status);
  };

  const stats = [
    {
      title: 'إجمالي المهام',
      value: tasks.length,
      icon: Package,
      color: 'blue'
    },
    {
      title: 'مهام جديدة',
      value: getTasksByStatus('assigned').length,
      icon: Clock,
      color: 'yellow'
    },
    {
      title: 'قيد التنفيذ',
      value: getTasksByStatus('in_progress').length,
      icon: Play,
      color: 'purple'
    },
    {
      title: 'مكتملة',
      value: getTasksByStatus('completed').length,
      icon: CheckCircle,
      color: 'green'
    }
  ];

  return (
    <DashboardLayout title="مهام الشيف" subtitle="إدارة وتنفيذ المهام المخصصة">
      <div className="space-y-6" dir="rtl">
        {/* الإحصائيات */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">{stat.title}</p>
                      <p className={`text-2xl font-bold text-${stat.color}-600`}>{stat.value}</p>
                    </div>
                    <Icon className={`w-8 h-8 text-${stat.color}-600`} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* قائمة المهام */}
        <div className="space-y-4">
          {tasks.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <ChefHat className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد مهام</h3>
                <p className="text-gray-600">لم يتم تخصيص أي مهام لك حتى الآن</p>
              </CardContent>
            </Card>
          ) : (
            tasks.map((task) => {
              const statusInfo = getStatusBadge(task.status);
              const priorityInfo = getPriorityBadge(task.priority);
              const StatusIcon = statusInfo.icon;
              const product = aljoudiaStore.getProducts().find(p => p.id === task.productId);
              
              return (
                <Card key={task.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <Package className="w-5 h-5 text-blue-600" />
                          {task.productName}
                        </CardTitle>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                          <span>الكمية: {task.quantity}</span>
                          <span>الطلب: {task.orderId}</span>
                          {task.dueDate && (
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {new Date(task.dueDate).toLocaleDateString('ar-SA')}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={priorityInfo.className}>
                          {priorityInfo.label}
                        </Badge>
                        <Badge className={statusInfo.className}>
                          <StatusIcon className="w-3 h-3 ml-1" />
                          {statusInfo.label}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="space-y-4">
                      {/* تفاصيل المنتج */}
                      {product && (
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <h4 className="font-medium mb-2">تفاصيل المنتج:</h4>
                          <div className="grid grid-cols-2 gap-2 text-sm">
                            <span><strong>الفئة:</strong> {product.category}</span>
                            <span><strong>الوحدة:</strong> {product.unit}</span>
                          </div>
                          {product.description && (
                            <p className="text-sm text-gray-600 mt-2">{product.description}</p>
                          )}
                        </div>
                      )}

                      {/* ملاحظات المهمة */}
                      {task.notes && (
                        <div className="p-3 bg-blue-50 rounded-lg">
                          <h4 className="font-medium mb-2 text-blue-800">ملاحظات المهمة:</h4>
                          <p className="text-sm text-blue-700">{task.notes}</p>
                        </div>
                      )}

                      {/* تقدم العمل */}
                      {task.status === 'in_progress' && (
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium">تقدم العمل</span>
                            <span className="text-sm text-gray-600">75%</span>
                          </div>
                          <Progress value={75} className="h-2" />
                        </div>
                      )}

                      {/* ملاحظات الشيف */}
                      {(task.status === 'in_progress' || task.status === 'assigned') && (
                        <div>
                          <label className="text-sm font-medium text-gray-700 mb-2 block">
                            ملاحظات حول التنفيذ:
                          </label>
                          <Textarea
                            placeholder="أضف ملاحظاتك حول تنفيذ المهمة..."
                            value={taskNotes[task.id] || ''}
                            onChange={(e) => setTaskNotes(prev => ({
                              ...prev,
                              [task.id]: e.target.value
                            }))}
                            rows={3}
                          />
                        </div>
                      )}

                      {/* الإجراءات */}
                      <div className="flex gap-2 pt-4 border-t">
                        {task.status === 'assigned' && (
                          <Button
                            onClick={() => handleStartTask(task.id)}
                            className="bg-purple-600 hover:bg-purple-700"
                          >
                            <Play className="w-4 h-4 ml-2" />
                            بدء التنفيذ
                          </Button>
                        )}

                        {task.status === 'in_progress' && (
                          <>
                            <Button
                              onClick={() => handlePauseTask(task.id)}
                              variant="outline"
                            >
                              <Pause className="w-4 h-4 ml-2" />
                              إيقاف مؤقت
                            </Button>
                            <Button
                              onClick={() => handleCompleteTask(task.id)}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              <CheckCircle className="w-4 h-4 ml-2" />
                              إنجاز المهمة
                            </Button>
                          </>
                        )}

                        {task.status === 'reviewed' && (
                          <div className="flex items-center gap-2 text-orange-600">
                            <Timer className="w-4 h-4" />
                            <span className="text-sm">في انتظار مراجعة الإنتاج</span>
                          </div>
                        )}

                        {task.status === 'completed' && (
                          <div className="flex items-center gap-2 text-green-600">
                            <CheckCircle className="w-4 h-4" />
                            <span className="text-sm">تم إنجاز المهمة بنجاح</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ChefTasks;
