
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ChefHat, 
  Clock, 
  Play, 
  CheckCircle, 
  AlertCircle,
  Package,
  Timer
} from 'lucide-react';
import { aljoudiaStore, type Task } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

const ChefTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [notes, setNotes] = useState('');
  const { toast } = useToast();

  // Get current chef from localStorage
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  const chefId = currentUser.id || 'chef_001'; // Default for demo

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = () => {
    const allTasks = aljoudiaStore.getTasks();
    const myTasks = allTasks.filter(task => task.chefId === chefId);
    setTasks(myTasks);
  };

  const handleStartTask = (task: Task) => {
    try {
      aljoudiaStore.updateTaskStatus(task.id, 'in_progress');
      loadTasks();
      toast({
        title: "تم بدء المهمة",
        description: `تم بدء العمل على المهمة ${task.id}`
      });
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء بدء المهمة",
        variant: "destructive"
      });
    }
  };

  const handleCompleteTask = (task: Task) => {
    try {
      aljoudiaStore.updateTaskStatus(task.id, 'completed', notes);
      loadTasks();
      setNotes('');
      setSelectedTask(null);
      
      // Notify production management
      toast({
        title: "تم إكمال المهمة",
        description: `تم إكمال المهمة ${task.id} وإرسال إشعار للإنتاج`
      });
      
      // Here you would typically send a notification to production management
      console.log(`Task ${task.id} completed by chef ${chefId}`);
      
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء إكمال المهمة",
        variant: "destructive"
      });
    }
  };

  const getTasksByStatus = (status: Task['status']) => {
    return tasks.filter(task => task.status === status);
  };

  const getStatusBadge = (status: Task['status']) => {
    const statusConfig = {
      assigned: { label: 'مُسندة', className: 'bg-blue-100 text-blue-800' },
      in_progress: { label: 'قيد التنفيذ', className: 'bg-orange-100 text-orange-800' },
      completed: { label: 'مكتملة', className: 'bg-green-100 text-green-800' },
      reviewed: { label: 'تمت المراجعة', className: 'bg-purple-100 text-purple-800' }
    };
    return statusConfig[status];
  };

  const getPriorityBadge = (priority: Task['priority']) => {
    const priorityConfig = {
      low: { label: 'منخفضة', className: 'bg-gray-100 text-gray-800' },
      medium: { label: 'متوسطة', className: 'bg-yellow-100 text-yellow-800' },
      high: { label: 'عالية', className: 'bg-red-100 text-red-800' }
    };
    return priorityConfig[priority];
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('ar-SA');
  };

  const TaskCard = ({ task }: { task: Task }) => {
    const statusBadge = getStatusBadge(task.status);
    const priorityBadge = getPriorityBadge(task.priority);

    return (
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-lg flex items-center gap-2">
                <Package className="w-5 h-5 text-judia-primary" />
                {task.id}
              </CardTitle>
              <p className="text-sm text-gray-600 mt-1">
                طلب رقم: {task.orderId}
              </p>
            </div>
            <div className="flex gap-2">
              <Badge className={priorityBadge.className}>
                {priorityBadge.label}
              </Badge>
              <Badge className={statusBadge.className}>
                {statusBadge.label}
              </Badge>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Products */}
          <div>
            <h4 className="font-medium mb-2">المنتجات المطلوبة:</h4>
            <div className="space-y-2">
              {task.products.map((product, index) => (
                <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span className="font-medium">{product.productName}</span>
                  <span className="text-sm text-gray-600">الكمية: {product.quantity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Timing */}
          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>تم التكليف: {formatDate(task.assignedAt)}</span>
            </div>
            {task.startedAt && (
              <div className="flex items-center gap-1">
                <Timer className="w-4 h-4" />
                <span>تم البدء: {formatDate(task.startedAt)}</span>
              </div>
            )}
          </div>

          {/* Notes */}
          {task.notes && (
            <div className="p-3 bg-blue-50 rounded-lg">
              <p className="text-sm font-medium text-blue-800 mb-1">ملاحظات:</p>
              <p className="text-sm text-blue-700">{task.notes}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-2 pt-2">
            {task.status === 'assigned' && (
              <Button 
                onClick={() => handleStartTask(task)}
                className="flex-1 bg-judia-primary hover:bg-judia-primary/90"
              >
                <Play className="w-4 h-4 ml-2" />
                بدء العمل
              </Button>
            )}
            
            {task.status === 'in_progress' && (
              <Button 
                onClick={() => setSelectedTask(task)}
                className="flex-1 bg-green-600 hover:bg-green-700"
              >
                <CheckCircle className="w-4 h-4 ml-2" />
                إكمال المهمة
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <DashboardLayout title="مهام الشيف" subtitle="إدارة وتنفيذ المهام المسندة">
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-6 h-6 text-blue-600" />
                <div>
                  <p className="text-sm text-gray-600">مهام جديدة</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {getTasksByStatus('assigned').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Clock className="w-6 h-6 text-orange-600" />
                <div>
                  <p className="text-sm text-gray-600">قيد التنفيذ</p>
                  <p className="text-2xl font-bold text-orange-600">
                    {getTasksByStatus('in_progress').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-green-600" />
                <div>
                  <p className="text-sm text-gray-600">مكتملة</p>
                  <p className="text-2xl font-bold text-green-600">
                    {getTasksByStatus('completed').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <ChefHat className="w-6 h-6 text-purple-600" />
                <div>
                  <p className="text-sm text-gray-600">إجمالي المهام</p>
                  <p className="text-2xl font-bold text-purple-600">{tasks.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tasks Tabs */}
        <Tabs defaultValue="assigned" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="assigned">مهام جديدة ({getTasksByStatus('assigned').length})</TabsTrigger>
            <TabsTrigger value="in_progress">قيد التنفيذ ({getTasksByStatus('in_progress').length})</TabsTrigger>
            <TabsTrigger value="completed">مكتملة ({getTasksByStatus('completed').length})</TabsTrigger>
            <TabsTrigger value="reviewed">تمت المراجعة ({getTasksByStatus('reviewed').length})</TabsTrigger>
          </TabsList>

          {(['assigned', 'in_progress', 'completed', 'reviewed'] as const).map(status => (
            <TabsContent key={status} value={status} className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {getTasksByStatus(status).map(task => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
              
              {getTasksByStatus(status).length === 0 && (
                <Card>
                  <CardContent className="text-center py-12">
                    <ChefHat className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      لا توجد مهام في هذه الحالة
                    </h3>
                    <p className="text-gray-600">
                      {status === 'assigned' && 'لا توجد مهام جديدة مسندة إليك حالياً'}
                      {status === 'in_progress' && 'لا توجد مهام قيد التنفيذ حالياً'}
                      {status === 'completed' && 'لا توجد مهام مكتملة'}
                      {status === 'reviewed' && 'لا توجد مهام تمت مراجعتها'}
                    </p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          ))}
        </Tabs>

        {/* Complete Task Modal */}
        {selectedTask && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-md mx-4">
              <CardHeader>
                <CardTitle>إكمال المهمة {selectedTask.id}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    ملاحظات الإكمال (اختيارية):
                  </label>
                  <Textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="أضف أي ملاحظات حول إنجاز المهمة..."
                    rows={4}
                  />
                </div>
                
                <div className="flex gap-2">
                  <Button 
                    onClick={() => handleCompleteTask(selectedTask)}
                    className="flex-1 bg-green-600 hover:bg-green-700"
                  >
                    <CheckCircle className="w-4 h-4 ml-2" />
                    تأكيد الإكمال
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setSelectedTask(null);
                      setNotes('');
                    }}
                  >
                    إلغاء
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ChefTasks;
