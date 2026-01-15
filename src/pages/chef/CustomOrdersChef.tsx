import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Cake, Search, Eye, CheckCircle, Clock, 
  ChefHat, Calendar, Phone, User, Play, Pause,
  Image as ImageIcon, Package, AlertCircle
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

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
  productionNotes?: string;
  productionProgress?: number;
  startedAt?: string;
  createdAt: string;
}

const CustomOrdersChef = () => {
  const { toast } = useToast();
  const [orders, setOrders] = useState<CustomOrder[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('in_production');
  const [selectedOrder, setSelectedOrder] = useState<CustomOrder | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [updateNotes, setUpdateNotes] = useState('');

  const currentChef = 'الشيف أحمد'; // This would come from auth context

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem('customOrders') || '[]');
    // Filter orders assigned to current chef
    const chefOrders = savedOrders.filter((order: CustomOrder) => 
      order.assignedChef === currentChef || order.status === 'in_production'
    );
    setOrders(chefOrders);
  }, []);

  const saveOrders = (updatedOrders: CustomOrder[]) => {
    // Get all orders and update only the ones we modified
    const allOrders = JSON.parse(localStorage.getItem('customOrders') || '[]');
    const updatedAllOrders = allOrders.map((order: CustomOrder) => {
      const updated = updatedOrders.find(o => o.id === order.id);
      return updated || order;
    });
    localStorage.setItem('customOrders', JSON.stringify(updatedAllOrders));
    setOrders(updatedOrders);
  };

  const handleStartProduction = (orderId: string) => {
    const updatedOrders = orders.map(order => 
      order.id === orderId 
        ? { 
            ...order, 
            status: 'in_production',
            startedAt: new Date().toISOString(),
            productionProgress: 10
          }
        : order
    );
    saveOrders(updatedOrders);
    toast({ title: 'بدأ الإنتاج!', description: 'تم بدء العمل على الطلب' });
  };

  const handleUpdateProgress = (orderId: string, progress: number) => {
    const updatedOrders = orders.map(order => 
      order.id === orderId 
        ? { ...order, productionProgress: progress }
        : order
    );
    saveOrders(updatedOrders);
    toast({ title: 'تم تحديث التقدم', description: `التقدم الحالي: ${progress}%` });
  };

  const handleMarkComplete = (orderId: string) => {
    const updatedOrders = orders.map(order => 
      order.id === orderId 
        ? { ...order, status: 'ready', productionProgress: 100 }
        : order
    );
    saveOrders(updatedOrders);
    toast({ 
      title: 'الطلب جاهز!', 
      description: 'تم إكمال الطلب وهو جاهز للتسليم' 
    });
    setDetailsOpen(false);
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      approved: 'bg-blue-100 text-blue-800',
      in_production: 'bg-purple-100 text-purple-800',
      ready: 'bg-green-100 text-green-800',
    };
    const labels: Record<string, string> = {
      approved: 'جاهز للبدء',
      in_production: 'قيد الإنتاج',
      ready: 'مكتمل',
    };
    return <Badge className={styles[status] || 'bg-gray-100'}>{labels[status] || status}</Badge>;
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
    
    if (diffDays <= 1) return { label: 'اليوم/غداً', color: 'text-red-600' };
    if (diffDays <= 3) return { label: `${diffDays} أيام`, color: 'text-orange-600' };
    return { label: `${diffDays} أيام`, color: 'text-green-600' };
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.customerName.includes(searchQuery) || 
                         order.id.includes(searchQuery);
    const matchesTab = activeTab === 'all' || order.status === activeTab;
    return matchesSearch && matchesTab;
  });

  const stats = [
    { 
      label: 'جاهز للبدء', 
      value: orders.filter(o => o.status === 'approved').length, 
      icon: Clock, 
      color: 'bg-blue-50 text-blue-600' 
    },
    { 
      label: 'قيد الإنتاج', 
      value: orders.filter(o => o.status === 'in_production').length, 
      icon: ChefHat, 
      color: 'bg-purple-50 text-purple-600' 
    },
    { 
      label: 'مكتمل اليوم', 
      value: orders.filter(o => o.status === 'ready').length, 
      icon: CheckCircle, 
      color: 'bg-green-50 text-green-600' 
    },
    { 
      label: 'مستعجل', 
      value: orders.filter(o => o.priority === 'high' || o.priority === 'vip').length, 
      icon: AlertCircle, 
      color: 'bg-red-50 text-red-600' 
    },
  ];

  return (
    <DashboardLayout 
      title="الطلبات المخصصة - الشيف" 
      subtitle={`مرحباً ${currentChef}، هذه طلباتك المخصصة`}
    >
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-4 flex items-center gap-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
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
            <TabsTrigger value="approved">جاهز للبدء</TabsTrigger>
            <TabsTrigger value="in_production">قيد الإنتاج</TabsTrigger>
            <TabsTrigger value="ready">مكتمل</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-6">
            {filteredOrders.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <ChefHat className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-medium mb-2">لا توجد طلبات</h3>
                  <p className="text-muted-foreground">لا توجد طلبات في هذه الفئة</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {filteredOrders.map((order) => {
                  const urgency = getDeliveryUrgency(order.deliveryDate);
                  
                  return (
                    <Card key={order.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex flex-col lg:flex-row gap-4">
                          {/* Image */}
                          {order.images && order.images.length > 0 ? (
                            <img 
                              src={order.images[0]} 
                              alt={order.cakeName}
                              className="w-28 h-28 rounded-lg object-cover border-2 border-primary/20"
                            />
                          ) : (
                            <div className="w-28 h-28 rounded-lg bg-muted flex items-center justify-center">
                              <Cake className="w-10 h-10 text-muted-foreground" />
                            </div>
                          )}

                          {/* Details */}
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                              <span className="font-bold text-lg">{order.id}</span>
                              {getStatusBadge(order.status)}
                              {getPriorityBadge(order.priority)}
                            </div>

                            <h3 className="font-semibold text-lg mb-1">{order.cakeName}</h3>
                            <p className="text-muted-foreground mb-2">
                              {order.size} • {order.flavor}
                            </p>

                            <div className="flex flex-wrap gap-4 text-sm mb-3">
                              <div className="flex items-center gap-2">
                                <User className="w-4 h-4 text-primary" />
                                {order.customerName}
                              </div>
                              <div className={`flex items-center gap-2 font-medium ${urgency.color}`}>
                                <Calendar className="w-4 h-4" />
                                التسليم: {urgency.label}
                              </div>
                            </div>

                            {order.cakeText && (
                              <p className="text-sm bg-muted px-3 py-1 rounded-lg inline-block mb-3">
                                "{order.cakeText}"
                              </p>
                            )}

                            {order.productionNotes && (
                              <p className="text-sm text-muted-foreground">
                                ملاحظات: {order.productionNotes}
                              </p>
                            )}

                            {/* Progress Bar */}
                            {order.status === 'in_production' && (
                              <div className="mt-3">
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm">التقدم</span>
                                  <span className="text-sm font-medium">{order.productionProgress || 0}%</span>
                                </div>
                                <Progress value={order.productionProgress || 0} className="h-2" />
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
                              عرض
                            </Button>

                            {order.status === 'approved' && (
                              <Button
                                className="bg-purple-600 hover:bg-purple-700"
                                onClick={() => handleStartProduction(order.id)}
                              >
                                <Play className="w-4 h-4 me-2" />
                                بدء الإنتاج
                              </Button>
                            )}

                            {order.status === 'in_production' && (
                              <>
                                <Button
                                  variant="outline"
                                  onClick={() => handleUpdateProgress(order.id, (order.productionProgress || 0) + 25)}
                                >
                                  تحديث التقدم
                                </Button>
                                <Button
                                  className="bg-green-600 hover:bg-green-700"
                                  onClick={() => handleMarkComplete(order.id)}
                                >
                                  <CheckCircle className="w-4 h-4 me-2" />
                                  إنهاء
                                </Button>
                              </>
                            )}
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

      {/* Order Details Dialog */}
      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <Cake className="w-6 h-6 text-primary" />
              تفاصيل الطلب {selectedOrder?.id}
            </DialogTitle>
          </DialogHeader>
          
          {selectedOrder && (
            <div className="space-y-6">
              {/* Images */}
              {selectedOrder.images && selectedOrder.images.length > 0 && (
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <ImageIcon className="w-4 h-4" />
                    صور التصميم المطلوب
                  </h4>
                  <div className="grid grid-cols-3 gap-4">
                    {selectedOrder.images.map((image, index) => (
                      <img 
                        key={index}
                        src={image} 
                        alt={`Design ${index + 1}`}
                        className="rounded-lg object-cover aspect-square border-2 border-primary/20"
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Order Info */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">تفاصيل الكيك</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <p><strong>النوع:</strong> {selectedOrder.cakeName}</p>
                    <p><strong>الحجم:</strong> {selectedOrder.size}</p>
                    <p><strong>النكهة:</strong> {selectedOrder.flavor}</p>
                    <p><strong>الزينة:</strong> {selectedOrder.decorations?.join('، ') || 'لا يوجد'}</p>
                    <p><strong>النص:</strong> {selectedOrder.cakeText || 'لا يوجد'}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">معلومات التسليم</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <p><strong>العميل:</strong> {selectedOrder.customerName}</p>
                    <p><strong>الهاتف:</strong> {selectedOrder.customerPhone}</p>
                    <p><strong>تاريخ التسليم:</strong> {new Date(selectedOrder.deliveryDate).toLocaleDateString('ar-SA')}</p>
                    <p><strong>الأولوية:</strong> {selectedOrder.priority === 'high' ? 'مستعجل' : selectedOrder.priority === 'vip' ? 'VIP' : 'عادي'}</p>
                  </CardContent>
                </Card>
              </div>

              {selectedOrder.notes && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">ملاحظات العميل</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm">{selectedOrder.notes}</p>
                  </CardContent>
                </Card>
              )}

              {selectedOrder.productionNotes && (
                <Card className="border-purple-200 bg-purple-50">
                  <CardHeader>
                    <CardTitle className="text-base text-purple-700">ملاحظات الإنتاج</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-purple-600">{selectedOrder.productionNotes}</p>
                  </CardContent>
                </Card>
              )}

              {/* Quick Actions */}
              <div className="flex gap-3 justify-end">
                {selectedOrder.status === 'approved' && (
                  <Button
                    className="bg-purple-600 hover:bg-purple-700"
                    onClick={() => {
                      handleStartProduction(selectedOrder.id);
                      setDetailsOpen(false);
                    }}
                  >
                    <Play className="w-4 h-4 me-2" />
                    بدء الإنتاج
                  </Button>
                )}
                {selectedOrder.status === 'in_production' && (
                  <Button
                    className="bg-green-600 hover:bg-green-700"
                    onClick={() => handleMarkComplete(selectedOrder.id)}
                  >
                    <CheckCircle className="w-4 h-4 me-2" />
                    إنهاء الطلب
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default CustomOrdersChef;
