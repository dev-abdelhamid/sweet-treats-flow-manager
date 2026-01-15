import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Cake, Search, Eye, Clock, ChefHat, Calendar, 
  Phone, User, Package, CheckCircle, Truck, MapPin,
  AlertCircle, ArrowRight
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface CustomOrder {
  id: string;
  cakeType: string;
  cakeName: string;
  size: string;
  flavor: string;
  decorations: string[];
  cakeText: string;
  images: string[];
  customerName: string;
  customerPhone: string;
  deliveryDate: string;
  notes: string;
  priority: string;
  total: number;
  status: string;
  source: string;
  assignedChef?: string;
  productionProgress?: number;
  rejectionReason?: string;
  createdAt: string;
}

const CustomOrdersTracking = () => {
  const [orders, setOrders] = useState<CustomOrder[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<CustomOrder | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem('customOrders') || '[]');
    // Filter orders from this branch
    const branchOrders = savedOrders.filter((order: CustomOrder) => order.source === 'branch');
    setOrders(branchOrders);
  }, []);

  const getStatusInfo = (status: string) => {
    const info: Record<string, { label: string; color: string; icon: React.ElementType; step: number }> = {
      pending: { label: 'في انتظار الموافقة', color: 'bg-yellow-100 text-yellow-800', icon: Clock, step: 1 },
      approved: { label: 'تمت الموافقة', color: 'bg-blue-100 text-blue-800', icon: CheckCircle, step: 2 },
      rejected: { label: 'مرفوض', color: 'bg-red-100 text-red-800', icon: AlertCircle, step: 0 },
      in_production: { label: 'قيد الإنتاج', color: 'bg-purple-100 text-purple-800', icon: ChefHat, step: 3 },
      ready: { label: 'جاهز للتسليم', color: 'bg-green-100 text-green-800', icon: Package, step: 4 },
      delivered: { label: 'تم التسليم', color: 'bg-emerald-100 text-emerald-800', icon: Truck, step: 5 },
    };
    return info[status] || info.pending;
  };

  const getPriorityBadge = (priority: string) => {
    if (priority === 'vip') return <Badge className="bg-yellow-500 text-white">VIP</Badge>;
    if (priority === 'high') return <Badge className="bg-red-500 text-white">مستعجل</Badge>;
    return null;
  };

  const getDeliveryUrgency = (deliveryDate: string) => {
    const delivery = new Date(deliveryDate);
    const today = new Date();
    const diffDays = Math.ceil((delivery.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays <= 0) return { label: 'اليوم', color: 'text-red-600', urgent: true };
    if (diffDays === 1) return { label: 'غداً', color: 'text-orange-600', urgent: true };
    if (diffDays <= 3) return { label: `${diffDays} أيام`, color: 'text-yellow-600', urgent: false };
    return { label: `${diffDays} أيام`, color: 'text-green-600', urgent: false };
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.customerName.includes(searchQuery) || 
                         order.customerPhone.includes(searchQuery) ||
                         order.id.includes(searchQuery);
    const matchesTab = activeTab === 'all' || 
                      (activeTab === 'active' && !['delivered', 'rejected'].includes(order.status)) ||
                      (activeTab === 'completed' && order.status === 'delivered') ||
                      (activeTab === 'rejected' && order.status === 'rejected');
    return matchesSearch && matchesTab;
  });

  const steps = [
    { label: 'إنشاء الطلب', icon: Cake },
    { label: 'انتظار الموافقة', icon: Clock },
    { label: 'تمت الموافقة', icon: CheckCircle },
    { label: 'قيد الإنتاج', icon: ChefHat },
    { label: 'جاهز', icon: Package },
    { label: 'تم التسليم', icon: Truck },
  ];

  return (
    <DashboardLayout 
      title="تتبع الطلبات المخصصة" 
      subtitle="متابعة حالة الطلبات المخصصة المرسلة للمصنع"
    >
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-primary/10 to-transparent border-primary/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Cake className="w-8 h-8 text-primary" />
                <div>
                  <p className="text-2xl font-bold">{orders.length}</p>
                  <p className="text-sm text-muted-foreground">إجمالي الطلبات</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-yellow-500/10 to-transparent border-yellow-500/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Clock className="w-8 h-8 text-yellow-600" />
                <div>
                  <p className="text-2xl font-bold">{orders.filter(o => o.status === 'pending').length}</p>
                  <p className="text-sm text-muted-foreground">في الانتظار</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-purple-500/10 to-transparent border-purple-500/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <ChefHat className="w-8 h-8 text-purple-600" />
                <div>
                  <p className="text-2xl font-bold">{orders.filter(o => o.status === 'in_production').length}</p>
                  <p className="text-sm text-muted-foreground">قيد الإنتاج</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-green-500/10 to-transparent border-green-500/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Package className="w-8 h-8 text-green-600" />
                <div>
                  <p className="text-2xl font-bold">{orders.filter(o => o.status === 'ready').length}</p>
                  <p className="text-sm text-muted-foreground">جاهز للاستلام</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="بحث بالاسم أو رقم الطلب..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="ps-10"
          />
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="all">الكل ({orders.length})</TabsTrigger>
            <TabsTrigger value="active">قيد التنفيذ</TabsTrigger>
            <TabsTrigger value="completed">مكتمل</TabsTrigger>
            <TabsTrigger value="rejected">مرفوض</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-6">
            {filteredOrders.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <Cake className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-medium mb-2">لا توجد طلبات</h3>
                  <p className="text-muted-foreground">لا توجد طلبات في هذه الفئة</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {filteredOrders.map((order) => {
                  const statusInfo = getStatusInfo(order.status);
                  const urgency = getDeliveryUrgency(order.deliveryDate);
                  const StatusIcon = statusInfo.icon;

                  return (
                    <Card key={order.id} className="overflow-hidden">
                      <CardContent className="p-0">
                        <div className="flex flex-col lg:flex-row">
                          {/* Status Indicator */}
                          <div className={`w-full lg:w-2 ${statusInfo.color.replace('text-', 'bg-').split(' ')[0]}`} />
                          
                          <div className="flex-1 p-6">
                            <div className="flex flex-col lg:flex-row gap-4">
                              {/* Image */}
                              {order.images && order.images.length > 0 ? (
                                <img 
                                  src={order.images[0]} 
                                  alt={order.cakeName}
                                  className="w-24 h-24 rounded-lg object-cover"
                                />
                              ) : (
                                <div className="w-24 h-24 rounded-lg bg-muted flex items-center justify-center">
                                  <Cake className="w-10 h-10 text-muted-foreground" />
                                </div>
                              )}

                              {/* Details */}
                              <div className="flex-1">
                                <div className="flex flex-wrap items-center gap-2 mb-2">
                                  <span className="font-bold">{order.id}</span>
                                  <Badge className={statusInfo.color}>
                                    <StatusIcon className="w-3 h-3 me-1" />
                                    {statusInfo.label}
                                  </Badge>
                                  {getPriorityBadge(order.priority)}
                                </div>

                                <h3 className="font-semibold mb-1">{order.cakeName} - {order.size}</h3>
                                
                                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                                  <span className="flex items-center gap-1">
                                    <User className="w-4 h-4" />
                                    {order.customerName}
                                  </span>
                                  <span className={`flex items-center gap-1 font-medium ${urgency.color}`}>
                                    <Calendar className="w-4 h-4" />
                                    التسليم: {urgency.label}
                                  </span>
                                  <span className="font-bold text-primary">
                                    {order.total} ريال
                                  </span>
                                </div>

                                {/* Progress Steps */}
                                {order.status !== 'rejected' && (
                                  <div className="flex items-center gap-1 mt-4">
                                    {steps.map((step, index) => {
                                      const isComplete = index < statusInfo.step;
                                      const isCurrent = index === statusInfo.step;
                                      const StepIcon = step.icon;
                                      
                                      return (
                                        <React.Fragment key={index}>
                                          <div 
                                            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${
                                              isComplete ? 'bg-primary text-primary-foreground' :
                                              isCurrent ? 'bg-primary/20 text-primary border-2 border-primary' :
                                              'bg-muted text-muted-foreground'
                                            }`}
                                            title={step.label}
                                          >
                                            <StepIcon className="w-4 h-4" />
                                          </div>
                                          {index < steps.length - 1 && (
                                            <div className={`flex-1 h-1 max-w-8 ${
                                              isComplete ? 'bg-primary' : 'bg-muted'
                                            }`} />
                                          )}
                                        </React.Fragment>
                                      );
                                    })}
                                  </div>
                                )}

                                {/* Production Progress */}
                                {order.status === 'in_production' && order.productionProgress && (
                                  <div className="mt-3">
                                    <div className="flex items-center justify-between mb-1">
                                      <span className="text-xs text-muted-foreground">تقدم الإنتاج</span>
                                      <span className="text-xs font-medium">{order.productionProgress}%</span>
                                    </div>
                                    <Progress value={order.productionProgress} className="h-2" />
                                  </div>
                                )}

                                {/* Assigned Chef */}
                                {order.assignedChef && (
                                  <p className="mt-2 text-sm flex items-center gap-2 text-purple-600">
                                    <ChefHat className="w-4 h-4" />
                                    الشيف: {order.assignedChef}
                                  </p>
                                )}

                                {/* Rejection Reason */}
                                {order.status === 'rejected' && order.rejectionReason && (
                                  <div className="mt-3 p-3 bg-red-50 rounded-lg border border-red-200">
                                    <p className="text-sm text-red-600">
                                      <AlertCircle className="w-4 h-4 inline me-1" />
                                      سبب الرفض: {order.rejectionReason}
                                    </p>
                                  </div>
                                )}
                              </div>

                              {/* Actions */}
                              <div className="flex flex-col gap-2">
                                <Button
                                  variant="outline"
                                  onClick={() => {
                                    setSelectedOrder(order);
                                    setDetailsOpen(true);
                                  }}
                                >
                                  <Eye className="w-4 h-4 me-2" />
                                  التفاصيل
                                </Button>
                                {order.status === 'ready' && (
                                  <Button>
                                    <Truck className="w-4 h-4 me-2" />
                                    تأكيد الاستلام
                                  </Button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Details Dialog */}
      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>تفاصيل الطلب {selectedOrder?.id}</DialogTitle>
          </DialogHeader>
          
          {selectedOrder && (
            <div className="space-y-4">
              {selectedOrder.images && selectedOrder.images.length > 0 && (
                <div className="grid grid-cols-3 gap-2">
                  {selectedOrder.images.map((img, i) => (
                    <img key={i} src={img} alt="" className="rounded-lg object-cover aspect-square" />
                  ))}
                </div>
              )}
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><strong>النوع:</strong> {selectedOrder.cakeName}</div>
                <div><strong>الحجم:</strong> {selectedOrder.size}</div>
                <div><strong>النكهة:</strong> {selectedOrder.flavor}</div>
                <div><strong>السعر:</strong> {selectedOrder.total} ريال</div>
                <div><strong>العميل:</strong> {selectedOrder.customerName}</div>
                <div><strong>الهاتف:</strong> {selectedOrder.customerPhone}</div>
                <div><strong>تاريخ التسليم:</strong> {new Date(selectedOrder.deliveryDate).toLocaleDateString('ar-SA')}</div>
                <div><strong>الحالة:</strong> {getStatusInfo(selectedOrder.status).label}</div>
              </div>

              {selectedOrder.cakeText && (
                <div className="bg-muted p-3 rounded-lg">
                  <strong>النص على الكيك:</strong> "{selectedOrder.cakeText}"
                </div>
              )}

              {selectedOrder.notes && (
                <div>
                  <strong>ملاحظات:</strong>
                  <p className="mt-1">{selectedOrder.notes}</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default CustomOrdersTracking;
