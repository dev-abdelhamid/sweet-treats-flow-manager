import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { 
  Clock, 
  Play, 
  Pause, 
  CheckCircle, 
  Package,
  AlertTriangle
} from 'lucide-react';
import { aljoudiaStore, type Task } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

const TaskManagement = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [taskNotes, setTaskNotes] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = () => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const allTasks = aljoudiaStore.getTasks();
    const myTasks = allTasks.filter(task => task.assignedTo === currentUser.id);
    setTasks(myTasks);
  };

  const handleStartTask = (taskId: string) => {
    try {
      aljoudiaStore.updateTaskStatus(taskId, 'in_progress');
      
      toast({
        title: "تم بدء المهمة",
        description: "تم بدء تنفيذ المهمة بنجاح"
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

  const handleCompleteTask = (task: Task) => {
    try {
      aljoudiaStore.updateTaskStatus(task.id, 'completed');
      aljoudiaStore.updateTask(task.id, { notes: taskNotes });
      
      toast({
        title: "تم إكمال المهمة",
        description: "تم إكمال المهمة بنجاح"
      });
      
      setSelectedTask(null);
      setTaskNotes('');
      loadTasks();
      
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء إكمال المهمة",
        variant: "destructive"
      });
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('ar-SA');
  };

  return (
    <DashboardLayout title="إدارة المهام" subtitle="متابعة وتنفيذ المهام اليومية">
      <div className="space-y-6">
        {/* Task List */}
        <div className="space-y-4">
          {tasks.map((task) => (
            <Card key={task.id} className="border-blue-200 hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Package className="w-5 h-5 text-judia-primary" />
                      مهمة: {task.id}
                    </CardTitle>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                      <span>طلب: {task.orderId}</span>
                      {task.departmentId && <span>القسم: {task.departmentId}</span>}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {task.status === 'assigned' && (
                      <Badge className="bg-blue-100 text-blue-800">
                        <Clock className="w-3 h-3 ml-1" />
                        تم التكليف
                      </Badge>
                    )}
                    {task.status === 'in_progress' && (
                      <Badge className="bg-yellow-100 text-yellow-800">
                        <Play className="w-3 h-3 ml-1" />
                        قيد التنفيذ
                      </Badge>
                    )}
                    {task.status === 'completed' && (
                      <Badge className="bg-green-100 text-green-800">
                        <CheckCircle className="w-3 h-3 ml-1" />
                        مكتملة
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Product */}
                <div>
                  <h4 className="font-medium mb-2">المنتج:</h4>
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded">
                    <span className="font-medium">{task.productName}</span>
                    <span className="text-sm text-blue-700">
                      الكمية: {task.quantity}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  {task.status === 'assigned' && (
                    <Button 
                      onClick={() => handleStartTask(task.id)}
                      className="bg-yellow-600 hover:bg-yellow-700"
                    >
                      <Play className="w-4 h-4 ml-2" />
                      بدء المهمة
                    </Button>
                  )}
                  {task.status === 'in_progress' && (
                    <Button 
                      onClick={() => setSelectedTask(task)}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <CheckCircle className="w-4 h-4 ml-2" />
                      إكمال المهمة
                    </Button>
                  )}
                </div>

                {/* Timing Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                  {task.createdAt && (
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>تم التكليف: {new Date(task.createdAt).toLocaleDateString('ar-SA')}</span>
                    </div>
                  )}
                  {task.dueDate && (
                    <div className="flex items-center gap-1">
                      <AlertTriangle className="w-4 h-4" />
                      <span>موعد التسليم: {new Date(task.dueDate).toLocaleDateString('ar-SA')}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {tasks.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                لا توجد مهام مكلفة
              </h3>
              <p className="text-gray-600">
                جميع المهام تم إكمالها أو لا يوجد مهام مكلفة لك
              </p>
            </CardContent>
          </Card>
        )}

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
                    ملاحظات إضافية:
                  </label>
                  <Textarea
                    value={taskNotes}
                    onChange={(e) => setTaskNotes(e.target.value)}
                    placeholder="أضف ملاحظات حول المهمة..."
                    rows={4}
                  />
                </div>
                
                <div className="flex gap-2">
                  <Button 
                    onClick={() => handleCompleteTask(selectedTask)}
                    className="flex-1 bg-green-600 hover:bg-green-700"
                  >
                    <CheckCircle className="w-4 h-4 ml-2" />
                    إكمال المهمة
                  </Button>
                </div>
                
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setSelectedTask(null);
                    setTaskNotes('');
                  }}
                  className="w-full"
                >
                  إلغاء
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default TaskManagement;
