import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Users, 
  Plus, 
  Edit,
  Search,
  Building2,
  Package,
  Percent,
  Shield,
  Phone,
  Mail,
  CheckCircle,
  XCircle,
  RotateCcw,
  Wallet,
  FileText,
  ShoppingCart,
  Eye,
  Trash2,
  CreditCard,
  Receipt,
  TrendingUp,
  Calendar,
  DollarSign
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { 
  initialWholesaleCustomers, 
  initialWholesaleOrders, 
  initialWholesaleInvoices,
  initialWholesalePayments,
  initialWholesaleReturns,
  generateOrderNumber,
  generateInvoiceNumber,
  generateReturnNumber,
  generateCustomerCode,
  calculateOrderTotal,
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

const WholesaleManagement = () => {
  const { toast } = useToast();
  
  // البيانات
  const [customers, setCustomers] = useState<WholesaleCustomer[]>(initialWholesaleCustomers);
  const [orders, setOrders] = useState<WholesaleOrder[]>(initialWholesaleOrders);
  const [invoices, setInvoices] = useState<WholesaleInvoice[]>(initialWholesaleInvoices);
  const [payments, setPayments] = useState<WholesalePayment[]>(initialWholesalePayments);
  const [returns, setReturns] = useState<WholesaleReturn[]>(initialWholesaleReturns);
  const [products] = useState<ProductData[]>(initialProducts);
  
  // الحالات
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<WholesaleCustomer | null>(null);
  
  // Dialogs
  const [showCustomerDialog, setShowCustomerDialog] = useState(false);
  const [showOrderDialog, setShowOrderDialog] = useState(false);
  const [showInvoiceDialog, setShowInvoiceDialog] = useState(false);
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [showReturnDialog, setShowReturnDialog] = useState(false);
  const [showCustomerDetailsDialog, setShowCustomerDetailsDialog] = useState(false);
  
  // نموذج العميل
  const [customerForm, setCustomerForm] = useState({
    name: '',
    companyName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    canReturn: true,
    allowedProducts: [] as string[],
    discount: 10,
    creditLimit: 50000,
    paymentTerms: 30,
    hasPortalAccess: false,
    portalUsername: '',
    portalPassword: ''
  });
  
  // نموذج الطلب
  const [orderForm, setOrderForm] = useState({
    customerId: '',
    items: [] as WholesaleOrderItem[],
    priority: 'medium' as 'low' | 'medium' | 'high',
    deliveryDate: '',
    notes: ''
  });
  
  // نموذج الدفع
  const [paymentForm, setPaymentForm] = useState({
    customerId: '',
    invoiceId: '',
    amount: 0,
    method: 'cash' as 'cash' | 'transfer' | 'credit' | 'cheque',
    reference: '',
    notes: ''
  });
  
  // نموذج المرتجع
  const [returnForm, setReturnForm] = useState({
    customerId: '',
    orderId: '',
    items: [] as { productId: string; quantity: number; reason: string; condition: 'good' | 'damaged' | 'expired' }[],
    reason: ''
  });

  // الإحصائيات
  const stats = {
    totalCustomers: customers.length,
    activeCustomers: customers.filter(c => c.status === 'active').length,
    totalBalance: customers.reduce((sum, c) => sum + c.currentBalance, 0),
    pendingOrders: orders.filter(o => o.status === 'pending').length,
    unpaidInvoices: invoices.filter(i => i.status !== 'paid' && i.status !== 'cancelled').length,
    pendingReturns: returns.filter(r => r.status === 'pending').length,
  };

  // تصفية العملاء
  const filteredCustomers = customers.filter(c =>
    c.name.includes(searchTerm) || 
    c.phone.includes(searchTerm) ||
    c.companyName?.includes(searchTerm) ||
    c.code.includes(searchTerm)
  );

  // فتح dialog إضافة/تعديل عميل
  const openCustomerDialog = (customer?: WholesaleCustomer) => {
    if (customer) {
      setSelectedCustomer(customer);
      setCustomerForm({
        name: customer.name,
        companyName: customer.companyName || '',
        phone: customer.phone,
        email: customer.email || '',
        address: customer.address || '',
        city: customer.city || '',
        canReturn: customer.canReturn,
        allowedProducts: customer.allowedProducts,
        discount: customer.discount,
        creditLimit: customer.creditLimit,
        paymentTerms: customer.paymentTerms,
        hasPortalAccess: customer.hasPortalAccess,
        portalUsername: customer.portalUsername || '',
        portalPassword: customer.portalPassword || ''
      });
    } else {
      setSelectedCustomer(null);
      setCustomerForm({
        name: '',
        companyName: '',
        phone: '',
        email: '',
        address: '',
        city: '',
        canReturn: true,
        allowedProducts: [],
        discount: 10,
        creditLimit: 50000,
        paymentTerms: 30,
        hasPortalAccess: false,
        portalUsername: '',
        portalPassword: ''
      });
    }
    setShowCustomerDialog(true);
  };

  // حفظ العميل
  const saveCustomer = () => {
    if (!customerForm.name || !customerForm.phone) {
      toast({ title: 'خطأ', description: 'يرجى إدخال الاسم ورقم الهاتف', variant: 'destructive' });
      return;
    }

    if (selectedCustomer) {
      // تحديث
      setCustomers(prev => prev.map(c => 
        c.id === selectedCustomer.id 
          ? { ...c, ...customerForm, updatedAt: new Date().toISOString() }
          : c
      ));
      toast({ title: 'تم التحديث', description: 'تم تحديث بيانات العميل بنجاح' });
    } else {
      // إضافة جديد
      const newCustomer: WholesaleCustomer = {
        id: `wc_${Date.now()}`,
        code: generateCustomerCode(),
        ...customerForm,
        currentBalance: 0,
        totalPurchases: 0,
        totalReturns: 0,
        totalPaid: 0,
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setCustomers(prev => [...prev, newCustomer]);
      toast({ title: 'تمت الإضافة', description: 'تم إضافة عميل جملة جديد' });
    }
    setShowCustomerDialog(false);
  };

  // فتح dialog الطلب
  const openOrderDialog = (customerId?: string) => {
    setOrderForm({
      customerId: customerId || '',
      items: [],
      priority: 'medium',
      deliveryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      notes: ''
    });
    setShowOrderDialog(true);
  };

  // إضافة منتج للطلب
  const addProductToOrder = (product: ProductData) => {
    const customer = customers.find(c => c.id === orderForm.customerId);
    const discount = customer?.discount || 0;
    
    setOrderForm(prev => {
      const existingIndex = prev.items.findIndex(i => i.productId === product.id);
      if (existingIndex >= 0) {
        const items = [...prev.items];
        items[existingIndex].quantity += 1;
        items[existingIndex].total = items[existingIndex].quantity * items[existingIndex].unitPrice * (1 - discount / 100);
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
            discount,
            total: unitPrice * (1 - discount / 100)
          }]
        };
      }
    });
  };

  // حفظ الطلب
  const saveOrder = () => {
    if (!orderForm.customerId || orderForm.items.length === 0) {
      toast({ title: 'خطأ', description: 'يرجى اختيار العميل وإضافة منتجات', variant: 'destructive' });
      return;
    }

    const customer = customers.find(c => c.id === orderForm.customerId);
    if (!customer) return;

    const totals = calculateOrderTotal(orderForm.items, customer.discount, 15);

    const newOrder: WholesaleOrder = {
      id: `wo_${Date.now()}`,
      orderNumber: generateOrderNumber(),
      customerId: orderForm.customerId,
      customerName: customer.companyName || customer.name,
      items: orderForm.items,
      ...totals,
      discount: customer.discount,
      tax: 15,
      status: 'pending',
      priority: orderForm.priority,
      deliveryDate: orderForm.deliveryDate,
      notes: orderForm.notes,
      createdBy: 'admin',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setOrders(prev => [newOrder, ...prev]);
    setShowOrderDialog(false);
    toast({ title: 'تم إنشاء الطلب', description: `رقم الطلب: ${newOrder.orderNumber}` });
  };

  // تحديث حالة الطلب
  const updateOrderStatus = (orderId: string, status: WholesaleOrder['status']) => {
    setOrders(prev => prev.map(o => 
      o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString() } : o
    ));
    toast({ title: 'تم التحديث', description: `تم تحديث حالة الطلب` });
  };

  // إنشاء فاتورة من طلب
  const createInvoiceFromOrder = (order: WholesaleOrder) => {
    const newInvoice: WholesaleInvoice = {
      id: `winv_${Date.now()}`,
      invoiceNumber: generateInvoiceNumber(),
      customerId: order.customerId,
      customerName: order.customerName,
      orderId: order.id,
      orderNumber: order.orderNumber,
      items: order.items.map(item => ({
        productId: item.productId,
        productCode: item.productCode,
        productName: item.productName,
        quantity: item.quantity,
        unit: item.unit,
        unitPrice: item.unitPrice,
        discount: item.discount,
        total: item.total
      })),
      subtotal: order.subtotal,
      discount: order.discount,
      discountAmount: order.discountAmount,
      tax: order.tax,
      taxAmount: order.taxAmount,
      total: order.total,
      paidAmount: 0,
      remainingAmount: order.total,
      status: 'sent',
      dueDate: new Date(Date.now() + customers.find(c => c.id === order.customerId)!.paymentTerms * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setInvoices(prev => [newInvoice, ...prev]);
    
    // تحديث رصيد العميل
    setCustomers(prev => prev.map(c => 
      c.id === order.customerId 
        ? { 
            ...c, 
            currentBalance: c.currentBalance + order.total,
            totalPurchases: c.totalPurchases + order.total,
            lastOrderDate: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          }
        : c
    ));

    toast({ title: 'تم إنشاء الفاتورة', description: `رقم الفاتورة: ${newInvoice.invoiceNumber}` });
  };

  // فتح dialog الدفع
  const openPaymentDialog = (customerId: string, invoiceId?: string) => {
    const customer = customers.find(c => c.id === customerId);
    const invoice = invoiceId ? invoices.find(i => i.id === invoiceId) : null;
    
    setPaymentForm({
      customerId,
      invoiceId: invoiceId || '',
      amount: invoice?.remainingAmount || customer?.currentBalance || 0,
      method: 'cash',
      reference: '',
      notes: ''
    });
    setShowPaymentDialog(true);
  };

  // حفظ الدفع
  const savePayment = () => {
    if (!paymentForm.customerId || paymentForm.amount <= 0) {
      toast({ title: 'خطأ', description: 'يرجى إدخال بيانات صحيحة', variant: 'destructive' });
      return;
    }

    const customer = customers.find(c => c.id === paymentForm.customerId);
    if (!customer) return;

    const newPayment: WholesalePayment = {
      id: `wpay_${Date.now()}`,
      customerId: paymentForm.customerId,
      customerName: customer.companyName || customer.name,
      invoiceId: paymentForm.invoiceId || undefined,
      invoiceNumber: paymentForm.invoiceId ? invoices.find(i => i.id === paymentForm.invoiceId)?.invoiceNumber : undefined,
      amount: paymentForm.amount,
      method: paymentForm.method,
      reference: paymentForm.reference || undefined,
      notes: paymentForm.notes || undefined,
      createdBy: 'admin',
      createdAt: new Date().toISOString(),
    };

    setPayments(prev => [newPayment, ...prev]);

    // تحديث الفاتورة إن وجدت
    if (paymentForm.invoiceId) {
      setInvoices(prev => prev.map(inv => {
        if (inv.id === paymentForm.invoiceId) {
          const newPaidAmount = inv.paidAmount + paymentForm.amount;
          const newRemainingAmount = inv.total - newPaidAmount;
          return {
            ...inv,
            paidAmount: newPaidAmount,
            remainingAmount: newRemainingAmount,
            status: newRemainingAmount <= 0 ? 'paid' as const : 'partial' as const,
            updatedAt: new Date().toISOString()
          };
        }
        return inv;
      }));
    }

    // تحديث رصيد العميل
    setCustomers(prev => prev.map(c => 
      c.id === paymentForm.customerId 
        ? { 
            ...c, 
            currentBalance: c.currentBalance - paymentForm.amount,
            totalPaid: c.totalPaid + paymentForm.amount,
            updatedAt: new Date().toISOString()
          }
        : c
    ));

    setShowPaymentDialog(false);
    toast({ title: 'تم تسجيل الدفع', description: `تم تسجيل دفعة بقيمة ${paymentForm.amount} ر.س` });
  };

  // فتح dialog المرتجع
  const openReturnDialog = (customerId: string) => {
    const customer = customers.find(c => c.id === customerId);
    if (customer && !customer.canReturn) {
      toast({ title: 'غير مسموح', description: 'هذا العميل غير مصرح له بالمرتجعات', variant: 'destructive' });
      return;
    }
    
    setReturnForm({
      customerId,
      orderId: '',
      items: [],
      reason: ''
    });
    setShowReturnDialog(true);
  };

  // حفظ المرتجع
  const saveReturn = () => {
    if (!returnForm.customerId || !returnForm.orderId || returnForm.items.length === 0) {
      toast({ title: 'خطأ', description: 'يرجى اختيار الطلب وإضافة منتجات', variant: 'destructive' });
      return;
    }

    const customer = customers.find(c => c.id === returnForm.customerId);
    const order = orders.find(o => o.id === returnForm.orderId);
    if (!customer || !order) return;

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
      customerId: returnForm.customerId,
      customerName: customer.companyName || customer.name,
      orderId: returnForm.orderId,
      orderNumber: order.orderNumber,
      items: returnItems,
      totalAmount,
      status: 'pending',
      reason: returnForm.reason,
      createdBy: 'admin',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setReturns(prev => [newReturn, ...prev]);
    setShowReturnDialog(false);
    toast({ title: 'تم إنشاء طلب المرتجع', description: `رقم المرتجع: ${newReturn.returnNumber}` });
  };

  // الموافقة على المرتجع
  const approveReturn = (returnId: string) => {
    const returnItem = returns.find(r => r.id === returnId);
    if (!returnItem) return;

    setReturns(prev => prev.map(r => 
      r.id === returnId 
        ? { ...r, status: 'approved' as const, approvedBy: 'admin', approvedAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
        : r
    ));

    // تحديث رصيد العميل
    setCustomers(prev => prev.map(c => 
      c.id === returnItem.customerId 
        ? { 
            ...c, 
            currentBalance: c.currentBalance - returnItem.totalAmount,
            totalReturns: c.totalReturns + returnItem.totalAmount,
            updatedAt: new Date().toISOString()
          }
        : c
    ));

    toast({ title: 'تمت الموافقة', description: 'تمت الموافقة على المرتجع وخصم المبلغ من رصيد العميل' });
  };

  // عرض تفاصيل العميل
  const viewCustomerDetails = (customer: WholesaleCustomer) => {
    setSelectedCustomer(customer);
    setShowCustomerDetailsDialog(true);
  };

  // الحصول على طلبات العميل
  const getCustomerOrders = (customerId: string) => orders.filter(o => o.customerId === customerId);
  const getCustomerInvoices = (customerId: string) => invoices.filter(i => i.customerId === customerId);
  const getCustomerPayments = (customerId: string) => payments.filter(p => p.customerId === customerId);
  const getCustomerReturns = (customerId: string) => returns.filter(r => r.customerId === customerId);

  return (
    <DashboardLayout 
      title="إدارة عملاء الجملة" 
      subtitle="إدارة العملاء والطلبات والفواتير والمرتجعات"
    >
      {/* الإحصائيات */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        <Card>
          <CardContent className="p-4 text-center">
            <Users className="w-8 h-8 mx-auto mb-2 text-blue-500" />
            <p className="text-2xl font-bold">{stats.totalCustomers}</p>
            <p className="text-sm text-muted-foreground">إجمالي العملاء</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-500" />
            <p className="text-2xl font-bold text-green-600">{stats.activeCustomers}</p>
            <p className="text-sm text-muted-foreground">عملاء نشطين</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Wallet className="w-8 h-8 mx-auto mb-2 text-amber-500" />
            <p className="text-2xl font-bold text-amber-600">{stats.totalBalance.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">إجمالي الأرصدة</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <ShoppingCart className="w-8 h-8 mx-auto mb-2 text-orange-500" />
            <p className="text-2xl font-bold text-orange-600">{stats.pendingOrders}</p>
            <p className="text-sm text-muted-foreground">طلبات معلقة</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <FileText className="w-8 h-8 mx-auto mb-2 text-red-500" />
            <p className="text-2xl font-bold text-red-600">{stats.unpaidInvoices}</p>
            <p className="text-sm text-muted-foreground">فواتير غير مسددة</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <RotateCcw className="w-8 h-8 mx-auto mb-2 text-purple-500" />
            <p className="text-2xl font-bold text-purple-600">{stats.pendingReturns}</p>
            <p className="text-sm text-muted-foreground">مرتجعات معلقة</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="customers" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="customers">العملاء</TabsTrigger>
          <TabsTrigger value="orders">الطلبات</TabsTrigger>
          <TabsTrigger value="invoices">الفواتير</TabsTrigger>
          <TabsTrigger value="payments">المدفوعات</TabsTrigger>
          <TabsTrigger value="returns">المرتجعات</TabsTrigger>
        </TabsList>

        {/* تبويب العملاء */}
        <TabsContent value="customers" className="space-y-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="relative flex-1 w-full">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="البحث عن عميل..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pr-10"
                  />
                </div>
                <Button onClick={() => openCustomerDialog()}>
                  <Plus className="w-4 h-4 ml-2" />
                  إضافة عميل جملة
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>الكود</TableHead>
                    <TableHead>العميل</TableHead>
                    <TableHead>الشركة</TableHead>
                    <TableHead className="text-center">الخصم</TableHead>
                    <TableHead className="text-center">المرتجعات</TableHead>
                    <TableHead>الرصيد</TableHead>
                    <TableHead className="text-center">الحالة</TableHead>
                    <TableHead className="text-center">إجراءات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCustomers.map((customer) => (
                    <TableRow key={customer.id}>
                      <TableCell className="font-mono">{customer.code}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-semibold">{customer.name}</p>
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <Phone className="w-3 h-3" />
                            {customer.phone}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>{customer.companyName || '-'}</TableCell>
                      <TableCell className="text-center">
                        <Badge variant="secondary">
                          <Percent className="w-3 h-3 ml-1" />
                          {customer.discount}%
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        {customer.canReturn ? (
                          <Badge className="bg-green-100 text-green-800">مفعّل</Badge>
                        ) : (
                          <Badge className="bg-red-100 text-red-800">معطّل</Badge>
                        )}
                      </TableCell>
                      <TableCell className={customer.currentBalance > 0 ? 'text-red-600 font-bold' : 'text-green-600 font-bold'}>
                        {customer.currentBalance.toLocaleString()} ر.س
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge variant={customer.status === 'active' ? 'default' : 'secondary'}>
                          {customer.status === 'active' ? 'نشط' : 'معطّل'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1 justify-center">
                          <Button size="sm" variant="outline" onClick={() => viewCustomerDetails(customer)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => openCustomerDialog(customer)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => openOrderDialog(customer.id)}>
                            <ShoppingCart className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => openPaymentDialog(customer.id)}>
                            <CreditCard className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* تبويب الطلبات */}
        <TabsContent value="orders" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>طلبات الجملة</CardTitle>
                <Button onClick={() => openOrderDialog()}>
                  <Plus className="w-4 h-4 ml-2" />
                  طلب جديد
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>رقم الطلب</TableHead>
                    <TableHead>العميل</TableHead>
                    <TableHead className="text-center">المنتجات</TableHead>
                    <TableHead>الإجمالي</TableHead>
                    <TableHead className="text-center">الأولوية</TableHead>
                    <TableHead className="text-center">الحالة</TableHead>
                    <TableHead>تاريخ التسليم</TableHead>
                    <TableHead className="text-center">إجراءات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-mono">{order.orderNumber}</TableCell>
                      <TableCell>{order.customerName}</TableCell>
                      <TableCell className="text-center">{order.items.length}</TableCell>
                      <TableCell className="font-bold">{order.total.toLocaleString()} ر.س</TableCell>
                      <TableCell className="text-center">
                        <Badge variant={order.priority === 'high' ? 'destructive' : order.priority === 'medium' ? 'default' : 'secondary'}>
                          {order.priority === 'high' ? 'عالي' : order.priority === 'medium' ? 'متوسط' : 'منخفض'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge variant={
                          order.status === 'delivered' ? 'default' :
                          order.status === 'cancelled' ? 'destructive' :
                          'secondary'
                        }>
                          {order.status === 'pending' ? 'معلق' :
                           order.status === 'approved' ? 'معتمد' :
                           order.status === 'processing' ? 'قيد التجهيز' :
                           order.status === 'ready' ? 'جاهز' :
                           order.status === 'delivered' ? 'تم التسليم' : 'ملغي'}
                        </Badge>
                      </TableCell>
                      <TableCell>{order.deliveryDate ? new Date(order.deliveryDate).toLocaleDateString('ar-SA') : '-'}</TableCell>
                      <TableCell>
                        <div className="flex gap-1 justify-center">
                          {order.status === 'pending' && (
                            <>
                              <Button size="sm" variant="outline" onClick={() => updateOrderStatus(order.id, 'approved')}>
                                <CheckCircle className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="destructive" onClick={() => updateOrderStatus(order.id, 'cancelled')}>
                                <XCircle className="w-4 h-4" />
                              </Button>
                            </>
                          )}
                          {order.status === 'approved' && (
                            <Button size="sm" onClick={() => updateOrderStatus(order.id, 'processing')}>تجهيز</Button>
                          )}
                          {order.status === 'processing' && (
                            <Button size="sm" onClick={() => updateOrderStatus(order.id, 'ready')}>جاهز</Button>
                          )}
                          {order.status === 'ready' && (
                            <>
                              <Button size="sm" onClick={() => updateOrderStatus(order.id, 'delivered')}>تسليم</Button>
                              <Button size="sm" variant="outline" onClick={() => createInvoiceFromOrder(order)}>
                                <Receipt className="w-4 h-4" />
                              </Button>
                            </>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* تبويب الفواتير */}
        <TabsContent value="invoices" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>الفواتير</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>رقم الفاتورة</TableHead>
                    <TableHead>العميل</TableHead>
                    <TableHead>رقم الطلب</TableHead>
                    <TableHead>الإجمالي</TableHead>
                    <TableHead>المدفوع</TableHead>
                    <TableHead>المتبقي</TableHead>
                    <TableHead className="text-center">الحالة</TableHead>
                    <TableHead>تاريخ الاستحقاق</TableHead>
                    <TableHead className="text-center">إجراءات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoices.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell className="font-mono">{invoice.invoiceNumber}</TableCell>
                      <TableCell>{invoice.customerName}</TableCell>
                      <TableCell className="font-mono">{invoice.orderNumber || '-'}</TableCell>
                      <TableCell className="font-bold">{invoice.total.toLocaleString()} ر.س</TableCell>
                      <TableCell className="text-green-600">{invoice.paidAmount.toLocaleString()} ر.س</TableCell>
                      <TableCell className="text-red-600">{invoice.remainingAmount.toLocaleString()} ر.س</TableCell>
                      <TableCell className="text-center">
                        <Badge variant={
                          invoice.status === 'paid' ? 'default' :
                          invoice.status === 'overdue' ? 'destructive' :
                          'secondary'
                        }>
                          {invoice.status === 'draft' ? 'مسودة' :
                           invoice.status === 'sent' ? 'مرسلة' :
                           invoice.status === 'paid' ? 'مسددة' :
                           invoice.status === 'partial' ? 'سداد جزئي' :
                           invoice.status === 'overdue' ? 'متأخرة' : 'ملغاة'}
                        </Badge>
                      </TableCell>
                      <TableCell>{new Date(invoice.dueDate).toLocaleDateString('ar-SA')}</TableCell>
                      <TableCell>
                        <div className="flex gap-1 justify-center">
                          {invoice.remainingAmount > 0 && (
                            <Button size="sm" variant="outline" onClick={() => openPaymentDialog(invoice.customerId, invoice.id)}>
                              <CreditCard className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* تبويب المدفوعات */}
        <TabsContent value="payments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>سجل المدفوعات</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>التاريخ</TableHead>
                    <TableHead>العميل</TableHead>
                    <TableHead>رقم الفاتورة</TableHead>
                    <TableHead>المبلغ</TableHead>
                    <TableHead>طريقة الدفع</TableHead>
                    <TableHead>المرجع</TableHead>
                    <TableHead>ملاحظات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell>{new Date(payment.createdAt).toLocaleDateString('ar-SA')}</TableCell>
                      <TableCell>{payment.customerName}</TableCell>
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
                      <TableCell>{payment.notes || '-'}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* تبويب المرتجعات */}
        <TabsContent value="returns" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>طلبات المرتجعات</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>رقم المرتجع</TableHead>
                    <TableHead>العميل</TableHead>
                    <TableHead>رقم الطلب</TableHead>
                    <TableHead className="text-center">المنتجات</TableHead>
                    <TableHead>المبلغ</TableHead>
                    <TableHead className="text-center">الحالة</TableHead>
                    <TableHead>السبب</TableHead>
                    <TableHead className="text-center">إجراءات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {returns.map((ret) => (
                    <TableRow key={ret.id}>
                      <TableCell className="font-mono">{ret.returnNumber}</TableCell>
                      <TableCell>{ret.customerName}</TableCell>
                      <TableCell className="font-mono">{ret.orderNumber || '-'}</TableCell>
                      <TableCell className="text-center">{ret.items.length}</TableCell>
                      <TableCell className="font-bold">{ret.totalAmount.toLocaleString()} ر.س</TableCell>
                      <TableCell className="text-center">
                        <Badge variant={
                          ret.status === 'approved' ? 'default' :
                          ret.status === 'rejected' ? 'destructive' :
                          'secondary'
                        }>
                          {ret.status === 'pending' ? 'معلق' :
                           ret.status === 'approved' ? 'معتمد' :
                           ret.status === 'rejected' ? 'مرفوض' : 'تمت المعالجة'}
                        </Badge>
                      </TableCell>
                      <TableCell>{ret.reason}</TableCell>
                      <TableCell>
                        <div className="flex gap-1 justify-center">
                          {ret.status === 'pending' && (
                            <>
                              <Button size="sm" variant="outline" onClick={() => approveReturn(ret.id)}>
                                <CheckCircle className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="destructive" onClick={() => {
                                setReturns(prev => prev.map(r => 
                                  r.id === ret.id ? { ...r, status: 'rejected' as const, rejectionReason: 'مرفوض', updatedAt: new Date().toISOString() } : r
                                ));
                              }}>
                                <XCircle className="w-4 h-4" />
                              </Button>
                            </>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Dialog: إضافة/تعديل عميل */}
      <Dialog open={showCustomerDialog} onOpenChange={setShowCustomerDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedCustomer ? 'تعديل بيانات العميل' : 'إضافة عميل جملة جديد'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>اسم العميل *</Label>
                <Input
                  value={customerForm.name}
                  onChange={(e) => setCustomerForm({...customerForm, name: e.target.value})}
                />
              </div>
              <div>
                <Label>رقم الهاتف *</Label>
                <Input
                  value={customerForm.phone}
                  onChange={(e) => setCustomerForm({...customerForm, phone: e.target.value})}
                />
              </div>
              <div>
                <Label>اسم الشركة</Label>
                <Input
                  value={customerForm.companyName}
                  onChange={(e) => setCustomerForm({...customerForm, companyName: e.target.value})}
                />
              </div>
              <div>
                <Label>البريد الإلكتروني</Label>
                <Input
                  type="email"
                  value={customerForm.email}
                  onChange={(e) => setCustomerForm({...customerForm, email: e.target.value})}
                />
              </div>
              <div>
                <Label>العنوان</Label>
                <Input
                  value={customerForm.address}
                  onChange={(e) => setCustomerForm({...customerForm, address: e.target.value})}
                />
              </div>
              <div>
                <Label>المدينة</Label>
                <Input
                  value={customerForm.city}
                  onChange={(e) => setCustomerForm({...customerForm, city: e.target.value})}
                />
              </div>
              <div>
                <Label>نسبة الخصم %</Label>
                <Input
                  type="number"
                  value={customerForm.discount}
                  onChange={(e) => setCustomerForm({...customerForm, discount: Number(e.target.value)})}
                />
              </div>
              <div>
                <Label>حد الائتمان (ر.س)</Label>
                <Input
                  type="number"
                  value={customerForm.creditLimit}
                  onChange={(e) => setCustomerForm({...customerForm, creditLimit: Number(e.target.value)})}
                />
              </div>
              <div>
                <Label>أيام السداد</Label>
                <Input
                  type="number"
                  value={customerForm.paymentTerms}
                  onChange={(e) => setCustomerForm({...customerForm, paymentTerms: Number(e.target.value)})}
                />
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Switch
                  checked={customerForm.canReturn}
                  onCheckedChange={(checked) => setCustomerForm({...customerForm, canReturn: checked})}
                />
                <Label>السماح بالمرتجعات</Label>
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  checked={customerForm.hasPortalAccess}
                  onCheckedChange={(checked) => setCustomerForm({...customerForm, hasPortalAccess: checked})}
                />
                <Label>صلاحية الدخول للبوابة</Label>
              </div>
            </div>

            {customerForm.hasPortalAccess && (
              <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                <div>
                  <Label>اسم المستخدم</Label>
                  <Input
                    value={customerForm.portalUsername}
                    onChange={(e) => setCustomerForm({...customerForm, portalUsername: e.target.value})}
                  />
                </div>
                <div>
                  <Label>كلمة المرور</Label>
                  <Input
                    type="password"
                    value={customerForm.portalPassword}
                    onChange={(e) => setCustomerForm({...customerForm, portalPassword: e.target.value})}
                  />
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCustomerDialog(false)}>إلغاء</Button>
            <Button onClick={saveCustomer}>حفظ</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog: تفاصيل العميل */}
      <Dialog open={showCustomerDetailsDialog} onOpenChange={setShowCustomerDetailsDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>تفاصيل العميل: {selectedCustomer?.companyName || selectedCustomer?.name}</DialogTitle>
          </DialogHeader>
          {selectedCustomer && (
            <Tabs defaultValue="info" className="space-y-4">
              <TabsList>
                <TabsTrigger value="info">البيانات</TabsTrigger>
                <TabsTrigger value="orders">الطلبات</TabsTrigger>
                <TabsTrigger value="invoices">الفواتير</TabsTrigger>
                <TabsTrigger value="payments">المدفوعات</TabsTrigger>
              </TabsList>

              <TabsContent value="info">
                <div className="grid grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <TrendingUp className="w-8 h-8 mx-auto mb-2 text-green-500" />
                      <p className="text-2xl font-bold">{selectedCustomer.totalPurchases.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">إجمالي المشتريات</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <DollarSign className="w-8 h-8 mx-auto mb-2 text-blue-500" />
                      <p className="text-2xl font-bold">{selectedCustomer.totalPaid.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">إجمالي المدفوعات</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Wallet className="w-8 h-8 mx-auto mb-2 text-amber-500" />
                      <p className={`text-2xl font-bold ${selectedCustomer.currentBalance > 0 ? 'text-red-600' : 'text-green-600'}`}>
                        {selectedCustomer.currentBalance.toLocaleString()}
                      </p>
                      <p className="text-sm text-muted-foreground">الرصيد الحالي</p>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="orders">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>رقم الطلب</TableHead>
                      <TableHead>التاريخ</TableHead>
                      <TableHead>الإجمالي</TableHead>
                      <TableHead>الحالة</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {getCustomerOrders(selectedCustomer.id).map(order => (
                      <TableRow key={order.id}>
                        <TableCell className="font-mono">{order.orderNumber}</TableCell>
                        <TableCell>{new Date(order.createdAt).toLocaleDateString('ar-SA')}</TableCell>
                        <TableCell>{order.total.toLocaleString()} ر.س</TableCell>
                        <TableCell>
                          <Badge>{order.status === 'delivered' ? 'تم التسليم' : order.status}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>

              <TabsContent value="invoices">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>رقم الفاتورة</TableHead>
                      <TableHead>التاريخ</TableHead>
                      <TableHead>الإجمالي</TableHead>
                      <TableHead>المتبقي</TableHead>
                      <TableHead>الحالة</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {getCustomerInvoices(selectedCustomer.id).map(invoice => (
                      <TableRow key={invoice.id}>
                        <TableCell className="font-mono">{invoice.invoiceNumber}</TableCell>
                        <TableCell>{new Date(invoice.createdAt).toLocaleDateString('ar-SA')}</TableCell>
                        <TableCell>{invoice.total.toLocaleString()} ر.س</TableCell>
                        <TableCell className="text-red-600">{invoice.remainingAmount.toLocaleString()} ر.س</TableCell>
                        <TableCell>
                          <Badge variant={invoice.status === 'paid' ? 'default' : 'secondary'}>
                            {invoice.status === 'paid' ? 'مسددة' : invoice.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>

              <TabsContent value="payments">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>التاريخ</TableHead>
                      <TableHead>المبلغ</TableHead>
                      <TableHead>الطريقة</TableHead>
                      <TableHead>المرجع</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {getCustomerPayments(selectedCustomer.id).map(payment => (
                      <TableRow key={payment.id}>
                        <TableCell>{new Date(payment.createdAt).toLocaleDateString('ar-SA')}</TableCell>
                        <TableCell className="text-green-600 font-bold">{payment.amount.toLocaleString()} ر.س</TableCell>
                        <TableCell>{payment.method}</TableCell>
                        <TableCell>{payment.reference || '-'}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>
            </Tabs>
          )}
        </DialogContent>
      </Dialog>

      {/* Dialog: إنشاء طلب */}
      <Dialog open={showOrderDialog} onOpenChange={setShowOrderDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>إنشاء طلب جملة جديد</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label>العميل *</Label>
                <Select value={orderForm.customerId} onValueChange={(v) => setOrderForm({...orderForm, customerId: v, items: []})}>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر العميل" />
                  </SelectTrigger>
                  <SelectContent>
                    {customers.filter(c => c.status === 'active').map(c => (
                      <SelectItem key={c.id} value={c.id}>
                        {c.companyName || c.name} ({c.discount}% خصم)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>الأولوية</Label>
                <Select value={orderForm.priority} onValueChange={(v: 'low' | 'medium' | 'high') => setOrderForm({...orderForm, priority: v})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">منخفض</SelectItem>
                    <SelectItem value="medium">متوسط</SelectItem>
                    <SelectItem value="high">عالي</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>تاريخ التسليم</Label>
                <Input
                  type="date"
                  value={orderForm.deliveryDate}
                  onChange={(e) => setOrderForm({...orderForm, deliveryDate: e.target.value})}
                />
              </div>
            </div>

            {orderForm.customerId && (
              <>
                <div>
                  <Label>المنتجات</Label>
                  <div className="grid grid-cols-4 gap-2 mt-2 max-h-48 overflow-y-auto p-2 bg-muted/50 rounded-lg">
                    {products.filter(p => p.availableForWholesale && p.status === 'active').map(product => (
                      <Button
                        key={product.id}
                        variant="outline"
                        size="sm"
                        className="justify-start"
                        onClick={() => addProductToOrder(product)}
                      >
                        <Plus className="w-3 h-3 ml-1" />
                        {product.name}
                      </Button>
                    ))}
                  </div>
                </div>

                {orderForm.items.length > 0 && (
                  <div>
                    <Label>سلة الطلب</Label>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>المنتج</TableHead>
                          <TableHead>الكمية</TableHead>
                          <TableHead>السعر</TableHead>
                          <TableHead>الخصم</TableHead>
                          <TableHead>الإجمالي</TableHead>
                          <TableHead></TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {orderForm.items.map((item, index) => (
                          <TableRow key={index}>
                            <TableCell>{item.productName}</TableCell>
                            <TableCell>
                              <Input
                                type="number"
                                className="w-20"
                                value={item.quantity}
                                onChange={(e) => {
                                  const newItems = [...orderForm.items];
                                  newItems[index].quantity = Number(e.target.value);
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
                                size="sm"
                                variant="ghost"
                                onClick={() => {
                                  setOrderForm({...orderForm, items: orderForm.items.filter((_, i) => i !== index)});
                                }}
                              >
                                <Trash2 className="w-4 h-4 text-red-500" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    <div className="flex justify-end mt-4 p-4 bg-muted rounded-lg">
                      <div className="text-left">
                        <p>المجموع: {orderForm.items.reduce((s, i) => s + i.total, 0).toFixed(2)} ر.س</p>
                        <p className="text-lg font-bold">الإجمالي مع الضريبة: {(orderForm.items.reduce((s, i) => s + i.total, 0) * 1.15).toFixed(2)} ر.س</p>
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <Label>ملاحظات</Label>
                  <Textarea
                    value={orderForm.notes}
                    onChange={(e) => setOrderForm({...orderForm, notes: e.target.value})}
                  />
                </div>
              </>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowOrderDialog(false)}>إلغاء</Button>
            <Button onClick={saveOrder} disabled={!orderForm.customerId || orderForm.items.length === 0}>
              إنشاء الطلب
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog: تسجيل دفعة */}
      <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>تسجيل دفعة</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>المبلغ *</Label>
              <Input
                type="number"
                value={paymentForm.amount}
                onChange={(e) => setPaymentForm({...paymentForm, amount: Number(e.target.value)})}
              />
            </div>
            <div>
              <Label>طريقة الدفع</Label>
              <Select value={paymentForm.method} onValueChange={(v: 'cash' | 'transfer' | 'credit' | 'cheque') => setPaymentForm({...paymentForm, method: v})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cash">نقدي</SelectItem>
                  <SelectItem value="transfer">تحويل بنكي</SelectItem>
                  <SelectItem value="credit">ائتمان</SelectItem>
                  <SelectItem value="cheque">شيك</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {(paymentForm.method === 'transfer' || paymentForm.method === 'cheque') && (
              <div>
                <Label>رقم المرجع</Label>
                <Input
                  value={paymentForm.reference}
                  onChange={(e) => setPaymentForm({...paymentForm, reference: e.target.value})}
                />
              </div>
            )}
            <div>
              <Label>ملاحظات</Label>
              <Textarea
                value={paymentForm.notes}
                onChange={(e) => setPaymentForm({...paymentForm, notes: e.target.value})}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPaymentDialog(false)}>إلغاء</Button>
            <Button onClick={savePayment}>تسجيل الدفعة</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default WholesaleManagement;
