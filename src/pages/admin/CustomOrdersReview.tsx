import React, { useState, useEffect } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import AppSidebar from '@/components/AppSidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Cake, Search, Eye, CheckCircle, XCircle, Clock, 
  Factory, ChefHat, Calendar, Phone, User, MapPin,
  Image as ImageIcon, AlertTriangle, Package, ArrowRight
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
  branchId?: string;
  branchName?: string;
  createdAt: string;
  rejectionReason?: string;
  assignedChef?: string;
  productionNotes?: string;
}

const CustomOrdersReview = () => {
  const { toast } = useToast();
  const [orders, setOrders] = useState<CustomOrder[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('pending');
  const [selectedOrder, setSelectedOrder] = useState<CustomOrder | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [assignDialogOpen, setAssignDialogOpen] = useState(false);
  const [selectedChef, setSelectedChef] = useState('');
  const [productionNotes, setProductionNotes] = useState('');

  const chefs = [
    { id: 'chef1', name: 'الشيف أحمد', specialty: 'كيك الزفاف' },
    { id: 'chef2', name: 'الشيف محمد', specialty: 'كيك عيد الميلاد' },
    { id: 'chef3', name: 'الشيف سارة', specialty: 'الحلويات الشرقية' },
    { id: 'chef4', name: 'الشيف فاطمة', specialty: 'التصاميم المخصصة' },
  ];

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem('customOrders') || '[]');
    setOrders(savedOrders);
  }, []);

  const saveOrders = (updatedOrders: CustomOrder[]) => {
    localStorage.setItem('customOrders', JSON.stringify(updatedOrders));
    setOrders(updatedOrders);
  };

  const handleApprove = (orderId: string) => {
    const updatedOrders = orders.map(order => 
      order.id === orderId 
        ? { ...order, status: 'approved' }
        : order
    );
    saveOrders(updatedOrders);
    toast({ title: 'تمت الموافقة على الطلب', description: `تم قبول الطلب ${orderId}` });
    setDetailsOpen(false);
  };

  const handleReject = (orderId: string) => {
    if (!rejectionReason) {
      toast({ title: 'أدخل سبب الرفض', variant: 'destructive' });
      return;
    }
    const updatedOrders = orders.map(order => 
      order.id === orderId 
        ? { ...order, status: 'rejected', rejectionReason }
        : order
    );
    saveOrders(updatedOrders);
    toast({ title: 'تم رفض الطلب', description: `تم رفض الطلب ${orderId}` });
    setRejectDialogOpen(false);
    setDetailsOpen(false);
    setRejectionReason('');
  };

  const handleAssignToProduction = (orderId: string) => {
    if (!selectedChef) {
      toast({ title: 'اختر الشيف المسؤول', variant: 'destructive' });
      return;
    }
    const chef = chefs.find(c => c.id === selectedChef);
    const updatedOrders = orders.map(order => 
      order.id === orderId 
        ? { 
            ...order, 
            status: 'in_production', 
            assignedChef: chef?.name,
            productionNotes 
          }
        : order
    );
    saveOrders(updatedOrders);
    toast({ title: 'تم إرسال للإنتاج', description: `تم تعيين ${chef?.name} للطلب` });
    setAssignDialogOpen(false);
    setDetailsOpen(false);
    setSelectedChef('');
    setProductionNotes('');
  };

  const handleMarkReady = (orderId: string) => {
    const updatedOrders = orders.map(order => 
      order.id === orderId 
        ? { ...order, status: 'ready' }
        : order
    );
    saveOrders(updatedOrders);
    toast({ title: 'الطلب جاهز!', description: 'تم تحديث حالة الطلب إلى جاهز للتسليم' });
    setDetailsOpen(false);
  };

  const handleMarkDelivered = (orderId: string) => {
    const updatedOrders = orders.map(order => 
      order.id === orderId 
        ? { ...order, status: 'delivered' }
        : order
    );
    saveOrders(updatedOrders);
    toast({ title: 'تم التسليم!', description: 'تم تسليم الطلب بنجاح' });
    setDetailsOpen(false);
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      approved: 'bg-blue-100 text-blue-800 border-blue-300',
      rejected: 'bg-red-100 text-red-800 border-red-300',
      in_production: 'bg-purple-100 text-purple-800 border-purple-300',
      ready: 'bg-green-100 text-green-800 border-green-300',
      delivered: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    };
    const labels: Record<string, string> = {
      pending: 'في الانتظار',
      approved: 'تمت الموافقة',
      rejected: 'مرفوض',
      in_production: 'قيد الإنتاج',
      ready: 'جاهز للتسليم',
      delivered: 'تم التسليم',
    };
    return <Badge className={styles[status] || styles.pending}>{labels[status] || status}</Badge>;
  };

  const getPriorityBadge = (priority: string) => {
    if (priority === 'vip') return <Badge className="bg-yellow-500 text-white">VIP</Badge>;
    if (priority === 'high') return <Badge className="bg-red-500 text-white">مستعجل</Badge>;
    return null;
  };

  const getSourceBadge = (source: string) => {
    return source === 'branch' 
      ? <Badge variant="outline" className="border-primary text-primary">طلب فرع</Badge>
      : <Badge variant="outline" className="border-green-500 text-green-600">طلب موقع</Badge>;
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.customerName.includes(searchQuery) || 
                         order.customerPhone.includes(searchQuery) ||
                         order.id.includes(searchQuery);
    const matchesTab = activeTab === 'all' || order.status === activeTab;
    return matchesSearch && matchesTab;
  });

  const stats = [
    { label: 'في الانتظار', value: orders.filter(o => o.status === 'pending').length, icon: Clock, color: 'bg-yellow-50 text-yellow-600 border-yellow-200' },
    { label: 'تمت الموافقة', value: orders.filter(o => o.status === 'approved').length, icon: CheckCircle, color: 'bg-blue-50 text-blue-600 border-blue-200' },
    { label: 'قيد الإنتاج', value: orders.filter(o => o.status === 'in_production').length, icon: Factory, color: 'bg-purple-50 text-purple-600 border-purple-200' },
    { label: 'جاهز', value: orders.filter(o => o.status === 'ready').length, icon: Package, color: 'bg-green-50 text-green-600 border-green-200' },
  ];

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-primary/5 to-background" dir="rtl">
        <AppSidebar />
        
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold flex items-center gap-3">
                  <Cake className="w-7 h-7 text-primary" />
                  مراجعة الطلبات المخصصة
                </h1>
                <p className="text-muted-foreground">
                  مراجعة وموافقة طلبات الكيك المخصص من الفروع والموقع
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <Card key={index} className={`border ${stat.color}`}>
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-sm opacity-70">{stat.label}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Search */}
            <Card>
              <CardContent className="p-4">
                <div className="relative">
                  <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="بحث بالاسم أو رقم الطلب أو الهاتف..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="ps-10"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid grid-cols-5 w-full">
                <TabsTrigger value="all">الكل</TabsTrigger>
                <TabsTrigger value="pending">في الانتظار</TabsTrigger>
                <TabsTrigger value="approved">تمت الموافقة</TabsTrigger>
                <TabsTrigger value="in_production">قيد الإنتاج</TabsTrigger>
                <TabsTrigger value="ready">جاهز</TabsTrigger>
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
                  <div className="grid gap-4">
                    {filteredOrders.map((order) => (
                      <Card key={order.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex flex-col lg:flex-row gap-4">
                            {/* Image */}
                            {order.images && order.images.length > 0 ? (
                              <img 
                                src={order.images[0]} 
                                alt={order.cakeName}
                                className="w-32 h-32 rounded-lg object-cover border-2 border-primary/20"
                              />
                            ) : (
                              <div className="w-32 h-32 rounded-lg bg-muted flex items-center justify-center">
                                <Cake className="w-12 h-12 text-muted-foreground" />
                              </div>
                            )}

                            {/* Details */}
                            <div className="flex-1">
                              <div className="flex flex-wrap items-center gap-2 mb-3">
                                <span className="font-bold text-lg">{order.id}</span>
                                {getStatusBadge(order.status)}
                                {getPriorityBadge(order.priority)}
                                {getSourceBadge(order.source)}
                              </div>

                              <h3 className="font-semibold text-lg mb-2">{order.cakeName}</h3>
                              <p className="text-muted-foreground mb-3">
                                {order.size} • {order.flavor} • {order.decorations?.join('، ')}
                              </p>

                              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                                <div className="flex items-center gap-2">
                                  <User className="w-4 h-4 text-primary" />
                                  {order.customerName}
                                </div>
                                <div className="flex items-center gap-2">
                                  <Phone className="w-4 h-4 text-primary" />
                                  {order.customerPhone}
                                </div>
                                <div className="flex items-center gap-2">
                                  <Calendar className="w-4 h-4 text-primary" />
                                  {new Date(order.deliveryDate).toLocaleDateString('ar-SA')}
                                </div>
                                <div className="font-bold text-primary text-lg">
                                  {order.total} ريال
                                </div>
                              </div>

                              {order.cakeText && (
                                <p className="mt-3 text-sm bg-muted px-3 py-2 rounded-lg inline-block">
                                  النص: "{order.cakeText}"
                                </p>
                              )}

                              {order.assignedChef && (
                                <p className="mt-2 text-sm flex items-center gap-2">
                                  <ChefHat className="w-4 h-4 text-purple-600" />
                                  الشيف المسؤول: {order.assignedChef}
                                </p>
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
                                عرض التفاصيل
                              </Button>

                              {order.status === 'pending' && (
                                <>
                                  <Button
                                    className="bg-green-600 hover:bg-green-700"
                                    onClick={() => handleApprove(order.id)}
                                  >
                                    <CheckCircle className="w-4 h-4 me-2" />
                                    موافقة
                                  </Button>
                                  <Button
                                    variant="destructive"
                                    onClick={() => {
                                      setSelectedOrder(order);
                                      setRejectDialogOpen(true);
                                    }}
                                  >
                                    <XCircle className="w-4 h-4 me-2" />
                                    رفض
                                  </Button>
                                </>
                              )}

                              {order.status === 'approved' && (
                                <Button
                                  className="bg-purple-600 hover:bg-purple-700"
                                  onClick={() => {
                                    setSelectedOrder(order);
                                    setAssignDialogOpen(true);
                                  }}
                                >
                                  <Factory className="w-4 h-4 me-2" />
                                  إرسال للإنتاج
                                </Button>
                              )}

                              {order.status === 'in_production' && (
                                <Button
                                  className="bg-green-600 hover:bg-green-700"
                                  onClick={() => handleMarkReady(order.id)}
                                >
                                  <Package className="w-4 h-4 me-2" />
                                  جاهز للتسليم
                                </Button>
                              )}

                              {order.status === 'ready' && (
                                <Button
                                  onClick={() => handleMarkDelivered(order.id)}
                                >
                                  <CheckCircle className="w-4 h-4 me-2" />
                                  تم التسليم
                                </Button>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </main>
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
                    صور التصميم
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
                    <p><strong>السعر:</strong> <span className="text-primary font-bold">{selectedOrder.total} ريال</span></p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">بيانات العميل</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <p><strong>الاسم:</strong> {selectedOrder.customerName}</p>
                    <p><strong>الهاتف:</strong> {selectedOrder.customerPhone}</p>
                    <p><strong>تاريخ التسليم:</strong> {new Date(selectedOrder.deliveryDate).toLocaleDateString('ar-SA')}</p>
                    <p><strong>المصدر:</strong> {selectedOrder.source === 'branch' ? 'طلب فرع' : 'طلب موقع'}</p>
                    {selectedOrder.branchName && (
                      <p><strong>الفرع:</strong> {selectedOrder.branchName}</p>
                    )}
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

              {selectedOrder.rejectionReason && (
                <Card className="border-red-200 bg-red-50">
                  <CardHeader>
                    <CardTitle className="text-base text-red-700 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" />
                      سبب الرفض
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-red-600">{selectedOrder.rejectionReason}</p>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Reject Dialog */}
      <Dialog open={rejectDialogOpen} onOpenChange={setRejectDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-red-600">رفض الطلب</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p>هل أنت متأكد من رفض الطلب {selectedOrder?.id}؟</p>
            <Textarea
              placeholder="أدخل سبب الرفض..."
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              rows={3}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejectDialogOpen(false)}>
              إلغاء
            </Button>
            <Button 
              variant="destructive" 
              onClick={() => selectedOrder && handleReject(selectedOrder.id)}
            >
              تأكيد الرفض
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Assign to Production Dialog */}
      <Dialog open={assignDialogOpen} onOpenChange={setAssignDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Factory className="w-5 h-5 text-purple-600" />
              إرسال للإنتاج
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">اختر الشيف المسؤول</label>
              <Select value={selectedChef} onValueChange={setSelectedChef}>
                <SelectTrigger>
                  <SelectValue placeholder="اختر الشيف..." />
                </SelectTrigger>
                <SelectContent>
                  {chefs.map((chef) => (
                    <SelectItem key={chef.id} value={chef.id}>
                      {chef.name} - {chef.specialty}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">ملاحظات الإنتاج (اختياري)</label>
              <Textarea
                placeholder="أي ملاحظات للشيف..."
                value={productionNotes}
                onChange={(e) => setProductionNotes(e.target.value)}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAssignDialogOpen(false)}>
              إلغاء
            </Button>
            <Button 
              className="bg-purple-600 hover:bg-purple-700"
              onClick={() => selectedOrder && handleAssignToProduction(selectedOrder.id)}
            >
              <ArrowRight className="w-4 h-4 me-2" />
              إرسال للإنتاج
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </SidebarProvider>
  );
};

export default CustomOrdersReview;
