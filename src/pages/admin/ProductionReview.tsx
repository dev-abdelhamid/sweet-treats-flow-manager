
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { 
  Factory, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Package,
  ChefHat,
  AlertTriangle
} from 'lucide-react';
import { useAljoudiaStore, type Task, type Order } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

const ProductionReview = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [reviewNotes, setReviewNotes] = useState('');
  const { toast } = useToast();

  const { getTasks, getOrders, updateTaskStatus, updateOrderStatus } = useAljoudiaStore();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const allTasks = getTasks();
    const completedTasks = allTasks.filter(task => task.status === 'completed');
    setTasks(completedTasks);
    
    const allOrders = getOrders();
    setOrders(allOrders);
  };

  const handleApproveTask = (task: Task) => {
    try {
      // Mark task as reviewed
      updateTaskStatus(task.id, 'reviewed', reviewNotes);
      
      // Check if all tasks for this order are completed and reviewed
      const orderTasks = tasks.filter(t => t.orderId === task.orderId);
      const allTasksReviewed = orderTasks.every(t => 
        t.id === task.id || t.status === 'reviewed'
      );
      
      if (allTasksReviewed) {
        // Update order status to ready for delivery
        updateOrderStatus(task.orderId, 'ready');
        
        toast({
          title: "تم اعتماد الإنتاج",
          description: `تم اعتماد الطلب ${task.orderId} وهو جاهز للتوصيل`
        });
      } else {
        toast({
          title: "تم اعتماد المهمة",
          description: `تم اعتماد المهمة ${task.id}`
        });
      }
      
      setSelectedTask(null);
      setReviewNotes('');
      loadData();
      
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء اعتماد المهمة",
        variant: "destructive"
      });
    }
  };

  const handleRejectTask = (task: Task) => {
    try {
      // Update task back to assigned status with rejection notes
      updateTaskStatus(task.id, 'assigned', `مرفوض: ${reviewNotes}`);
      
      toast({
        title: "تم رفض المهمة",
        description: `تم رفض المهمة ${task.id} وإعادتها للشيف`
      });
      
      setSelectedTask(null);
      setReviewNotes('');
      loadData();
      
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء رفض المهمة",
        variant: "destructive"
      });
    }
  };

  const getOrderDetails = (orderId: string) => {
    return orders.find(order => order.id === orderId);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('ar-SA');
  };

  return (
    <DashboardLayout title="مراجعة الإنتاج" subtitle="مراجعة واعتماد المهام المكتملة">
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border-orange-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-6 h-6 text-orange-600" />
                <div>
                  <p className="text-sm text-gray-600">في انتظار المراجعة</p>
                  <p className="text-2xl font-bold text-orange-600">{tasks.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-green-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-green-600" />
                <div>
                  <p className="text-sm text-gray-600">معتمدة اليوم</p>
                  <p className="text-2xl font-bold text-green-600">
                    {getTasks().filter(t => 
                      t.status === 'reviewed' && 
                      t.reviewedAt && new Date(t.reviewedAt).toDateString() === new Date().toDateString()
                    ).length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Factory className="w-6 h-6 text-blue-600" />
                <div>
                  <p className="text-sm text-gray-600">إجمالي الإنتاج</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {orders.filter(o => o.status === 'ready').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tasks List */}
        <div className="space-y-4">
          {tasks.map((task) => {
            const orderDetails = getOrderDetails(task.orderId);
            
            return (
              <Card key={task.id} className="border-orange-200 hover:shadow-md transition-shadow">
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
                        <span className="flex items-center gap-1">
                          <ChefHat className="w-4 h-4" />
                          شيف: {task.chefId}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Badge className="bg-orange-100 text-orange-800">
                        <Clock className="w-3 h-3 mr-1" />
                        في انتظار المراجعة
                      </Badge>
                      {orderDetails && orderDetails.priority && (
                        <Badge 
                          variant={orderDetails.priority === 'high' ? 'destructive' : 'secondary'}
                        >
                          {orderDetails.priority === 'high' ? 'عالية' : 
                           orderDetails.priority === 'medium' ? 'متوسطة' : 'منخفضة'}
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Products */}
                  <div>
                    <h4 className="font-medium mb-2">المنتجات المنجزة:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {task.products ? task.products.map((product, index) => (
                        <div key={index} className="flex justify-between items-center p-3 bg-green-50 rounded">
                          <span className="font-medium">{product.productName}</span>
                          <span className="text-sm text-green-700">
                            الكمية: {product.quantity}
                          </span>
                        </div>
                      )) : (
                        <div className="flex justify-between items-center p-3 bg-green-50 rounded">
                          <span className="font-medium">{task.productName}</span>
                          <span className="text-sm text-green-700">
                            الكمية: {task.quantity}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Timing Info */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                    {task.assignedAt && (
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>تم التكليف: {formatDate(task.assignedAt)}</span>
                      </div>
                    )}
                    {task.startedAt && (
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>تم البدء: {formatDate(task.startedAt)}</span>
                      </div>
                    )}
                    {task.completedAt && (
                      <div className="flex items-center gap-1">
                        <CheckCircle className="w-4 h-4" />
                        <span>تم الإكمال: {formatDate(task.completedAt)}</span>
                      </div>
                    )}
                  </div>

                  {/* Chef Notes */}
                  {task.notes && (
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm font-medium text-blue-800 mb-1">ملاحظات الشيف:</p>
                      <p className="text-sm text-blue-700">{task.notes}</p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button 
                      onClick={() => setSelectedTask(task)}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <CheckCircle className="w-4 h-4 ml-2" />
                      اعتماد الإنتاج
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => setSelectedTask(task)}
                      className="border-red-200 text-red-700 hover:bg-red-50"
                    >
                      <XCircle className="w-4 h-4 ml-2" />
                      رفض ومراجعة
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {tasks.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <Factory className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                لا توجد مهام للمراجعة
              </h3>
              <p className="text-gray-600">
                جميع المهام المكتملة تم مراجعتها واعتمادها
              </p>
            </CardContent>
          </Card>
        )}

        {/* Review Modal */}
        {selectedTask && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-md mx-4">
              <CardHeader>
                <CardTitle>مراجعة المهمة {selectedTask.id}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    ملاحظات المراجعة:
                  </label>
                  <Textarea
                    value={reviewNotes}
                    onChange={(e) => setReviewNotes(e.target.value)}
                    placeholder="أضف ملاحظات حول جودة الإنتاج..."
                    rows={4}
                  />
                </div>
                
                <div className="flex gap-2">
                  <Button 
                    onClick={() => handleApproveTask(selectedTask)}
                    className="flex-1 bg-green-600 hover:bg-green-700"
                  >
                    <CheckCircle className="w-4 h-4 ml-2" />
                    اعتماد
                  </Button>
                  <Button 
                    onClick={() => handleRejectTask(selectedTask)}
                    variant="outline"
                    className="flex-1 border-red-200 text-red-700 hover:bg-red-50"
                  >
                    <XCircle className="w-4 h-4 ml-2" />
                    رفض
                  </Button>
                </div>
                
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setSelectedTask(null);
                    setReviewNotes('');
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

export default ProductionReview;
