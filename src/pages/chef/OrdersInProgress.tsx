
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Clock, 
  Play, 
  Pause, 
  CheckCircle, 
  AlertTriangle,
  Package,
  Timer
} from 'lucide-react';
import { aljoudiaStore, type Task } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

const OrdersInProgress = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [progress, setProgress] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    let intervalId: NodeJS.Timeout;

    if (isRunning && activeTask) {
      intervalId = setInterval(() => {
        setProgress((prevProgress) => {
          if (prevProgress < 100) {
            return prevProgress + 1;
          } else {
            clearInterval(intervalId);
            setIsRunning(false);
            return 100;
          }
        });
      }, 100);
    }

    return () => clearInterval(intervalId);
  }, [isRunning, activeTask]);

  const loadTasks = () => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const allTasks = aljoudiaStore.getTasks();
    const inProgressTasks = allTasks.filter(task => task.assignedTo === currentUser.id && task.status === 'in_progress');
    setTasks(inProgressTasks);
  };

  const handleStartTask = (task: Task) => {
    setActiveTask(task);
    setProgress(0);
    setIsRunning(true);
  };

  const handlePauseTask = () => {
    setIsRunning(false);
  };

  const handleCompleteTask = (task: Task) => {
    try {
      aljoudiaStore.updateTaskStatus(task.id, 'completed');
      
      toast({
        title: "تم إكمال المهمة",
        description: "تم إكمال المهمة بنجاح"
      });
      
      loadTasks();
      setActiveTask(null);
      setProgress(0);
      setIsRunning(false);
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء إكمال المهمة",
        variant: "destructive"
      });
    }
  };

  return (
    <DashboardLayout title="المهام قيد التنفيذ" subtitle="متابعة المهام الحالية وإكمالها">
      <div className="space-y-6">
        {tasks.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                لا توجد مهام قيد التنفيذ
              </h3>
              <p className="text-gray-600">
                جميع المهام المخصصة لك تم إكمالها أو لم تبدأ بعد
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {tasks.map((task) => (
              <Card key={task.id} className="border-blue-200">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Package className="w-5 h-5 text-judia-primary" />
                        مهمة: {task.id}
                      </CardTitle>
                      <p className="text-sm text-gray-600">
                        المنتج: {task.productName} (الطلب: {task.orderId})
                      </p>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800">
                      <Clock className="w-3 h-3 ml-1" />
                      قيد التنفيذ
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {activeTask?.id === task.id ? (
                    <>
                      <Progress value={progress} className="h-4" />
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-600">
                          التقدم: {progress}%
                        </p>
                        <div className="flex gap-2">
                          {!isRunning ? (
                            <Button onClick={() => handleStartTask(task)}>
                              <Play className="w-4 h-4 ml-2" />
                              إستمرار
                            </Button>
                          ) : (
                            <Button variant="secondary" onClick={handlePauseTask}>
                              <Pause className="w-4 h-4 ml-2" />
                              إيقاف مؤقت
                            </Button>
                          )}
                          <Button 
                            variant="destructive" 
                            onClick={() => handleCompleteTask(task)}
                          >
                            <CheckCircle className="w-4 h-4 ml-2" />
                            إكمال المهمة
                          </Button>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="flex justify-end">
                      <Button onClick={() => handleStartTask(task)}>
                        <Play className="w-4 h-4 ml-2" />
                        بدء المهمة
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default OrdersInProgress;
