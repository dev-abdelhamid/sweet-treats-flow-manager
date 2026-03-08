import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Users, 
  Plus, 
  Package,
  Phone,
  Mail,
  CheckCircle,
  XCircle,
  Wallet,
  FileText,
  ShoppingCart,
  Eye,
  Trash2,
  Receipt,
  TrendingUp,
  Calendar,
  DollarSign,
  LogOut,
  RotateCcw,
  Clock,
  Truck,
  AlertCircle,
  Home
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { 
  initialWholesaleCustomers, 
  initialWholesaleOrders, 
  initialWholesaleInvoices,
  initialWholesalePayments,
  initialWholesaleReturns,
  generateOrderNumber,
  generateReturnNumber,
  type WholesaleCustomer,
  type WholesaleOrder,
  type WholesaleInvoice,
  type WholesalePayment,
  type WholesaleReturn,
  type WholesaleOrderItem
} from '@/data/wholesaleCustomers';
import { useAljoudiaStore, type Product } from '@/store/aljoudiaStore';
import { initialProducts } from '@/data/products';
type ProductData = Product;
import { useLanguage } from '@/contexts/LanguageContext';

const WholesalePortal = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  
  // بيانات العميل الحالي (سيتم تحميلها من التخزين المحلي)
  const [currentCustomer, setCurrentCustomer] = useState<WholesaleCustomer | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  
  // البيانات
  const [orders, setOrders] = useState<WholesaleOrder[]>([]);
  const [invoices, setInvoices] = useState<WholesaleInvoice[]>([]);
  const [payments, setPayments] = useState<WholesalePayment[]>([]);
  const [returns, setReturns] = useState<WholesaleReturn[]>([]);
  const [products] = useState<ProductData[]>(initialProducts);
  
  // Dialogs
  const [showOrderDialog, setShowOrderDialog] = useState(false);
  const [showReturnDialog, setShowReturnDialog] = useState(false);
  
  // نموذج الطلب
  const [orderForm, setOrderForm] = useState({
    items: [] as WholesaleOrderItem[],
    deliveryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    notes: ''
  });
  
  // نموذج المرتجع
  const [returnForm, setReturnForm] = useState({
    orderId: '',
    items: [] as { productId: string; quantity: number; reason: string; condition: 'good' | 'damaged' | 'expired' }[],
    reason: ''
  });

  // تسجيل الدخول
  const handleLogin = () => {
    const customer = initialWholesaleCustomers.find(
      c => c.portalUsername === loginForm.username && c.portalPassword === loginForm.password && c.hasPortalAccess
    );
    
    if (customer) {
      setCurrentCustomer(customer);
      setIsLoggedIn(true);
      
      // تحميل بيانات العميل
      setOrders(initialWholesaleOrders.filter(o => o.customerId === customer.id));
      setInvoices(initialWholesaleInvoices.filter(i => i.customerId === customer.id));
      setPayments(initialWholesalePayments.filter(p => p.customerId === customer.id));
      setReturns(initialWholesaleReturns.filter(r => r.customerId === customer.id));
      
      localStorage.setItem('wholesaleCustomer', JSON.stringify(customer));
      toast({ title: 'تم تسجيل الدخول', description: `مرحباً ${customer.name}` });
    } else {
      toast({ title: 'خطأ', description: 'اسم المستخدم أو كلمة المرور غير صحيحة', variant: 'destructive' });
    }
  };

  // تحميل العميل من التخزين المحلي
  useEffect(() => {
    const savedCustomer = localStorage.getItem('wholesaleCustomer');
    if (savedCustomer) {
      const customer = JSON.parse(savedCustomer) as WholesaleCustomer;
      setCurrentCustomer(customer);
      setIsLoggedIn(true);
      
      // تحميل بيانات العميل
      setOrders(initialWholesaleOrders.filter(o => o.customerId === customer.id));
      setInvoices(initialWholesaleInvoices.filter(i => i.customerId === customer.id));
      setPayments(initialWholesalePayments.filter(p => p.customerId === customer.id));
      setReturns(initialWholesaleReturns.filter(r => r.customerId === customer.id));
    }
  }, []);

  // تسجيل الخروج
  const handleLogout = () => {
    setCurrentCustomer(null);
    setIsLoggedIn(false);
    localStorage.removeItem('wholesaleCustomer');
    toast({ title: 'تم تسجيل الخروج' });
  };

  // الإحصائيات
  const stats = currentCustomer ? {
    totalOrders: orders.length,
    pendingOrders: orders.filter(o => ['pending', 'approved', 'processing'].includes(o.status)).length,
    currentBalance: currentCustomer.currentBalance,
    unpaidInvoices: invoices.filter(i => i.status !== 'paid' && i.status !== 'cancelled').length,
  } : { totalOrders: 0, pendingOrders: 0, currentBalance: 0, unpaidInvoices: 0 };

  // الحصول على المنتجات المتاحة للعميل
  const getAvailableProducts = () => {
    if (!currentCustomer) return [];
    
    const availableProducts = products.filter(p => 
      p.availableForWholesale && 
      p.status === 'active' &&
      (currentCustomer.allowedProducts.length === 0 || currentCustomer.allowedProducts.includes(p.id))
    );
    
    return availableProducts;
  };

  // إضافة منتج للطلب
  const addProductToOrder = (product: ProductData) => {
    if (!currentCustomer) return;
    
    setOrderForm(prev => {
      const existingIndex = prev.items.findIndex(i => i.productId === product.id);
      if (existingIndex >= 0) {
        const items = [...prev.items];
        items[existingIndex].quantity += 1;
        items[existingIndex].total = items[existingIndex].quantity * items[existingIndex].unitPrice * (1 - currentCustomer.discount / 100);
        return { ...prev, items };
      } else {
        const unitPrice = product.pricing.wholesale;
        return {
          ...prev,
          items: [...prev.items, {
            productId: product.id,
            productCode: product.code,
            productName: product.name,
            quantity: 1,
            unit: product.defaultUnit === 'piece' ? 'قطعة' : product.defaultUnit === 'kg' ? 'كيلو' : product.defaultUnit,
            unitPrice,
            discount: currentCustomer.discount,
            total: unitPrice * (1 - currentCustomer.discount / 100)
          }]
        };
      }
    });
  };

  // حفظ الطلب
  const saveOrder = () => {
    if (!currentCustomer || orderForm.items.length === 0) {
      toast({ title: 'خطأ', description: 'يرجى إضافة منتجات للطلب', variant: 'destructive' });
      return;
    }

    const subtotal = orderForm.items.reduce((sum, item) => sum + item.total, 0);
    const discountAmount = 0; // الخصم محسوب مسبقاً في سعر العنصر
    const taxAmount = subtotal * 0.15;
    const total = subtotal + taxAmount;

    const newOrder: WholesaleOrder = {
      id: `wo_${Date.now()}`,
      orderNumber: generateOrderNumber(),
      customerId: currentCustomer.id,
      customerName: currentCustomer.companyName || currentCustomer.name,
      items: orderForm.items,
      subtotal,
      discount: currentCustomer.discount,
      discountAmount,
      tax: 15,
      taxAmount,
      total,
      status: 'pending',
      priority: 'medium',
      deliveryDate: orderForm.deliveryDate,
      deliveryAddress: currentCustomer.address,
      notes: orderForm.notes,
      createdBy: currentCustomer.id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setOrders(prev => [newOrder, ...prev]);
    setOrderForm({
      items: [],
      deliveryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      notes: ''
    });
    setShowOrderDialog(false);
    toast({ title: 'تم إرسال الطلب', description: `رقم الطلب: ${newOrder.orderNumber}` });
  };

  // فتح dialog المرتجع
  const openReturnDialog = () => {
    if (!currentCustomer?.canReturn) {
      toast({ title: 'غير مسموح', description: 'ليس لديك صلاحية إنشاء طلبات مرتجعات', variant: 'destructive' });
      return;
    }
    
    setReturnForm({
      orderId: '',
      items: [],
      reason: ''
    });
    setShowReturnDialog(true);
  };

  // حفظ المرتجع
  const saveReturn = () => {
    if (!currentCustomer || !returnForm.orderId || returnForm.items.length === 0) {
      toast({ title: 'خطأ', description: 'يرجى اختيار الطلب وإضافة منتجات', variant: 'destructive' });
      return;
    }

    const order = orders.find(o => o.id === returnForm.orderId);
    if (!order) return;

    const returnItems = returnForm.items.map(item => {
      const orderItem = order.items.find(oi => oi.productId === item.productId);
      return {
        productId: item.productId,
        productCode: orderItem?.productCode || '',
        productName: orderItem?.productName || '',
        quantity: item.quantity,
        unit: orderItem?.unit || '',
        unitPrice: orderItem?.unitPrice || 0,
        total: item.quantity * (orderItem?.unitPrice || 0),
        reason: item.reason,
        condition: item.condition
      };
    });

    const totalAmount = returnItems.reduce((sum, item) => sum + item.total, 0);

    const newReturn: WholesaleReturn = {
      id: `wret_${Date.now()}`,
      returnNumber: generateReturnNumber(),
      customerId: currentCustomer.id,
      customerName: currentCustomer.companyName || currentCustomer.name,
      orderId: returnForm.orderId,
      orderNumber: order.orderNumber,
      items: returnItems,
      totalAmount,
      status: 'pending',
      reason: returnForm.reason,
      createdBy: currentCustomer.id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setReturns(prev => [newReturn, ...prev]);
    setShowReturnDialog(false);
    toast({ title: 'تم إرسال طلب المرتجع', description: `رقم المرتجع: ${newReturn.returnNumber}` });
  };

  // صفحة تسجيل الدخول
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center p-4" dir={isRTL ? 'rtl' : 'ltr'}>
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
              <Package className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">بوابة عملاء الجملة</CardTitle>
            <CardDescription>سجل الدخول لإدارة طلباتك وفواتيرك</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>اسم المستخدم</Label>
              <Input
                value={loginForm.username}
                onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                placeholder="أدخل اسم المستخدم"
              />
            </div>
            <div>
              <Label>كلمة المرور</Label>
              <Input
                type="password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                placeholder="أدخل كلمة المرور"
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              />
            </div>
            <Button className="w-full" onClick={handleLogin}>
              تسجيل الدخول
            </Button>
            <Button variant="outline" className="w-full" onClick={() => navigate('/')}>
              <Home className="w-4 h-4 ml-2" />
              العودة للرئيسية
            </Button>
            
            <div className="mt-6 p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground mb-2">بيانات تجريبية للدخول:</p>
              <p className="text-sm font-mono">المستخدم: gulf_trade</p>
              <p className="text-sm font-mono">كلمة المرور: 123456</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // لوحة تحكم العميل
  return (
    <div className="min-h-screen bg-background" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <Package className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="font-bold text-lg">{currentCustomer?.companyName || currentCustomer?.name}</h1>
                <p className="text-sm text-muted-foreground">كود العميل: {currentCustomer?.code}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="hidden md:flex">
                خصم {currentCustomer?.discount}%
              </Badge>
              <Button variant="ghost" size="icon" onClick={handleLogout}>
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* الإحصائيات */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <ShoppingCart className="w-8 h-8 mx-auto mb-2 text-blue-500" />
              <p className="text-2xl font-bold">{stats.totalOrders}</p>
              <p className="text-sm text-muted-foreground">إجمالي الطلبات</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Clock className="w-8 h-8 mx-auto mb-2 text-orange-500" />
              <p className="text-2xl font-bold text-orange-600">{stats.pendingOrders}</p>
              <p className="text-sm text-muted-foreground">طلبات قيد التنفيذ</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Wallet className="w-8 h-8 mx-auto mb-2 text-amber-500" />
              <p className={`text-2xl font-bold ${stats.currentBalance > 0 ? 'text-red-600' : 'text-green-600'}`}>
                {stats.currentBalance.toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">رصيدك (ر.س)</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <FileText className="w-8 h-8 mx-auto mb-2 text-red-500" />
              <p className="text-2xl font-bold text-red-600">{stats.unpaidInvoices}</p>
              <p className="text-sm text-muted-foreground">فواتير غير مسددة</p>
            </CardContent>
          </Card>
        </div>

        {/* أزرار الإجراءات */}
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => setShowOrderDialog(true)}>
            <Plus className="w-4 h-4 ml-2" />
            طلب جديد
          </Button>
          {currentCustomer?.canReturn && (
            <Button variant="outline" onClick={openReturnDialog}>
              <RotateCcw className="w-4 h-4 ml-2" />
              طلب مرتجع
            </Button>
          )}
        </div>

        {/* التبويبات */}
        <Tabs defaultValue="orders" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="orders">طلباتي</TabsTrigger>
            <TabsTrigger value="invoices">الفواتير</TabsTrigger>
            <TabsTrigger value="payments">المدفوعات</TabsTrigger>
            <TabsTrigger value="returns">المرتجعات</TabsTrigger>
          </TabsList>

          {/* طلباتي */}
          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle>طلباتي</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {orders.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingCart className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">لا توجد طلبات بعد</p>
                    <Button className="mt-4" onClick={() => setShowOrderDialog(true)}>
                      <Plus className="w-4 h-4 ml-2" />
                      إنشاء طلب جديد
                    </Button>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>رقم الطلب</TableHead>
                        <TableHead>التاريخ</TableHead>
                        <TableHead className="text-center">المنتجات</TableHead>
                        <TableHead>الإجمالي</TableHead>
                        <TableHead className="text-center">الحالة</TableHead>
                        <TableHead>تاريخ التسليم</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {orders.map((order) => (
                        <TableRow key={order.id}>
                          <TableCell className="font-mono">{order.orderNumber}</TableCell>
                          <TableCell>{new Date(order.createdAt).toLocaleDateString('ar-SA')}</TableCell>
                          <TableCell className="text-center">{order.items.length}</TableCell>
                          <TableCell className="font-bold">{order.total.toLocaleString()} ر.س</TableCell>
                          <TableCell className="text-center">
                            <Badge variant={
                              order.status === 'delivered' ? 'default' :
                              order.status === 'cancelled' ? 'destructive' :
                              'secondary'
                            }>
                              {order.status === 'pending' ? 'قيد المراجعة' :
                               order.status === 'approved' ? 'معتمد' :
                               order.status === 'processing' ? 'قيد التجهيز' :
                               order.status === 'ready' ? 'جاهز للتسليم' :
                               order.status === 'delivered' ? 'تم التسليم' : 'ملغي'}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {order.deliveryDate ? new Date(order.deliveryDate).toLocaleDateString('ar-SA') : '-'}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* الفواتير */}
          <TabsContent value="invoices">
            <Card>
              <CardHeader>
                <CardTitle>فواتيري</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {invoices.length === 0 ? (
                  <div className="text-center py-12">
                    <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">لا توجد فواتير بعد</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>رقم الفاتورة</TableHead>
                        <TableHead>التاريخ</TableHead>
                        <TableHead>الإجمالي</TableHead>
                        <TableHead>المدفوع</TableHead>
                        <TableHead>المتبقي</TableHead>
                        <TableHead className="text-center">الحالة</TableHead>
                        <TableHead>تاريخ الاستحقاق</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {invoices.map((invoice) => (
                        <TableRow key={invoice.id}>
                          <TableCell className="font-mono">{invoice.invoiceNumber}</TableCell>
                          <TableCell>{new Date(invoice.createdAt).toLocaleDateString('ar-SA')}</TableCell>
                          <TableCell className="font-bold">{invoice.total.toLocaleString()} ر.س</TableCell>
                          <TableCell className="text-green-600">{invoice.paidAmount.toLocaleString()} ر.س</TableCell>
                          <TableCell className="text-red-600 font-bold">{invoice.remainingAmount.toLocaleString()} ر.س</TableCell>
                          <TableCell className="text-center">
                            <Badge variant={
                              invoice.status === 'paid' ? 'default' :
                              invoice.status === 'overdue' ? 'destructive' :
                              'secondary'
                            }>
                              {invoice.status === 'paid' ? 'مسددة' :
                               invoice.status === 'partial' ? 'سداد جزئي' :
                               invoice.status === 'overdue' ? 'متأخرة' : 'مستحقة'}
                            </Badge>
                          </TableCell>
                          <TableCell>{new Date(invoice.dueDate).toLocaleDateString('ar-SA')}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* المدفوعات */}
          <TabsContent value="payments">
            <Card>
              <CardHeader>
                <CardTitle>سجل المدفوعات</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {payments.length === 0 ? (
                  <div className="text-center py-12">
                    <DollarSign className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">لا توجد مدفوعات بعد</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>التاريخ</TableHead>
                        <TableHead>رقم الفاتورة</TableHead>
                        <TableHead>المبلغ</TableHead>
                        <TableHead>طريقة الدفع</TableHead>
                        <TableHead>المرجع</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {payments.map((payment) => (
                        <TableRow key={payment.id}>
                          <TableCell>{new Date(payment.createdAt).toLocaleDateString('ar-SA')}</TableCell>
                          <TableCell className="font-mono">{payment.invoiceNumber || '-'}</TableCell>
                          <TableCell className="text-green-600 font-bold">{payment.amount.toLocaleString()} ر.س</TableCell>
                          <TableCell>
                            <Badge variant="outline">
                              {payment.method === 'cash' ? 'نقدي' :
                               payment.method === 'transfer' ? 'تحويل' :
                               payment.method === 'credit' ? 'ائتمان' : 'شيك'}
                            </Badge>
                          </TableCell>
                          <TableCell className="font-mono">{payment.reference || '-'}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* المرتجعات */}
          <TabsContent value="returns">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>طلبات المرتجعات</CardTitle>
                  {currentCustomer?.canReturn && (
                    <Button size="sm" variant="outline" onClick={openReturnDialog}>
                      <Plus className="w-4 h-4 ml-2" />
                      طلب مرتجع
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="p-0">
                {!currentCustomer?.canReturn ? (
                  <div className="text-center py-12">
                    <AlertCircle className="w-12 h-12 mx-auto text-amber-500 mb-4" />
                    <p className="text-muted-foreground">ليس لديك صلاحية المرتجعات</p>
                    <p className="text-sm text-muted-foreground">تواصل مع الإدارة لتفعيل هذه الخدمة</p>
                  </div>
                ) : returns.length === 0 ? (
                  <div className="text-center py-12">
                    <RotateCcw className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">لا توجد طلبات مرتجعات</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>رقم المرتجع</TableHead>
                        <TableHead>رقم الطلب</TableHead>
                        <TableHead className="text-center">المنتجات</TableHead>
                        <TableHead>المبلغ</TableHead>
                        <TableHead className="text-center">الحالة</TableHead>
                        <TableHead>التاريخ</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {returns.map((ret) => (
                        <TableRow key={ret.id}>
                          <TableCell className="font-mono">{ret.returnNumber}</TableCell>
                          <TableCell className="font-mono">{ret.orderNumber || '-'}</TableCell>
                          <TableCell className="text-center">{ret.items.length}</TableCell>
                          <TableCell className="font-bold">{ret.totalAmount.toLocaleString()} ر.س</TableCell>
                          <TableCell className="text-center">
                            <Badge variant={
                              ret.status === 'approved' || ret.status === 'processed' ? 'default' :
                              ret.status === 'rejected' ? 'destructive' :
                              'secondary'
                            }>
                              {ret.status === 'pending' ? 'قيد المراجعة' :
                               ret.status === 'approved' ? 'معتمد' :
                               ret.status === 'rejected' ? 'مرفوض' : 'تمت المعالجة'}
                            </Badge>
                          </TableCell>
                          <TableCell>{new Date(ret.createdAt).toLocaleDateString('ar-SA')}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Dialog: إنشاء طلب */}
      <Dialog open={showOrderDialog} onOpenChange={setShowOrderDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>إنشاء طلب جديد</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>تاريخ التسليم المطلوب</Label>
                <Input
                  type="date"
                  value={orderForm.deliveryDate}
                  onChange={(e) => setOrderForm({...orderForm, deliveryDate: e.target.value})}
                />
              </div>
              <div className="flex items-end">
                <Badge variant="outline" className="h-10 px-4 flex items-center">
                  خصمك: {currentCustomer?.discount}%
                </Badge>
              </div>
            </div>

            <div>
              <Label>اختر المنتجات</Label>
              <ScrollArea className="h-48 mt-2 p-2 bg-muted/50 rounded-lg">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {getAvailableProducts().map(product => (
                    <Button
                      key={product.id}
                      variant="outline"
                      size="sm"
                      className="justify-start h-auto py-2"
                      onClick={() => addProductToOrder(product)}
                    >
                      <div className="text-right">
                        <p className="font-medium">{product.name}</p>
                        <p className="text-xs text-muted-foreground">{product.pricing.wholesale} ر.س</p>
                      </div>
                    </Button>
                  ))}
                </div>
              </ScrollArea>
            </div>

            {orderForm.items.length > 0 && (
              <div>
                <Label>سلة الطلب ({orderForm.items.length} منتجات)</Label>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>المنتج</TableHead>
                      <TableHead className="w-24">الكمية</TableHead>
                      <TableHead>السعر</TableHead>
                      <TableHead>الخصم</TableHead>
                      <TableHead>الإجمالي</TableHead>
                      <TableHead className="w-12"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {orderForm.items.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell>{item.productName}</TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="1"
                            className="w-20"
                            value={item.quantity}
                            onChange={(e) => {
                              const newItems = [...orderForm.items];
                              newItems[index].quantity = Math.max(1, Number(e.target.value));
                              newItems[index].total = newItems[index].quantity * newItems[index].unitPrice * (1 - newItems[index].discount / 100);
                              setOrderForm({...orderForm, items: newItems});
                            }}
                          />
                        </TableCell>
                        <TableCell>{item.unitPrice} ر.س</TableCell>
                        <TableCell>{item.discount}%</TableCell>
                        <TableCell className="font-bold">{item.total.toFixed(2)} ر.س</TableCell>
                        <TableCell>
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => {
                              setOrderForm({...orderForm, items: orderForm.items.filter((_, i) => i !== index)});
                            }}
                          >
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                
                <div className="mt-4 p-4 bg-muted rounded-lg space-y-2">
                  <div className="flex justify-between">
                    <span>المجموع:</span>
                    <span>{orderForm.items.reduce((s, i) => s + i.total, 0).toFixed(2)} ر.س</span>
                  </div>
                  <div className="flex justify-between">
                    <span>ضريبة القيمة المضافة (15%):</span>
                    <span>{(orderForm.items.reduce((s, i) => s + i.total, 0) * 0.15).toFixed(2)} ر.س</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold border-t pt-2">
                    <span>الإجمالي:</span>
                    <span>{(orderForm.items.reduce((s, i) => s + i.total, 0) * 1.15).toFixed(2)} ر.س</span>
                  </div>
                </div>
              </div>
            )}

            <div>
              <Label>ملاحظات</Label>
              <Textarea
                value={orderForm.notes}
                onChange={(e) => setOrderForm({...orderForm, notes: e.target.value})}
                placeholder="أي ملاحظات خاصة بالطلب..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowOrderDialog(false)}>إلغاء</Button>
            <Button onClick={saveOrder} disabled={orderForm.items.length === 0}>
              <ShoppingCart className="w-4 h-4 ml-2" />
              إرسال الطلب
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog: طلب مرتجع */}
      <Dialog open={showReturnDialog} onOpenChange={setShowReturnDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>طلب مرتجع جديد</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>اختر الطلب</Label>
              <Select 
                value={returnForm.orderId} 
                onValueChange={(v) => setReturnForm({...returnForm, orderId: v, items: []})}
              >
                <SelectTrigger>
                  <SelectValue placeholder="اختر الطلب المراد إرجاع منتجات منه" />
                </SelectTrigger>
                <SelectContent>
                  {orders.filter(o => o.status === 'delivered').map(order => (
                    <SelectItem key={order.id} value={order.id}>
                      {order.orderNumber} - {new Date(order.createdAt).toLocaleDateString('ar-SA')}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {returnForm.orderId && (
              <div>
                <Label>منتجات الطلب</Label>
                <div className="space-y-2 mt-2">
                  {orders.find(o => o.id === returnForm.orderId)?.items.map(item => (
                    <div key={item.productId} className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
                      <Checkbox
                        checked={returnForm.items.some(i => i.productId === item.productId)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setReturnForm({
                              ...returnForm,
                              items: [...returnForm.items, {
                                productId: item.productId,
                                quantity: 1,
                                reason: '',
                                condition: 'good'
                              }]
                            });
                          } else {
                            setReturnForm({
                              ...returnForm,
                              items: returnForm.items.filter(i => i.productId !== item.productId)
                            });
                          }
                        }}
                      />
                      <div className="flex-1">
                        <p className="font-medium">{item.productName}</p>
                        <p className="text-sm text-muted-foreground">الكمية المشتراة: {item.quantity}</p>
                      </div>
                      {returnForm.items.some(i => i.productId === item.productId) && (
                        <Input
                          type="number"
                          min="1"
                          max={item.quantity}
                          className="w-20"
                          placeholder="الكمية"
                          value={returnForm.items.find(i => i.productId === item.productId)?.quantity || 1}
                          onChange={(e) => {
                            setReturnForm({
                              ...returnForm,
                              items: returnForm.items.map(i => 
                                i.productId === item.productId 
                                  ? { ...i, quantity: Math.min(Number(e.target.value), item.quantity) }
                                  : i
                              )
                            });
                          }}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <Label>سبب الإرجاع</Label>
              <Textarea
                value={returnForm.reason}
                onChange={(e) => setReturnForm({...returnForm, reason: e.target.value})}
                placeholder="اشرح سبب الإرجاع..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowReturnDialog(false)}>إلغاء</Button>
            <Button onClick={saveReturn} disabled={returnForm.items.length === 0}>
              إرسال طلب المرتجع
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default WholesalePortal;
