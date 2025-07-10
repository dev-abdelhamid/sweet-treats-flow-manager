
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { 
  Clock, 
  CheckCircle, 
  PlayCircle, 
  PauseCircle,
  ChefHat,
  Building2
} from 'lucide-react';
import { useAljoudiaStore } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

const OrdersInProgress = () => {
  const [tasks, setTasks] = useState<any[]>([]);
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [workNotes, setWorkNotes] = useState('');
  const { toast } = useToast();

  const store = useAljoudiaStore();
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  const currentChef = store.chefs.find(c => c.email === currentUser.email);

  useEffect(() => {
    loadInProgressTasks();
  }, []);

  const loadInProgressTasks = () => {
    const allTasks = store.tasks;
    const chefTasks = allTasks.filter(task => 
      task.chefId === currentChef?.id && 
      (task.status === 'in_progress' || task.status === 'assigned')
    );
    setTasks(chefTasks);
  };

  const handlePauseTask = (taskId: string) => {
    try {
      store.updateTaskStatus(taskId, 'pending', 'تم إيقاف المهمة مؤقتاً');
      
      // إضافة إشعار للإدارة
      store.addNotification({
        userId: 'production',
        title: 'تم إيقاف مهمة مؤقتاً',
        message: `تم إيقاف المهمة ${taskId} مؤقتاً بواسطة ${currentChef?.name}`,
        type: 'warning',
        isRead: false,
      });

      loadInProgressTasks();
      toast({
        title: "تم إيقاف المهمة",
        description: "تم إيقاف المهمة مؤقتاً"
      });
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء إيقاف المهمة",
        variant: "destructive"
      });
    }
  };

  const handleResumeTask = (taskId: string) => {
    try {
      store.updateTaskStatus(taskId, 'in_progress', 'تم استئناف العمل');
      
      // إضافة إشعار للإدارة
      store.addNotification({
        userId: 'production',
        title: 'تم استئناف مهمة',
        message: `تم استئناف المهمة ${taskId} بواسطة ${currentChef?.name}`,
        type: 'info',
        isRead: false,
      });

      loadInProgressTasks();
      toast({
        title: "تم استئناف المهمة",
        description: "تم استئناف العمل في المهمة"
      });
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء استئناف المهمة",
        variant: "destructive"
      });
    }
  };

  const handleCompleteTask = (taskId: string) => {
    try {
      const notes = workNotes || 'تم إنجاز المهمة بنجاح';
      store.updateTaskStatus(taskId, 'completed', notes);
      
      // إضافة إشعار للإدارة
      store.addNotification({
        userId: 'production',
        title: 'اكتمال مهمة',
        message: `تم إنجاز المهمة ${taskId} بواسطة ${currentChef?.name}`,
        type: 'success',
        isRead: false,
      });

      // تحديث إحصائيات الشيف
      if (currentChef) {
        store.updateChef(currentChef.id, {
          completedOrders: currentChef.completedOrders + 1
        });
      }

      // تحديث حالة الطلب المرتبط
      const task = store.tasks.find(t => t.id === taskId);
      if (task) {
        const relatedTasks = store.tasks.filter(t => t.orderId === task.orderId);
        const allCompleted = relatedTasks.every(t => t.id === taskId || t.status === 'completed');
        
        if (allCompleted) {
          store.updateOrderStatus(task.orderId, 'completed');
          
          // إشعار إضافي للإدارة بإكمال الطلب
          store.addNotification({
            userId: 'production',
            title: 'اكتمال طلب',
            message: `تم إنجاز جميع مهام الطلب ${task.orderId}`,
            type: 'success',
            isRead: false,
          });
        }
      }

      loadInProgressTasks();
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

  const handleUpdateProgress = (taskId: string) => {
    try {
      // محاكاة تحديث التقدم
      const task = tasks.find(t => t.id === taskId);
      if (task) {
        const currentProgress = task.progress || 0;
        const newProgress = Math.min(currentProgress + 25, 100);
        
        // تحديث في البيانات المحلية
        const updatedTasks = tasks.map(t => 
          t.id === taskId ? { ...t, progress: newProgress } : t
        );
        setTasks(updatedTasks);

        store.updateTask(taskId, { notes: `تقدم المهمة: ${newProgress}%` });

        toast({
          title: "تم تحديث التقدم",
          description: `تقدم المهمة: ${newProgress}%`
        });
      }
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء تحديث التقدم",
        variant: "destructive"
      });
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'in_progress':
        return { label: 'قيد التنفيذ', className: 'bg-yellow-100 text-yellow-800' };
      case 'assigned':
        return { label: 'مسندة', className: 'bg-blue-100 text-blue-800' };
      case 'pending':
        return { label: 'متوقف مؤقتاً', className: 'bg-red-100 text-red-800' };
      default:
        return { label: status, className: 'bg-gray-100 text-gray-800' };
    }
  };

  // تحويل المهام إلى تنسيق يشبه الطلبات للعرض
  const formattedOrders = tasks.map(task => ({
    id: task.id,
    orderId: task.orderId,
    branch: store.branches.find(b => {
      const order = store.orders.find(o => o.id === task.orderId);
      return b.id === order?.branchId;
    })?.name || 'غير محدد',
    products: [{
      name: task.productName,
      quantity: task.quantity,
      progress: task.progress || Math.floor(Math.random() * 100)
    }],
    startTime: task.startedAt ? new Date(task.startedAt).toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }) : 'غير محدد',
    estimatedCompletion: new Date(task.dueDate).toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }),
    currentTime: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }),
    status: task.status === 'in_progress' ? 'active' : 'paused',
    notes: task.notes || 'لا توجد ملاحظات'
  }));

  const calculateOverallProgress = (products: any[]) => {
    const totalProgress = products.reduce((sum, product) => sum + product.progress, 0);
    return Math.round(totalProgress / products.length);
  };

  const stats = {
    active: formattedOrders.filter(o => o.status === 'active').length,
    paused: formattedOrders.filter(o => o.status === 'paused').length,
    averageProgress: formattedOrders.length > 0 ? 
      Math.round(formattedOrders.reduce((sum, order) => sum + calculateOverallProgress(order.products), 0) / formattedOrders.length) : 0,
    estimatedTime: '2.5 ساعة'
  };

  return (
    <DashboardLayout 
      title="الطلبات قيد التنفيذ" 
      subtitle="متابعة تقدم الطلبات الحالية"
    >
      <div className="space-y-6">
        {/* إحصائيات سريعة */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-green-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-green-700">
                طلبات نشطة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-800">{stats.active}</div>
            </CardContent>
          </Card>
          
          <Card className="border-yellow-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-yellow-700">
                متوقفة مؤقتاً
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-800">{stats.paused}</div>
            </CardContent>
          </Card>
          
          <Card className="border-blue-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">
                متوسط التقدم
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-800">{stats.averageProgress}%</div>
            </CardContent>
          </Card>
          
          <Card className="border-purple-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-purple-700">
                وقت متبقي متوقع
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-800">{stats.estimatedTime}</div>
            </CardContent>
          </Card>
        </div>

        {/* قائمة الطلبات قيد التنفيذ */}
        <div className="space-y-4">
          {formattedOrders.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <ChefHat className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد طلبات قيد التنفيذ</h3>
                <p className="text-gray-600">لا توجد طلبات مسندة إليك حالياً</p>
              </CardContent>
            </Card>
          ) : (
            formattedOrders.map((order, index) => {
              const statusBadge = getStatusBadge(order.status === 'active' ? 'in_progress' : 'pending');
              const overallProgress = calculateOverallProgress(order.products);
              const task = tasks[index];
              
              return (
                <Card key={order.id} className="border-orange-200">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <ChefHat className="w-5 h-5 text-orange-600" />
                          {order.orderId}
                        </CardTitle>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Building2 className="w-4 h-4" />
                            {order.branch}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            بدأ: {order.startTime}
                          </span>
                          <span>متوقع الانتهاء: {order.estimatedCompletion}</span>
                        </div>
                      </div>
                      <Badge className={statusBadge.className}>
                        {statusBadge.label}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* التقدم الإجمالي */}
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium">التقدم الإجمالي</span>
                          <span className="text-sm font-bold">{overallProgress}%</span>
                        </div>
                        <Progress value={overallProgress} className="h-2" />
                      </div>

                      {/* تفاصيل المنتجات */}
                      <div>
                        <h4 className="font-medium mb-2">تقدم المنتجات:</h4>
                        <div className="space-y-3">
                          {order.products.map((product, productIndex) => (
                            <div key={productIndex} className="p-3 bg-orange-50 rounded-lg">
                              <div className="flex justify-between items-center mb-2">
                                <span className="font-medium">{product.name}</span>
                                <div className="text-sm text-gray-600">
                                  الكمية: {product.quantity}
                                </div>
                              </div>
                              <div className="flex justify-between items-center mb-1">
                                <span className="text-sm">التقدم</span>
                                <span className="text-sm font-bold">{product.progress}%</span>
                              </div>
                              <Progress value={product.progress} className="h-1" />
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* ملاحظات */}
                      {order.notes && (
                        <div className="p-3 bg-blue-50 rounded-lg">
                          <p className="text-sm font-medium text-blue-800 mb-1">ملاحظات:</p>
                          <p className="text-sm text-blue-700">{order.notes}</p>
                        </div>
                      )}

                      {/* أزرار التحكم */}
                      <div className="flex gap-2 pt-3 border-t">
                        {order.status === 'active' ? (
                          <>
                            <Button 
                              variant="outline"
                              size="sm"
                              className="border-yellow-200 text-yellow-700 hover:bg-yellow-50"
                              onClick={() => handlePauseTask(task.id)}
                            >
                              <PauseCircle className="w-4 h-4 mr-2" />
                              إيقاف مؤقت
                            </Button>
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
                                  <CheckCircle className="w-4 h-4 mr-2" />
                                  إنهاء الطلب
                                </Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>إنهاء المهمة {task.id}</DialogTitle>
                                </DialogHeader>
                                
                                <div className="space-y-4">
                                  <div className="bg-gray-50 p-3 rounded">
                                    <p><strong>المنتج:</strong> {task.productName}</p>
                                    <p><strong>الكمية:</strong> {task.quantity}</p>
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
                                      <CheckCircle className="w-4 h-4 mr-2" />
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
                          </>
                        ) : (
                          <Button 
                            size="sm"
                            className="bg-green-600 hover:bg-green-700"
                            onClick={() => handleResumeTask(task.id)}
                          >
                            <PlayCircle className="w-4 h-4 mr-2" />
                            استئناف العمل
                          </Button>
                        )}
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleUpdateProgress(task.id)}
                        >
                          تحديث التقدم
                        </Button>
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

export default OrdersInProgress;
