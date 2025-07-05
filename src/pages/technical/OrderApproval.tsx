
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  ClipboardList, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Eye,
  AlertTriangle,
  Package,
  Building2,
  ChefHat
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const OrderApproval = () => {
  const { toast } = useToast();
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [notes, setNotes] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const [orders, setOrders] = useState([
    {
      id: 'ORD-001',
      branchName: 'فرع الرياض الرئيسي',
      products: [
        { name: 'كيك الشوكولاتة', quantity: 50, unit: 'كيلو', department: 'كيك' },
        { name: 'تارت الفراولة', quantity: 30, unit: 'قطعة', department: 'تارت' }
      ],
      totalValue: 2500,
      requestDate: '2024-01-15',
      status: 'pending',
      priority: 'high',
      notes: 'طلب عاجل لمناسبة خاصة'
    },
    {
      id: 'ORD-002',
      branchName: 'فرع جدة',
      products: [
        { name: 'بقلاوة مشكلة', quantity: 20, unit: 'كيلو', department: 'شرقي' },
        { name: 'معمول التمر', quantity: 15, unit: 'كيلو', department: 'شرقي' }
      ],
      totalValue: 1800,
      requestDate: '2024-01-15',
      status: 'pending',
      priority: 'medium',
      notes: ''
    },
    {
      id: 'ORD-003',
      branchName: 'فرع الدمام',
      products: [
        { name: 'كنافة بالجبن', quantity: 25, unit: 'صينية', department: 'شرقي' }
      ],
      totalValue: 1200,
      requestDate: '2024-01-14',
      status: 'approved',
      priority: 'low',
      notes: 'تم اعتماد الطلب وتحويله للإنتاج',
      assignedChef: 'أحمد محمد - قسم الحلويات الشرقية'
    }
  ]);

  const handleApproveOrder = (orderId: string) => {
    setOrders(orders.map(order => 
      order.id === orderId 
        ? { 
            ...order, 
            status: 'approved', 
            notes: notes || 'تم اعتماد الطلب وتحويله للإنتاج',
            assignedChef: getAssignedChef(order.products[0]?.department)
          }
        : order
    ));
    
    toast({
      title: "تم اعتماد الطلب",
      description: `الطلب ${orderId} تم اعتماده وتحويله للشيف المختص`,
    });
    
    setSelectedOrder(null);
    setNotes('');
  };

  const handleRejectOrder = (orderId: string) => {
    if (!notes.trim()) {
      toast({
        title: "يرجى إضافة سبب الرفض",
        description: "يجب تقديم سبب واضح لرفض الطلب",
        variant: "destructive"
      });
      return;
    }

    setOrders(orders.map(order => 
      order.id === orderId 
        ? { ...order, status: 'rejected', notes: notes }
        : order
    ));
    
    toast({
      title: "تم رفض الطلب",
      description: `الطلب ${orderId} تم رفضه`,
      variant: "destructive"
    });
    
    setSelectedOrder(null);
    setNotes('');
  };

  const getAssignedChef = (department: string) => {
    const chefs = {
      'كيك': 'فاطمة أحمد - قسم الكيك',
      'تارت': 'محمد عبدالله - قسم التارت',
      'شرقي': 'أحمد محمد - قسم الحلويات الشرقية'
    };
    return chefs[department as keyof typeof chefs] || 'غير محدد';
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-orange-500 text-white">بانتظار المراجعة</Badge>;
      case 'approved':
        return <Badge className="bg-green-500 text-white">معتمد</Badge>;
      case 'rejected':
        return <Badge className="bg-red-500 text-white">مرفوض</Badge>;
      default:
        return <Badge variant="outline">غير محدد</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return <Badge className="bg-red-100 text-red-800">عاجل</Badge>;
      case 'medium':
        return <Badge className="bg-yellow-100 text-yellow-800">متوسط</Badge>;
      case 'low':
        return <Badge className="bg-green-100 text-green-800">عادي</Badge>;
      default:
        return <Badge variant="outline">غير محدد</Badge>;
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.branchName.includes(searchTerm) || 
                         order.id.includes(searchTerm) ||
                         order.products.some(p => p.name.includes(searchTerm));
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const pendingCount = orders.filter(o => o.status === 'pending').length;
  const approvedCount = orders.filter(o => o.status === 'approved').length;
  const rejectedCount = orders.filter(o => o.status === 'rejected').length;

  return (
    <DashboardLayout 
      title="اعتماد الطلبات" 
      subtitle="مراجعة واعتماد طلبات الفروع قبل تحويلها للإنتاج"
    >
      <div className="space-y-6">
        {/* إحصائيات سريعة */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-judia-secondary/30 bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-judia-primary flex items-center gap-2">
                <Clock className="w-4 h-4" />
                بانتظار المراجعة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{pendingCount}</div>
            </CardContent>
          </Card>
          
          <Card className="border-judia-secondary/30 bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-judia-primary flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                معتمد
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{approvedCount}</div>
            </CardContent>
          </Card>
          
          <Card className="border-judia-secondary/30 bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-judia-primary flex items-center gap-2">
                <XCircle className="w-4 h-4" />
                مرفوض
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{rejectedCount}</div>
            </CardContent>
          </Card>
          
          <Card className="border-judia-secondary/30 bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-judia-primary flex items-center gap-2">
                <Package className="w-4 h-4" />
                إجمالي الطلبات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-judia-primary">{orders.length}</div>
            </CardContent>
          </Card>
        </div>

        {/* البحث والفلترة */}
        <Card className="border-judia-secondary/30 bg-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ClipboardList className="w-5 h-5" />
              البحث والفلترة
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <Label htmlFor="search">البحث</Label>
                <Input
                  id="search"
                  placeholder="ابحث برقم الطلب أو اسم الفرع أو المنتج..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="text-right"
                />
              </div>
              <div className="md:w-48">
                <Label htmlFor="status">الحالة</Label>
                <select 
                  id="status"
                  className="w-full p-2 border border-judia-secondary/30 rounded-md text-right bg-white"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="all">جميع الحالات</option>
                  <option value="pending">بانتظار المراجعة</option>
                  <option value="approved">معتمد</option>
                  <option value="rejected">مرفوض</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* قائمة الطلبات */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-judia-secondary/30 bg-white">
            <CardHeader>
              <CardTitle>قائمة الطلبات</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {filteredOrders.map((order) => (
                  <div 
                    key={order.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedOrder?.id === order.id 
                        ? 'border-judia-primary bg-judia-accent' 
                        : 'border-judia-secondary/30 hover:bg-judia-light'
                    }`}
                    onClick={() => setSelectedOrder(order)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-judia-primary">{order.id}</h3>
                        <p className="text-sm text-judia-secondary flex items-center gap-1">
                          <Building2 className="w-3 h-3" />
                          {order.branchName}
                        </p>
                      </div>
                      <div className="flex flex-col gap-1">
                        {getStatusBadge(order.status)}
                        {getPriorityBadge(order.priority)}
                      </div>
                    </div>
                    
                    <div className="text-sm text-judia-secondary mb-2">
                      <p>عدد المنتجات: {order.products.length}</p>
                      <p>القيمة الإجمالية: {order.totalValue.toLocaleString()} ريال</p>
                      <p>تاريخ الطلب: {order.requestDate}</p>
                    </div>
                    
                    {order.assignedChef && (
                      <p className="text-xs text-green-600 flex items-center gap-1">
                        <ChefHat className="w-3 h-3" />
                        تم تحويله إلى: {order.assignedChef}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* تفاصيل الطلب المحدد */}
          <Card className="border-judia-secondary/30 bg-white">
            <CardHeader>
              <CardTitle>
                {selectedOrder ? `تفاصيل الطلب ${selectedOrder.id}` : 'اختر طلباً لعرض التفاصيل'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedOrder ? (
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-judia-primary mb-2">معلومات أساسية</h4>
                    <div className="bg-judia-light p-3 rounded-lg space-y-2">
                      <p><span className="font-medium">الفرع:</span> {selectedOrder.branchName}</p>
                      <p><span className="font-medium">تاريخ الطلب:</span> {selectedOrder.requestDate}</p>
                      <p><span className="font-medium">القيمة الإجمالية:</span> {selectedOrder.totalValue.toLocaleString()} ريال</p>
                      <div className="flex gap-2">
                        <span className="font-medium">الحالة:</span>
                        {getStatusBadge(selectedOrder.status)}
                      </div>
                      <div className="flex gap-2">
                        <span className="font-medium">الأولوية:</span>
                        {getPriorityBadge(selectedOrder.priority)}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-judia-primary mb-2">المنتجات المطلوبة</h4>
                    <div className="space-y-2">
                      {selectedOrder.products.map((product: any, index: number) => (
                        <div key={index} className="bg-judia-light p-3 rounded-lg">
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="font-medium">{product.name}</p>
                              <p className="text-sm text-judia-secondary">القسم: {product.department}</p>
                            </div>
                            <div className="text-left">
                              <p className="font-semibold">{product.quantity} {product.unit}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {selectedOrder.notes && (
                    <div>
                      <h4 className="font-semibold text-judia-primary mb-2">ملاحظات</h4>
                      <p className="bg-judia-light p-3 rounded-lg text-sm">{selectedOrder.notes}</p>
                    </div>
                  )}

                  {selectedOrder.assignedChef && (
                    <div>
                      <h4 className="font-semibold text-judia-primary mb-2">الشيف المكلف</h4>
                      <p className="bg-green-50 text-green-800 p-3 rounded-lg text-sm flex items-center gap-2">
                        <ChefHat className="w-4 h-4" />
                        {selectedOrder.assignedChef}
                      </p>
                    </div>
                  )}

                  {selectedOrder.status === 'pending' && (
                    <div className="space-y-4 pt-4 border-t border-judia-secondary/30">
                      <div>
                        <Label htmlFor="approval-notes">ملاحظات الاعتماد</Label>
                        <Textarea
                          id="approval-notes"
                          placeholder="أضف ملاحظات حول الطلب (اختياري للاعتماد، إجباري للرفض)"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          className="text-right"
                          rows={3}
                        />
                      </div>

                      <div className="flex gap-3">
                        <Button 
                          onClick={() => handleApproveOrder(selectedOrder.id)}
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                        >
                          <CheckCircle className="w-4 h-4 ml-2" />
                          اعتماد الطلب
                        </Button>
                        <Button 
                          onClick={() => handleRejectOrder(selectedOrder.id)}
                          variant="destructive"
                          className="flex-1"
                        >
                          <XCircle className="w-4 h-4 ml-2" />
                          رفض الطلب
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-8 text-judia-secondary">
                  <Eye className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>اختر طلباً من القائمة لعرض التفاصيل</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default OrderApproval;
