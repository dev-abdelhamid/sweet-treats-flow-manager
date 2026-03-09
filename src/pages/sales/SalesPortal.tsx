import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  ShoppingCart, Plus, Minus, Package, Send, FileText, RotateCcw, 
  History, Search, Trash2, Building2, Phone, Mail, DollarSign,
  CheckCircle, Clock, AlertCircle, Printer, Eye, Users
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAljoudiaStore, type Product } from '@/store/aljoudiaStore';
import { initialDepartments } from '@/data/departments';
import { 
  initialWholesaleCustomers, initialWholesaleOrders, 
  generateOrderNumber, generateReturnNumber,
  type WholesaleCustomer, type WholesaleOrder, type WholesaleOrderItem
} from '@/data/wholesaleCustomers';

interface CartItem {
  productId: string;
  productCode: string;
  productName: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  discount: number;
  total: number;
}

const SalesPortal = () => {
  const { toast } = useToast();
  const currentUser = useAljoudiaStore(state => state.currentUser);
  const storeProducts = useAljoudiaStore(state => state.products);

  // State
  const [selectedCustomer, setSelectedCustomer] = useState<WholesaleCustomer | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<WholesaleOrder[]>(initialWholesaleOrders);
  const [searchTerm, setSearchTerm] = useState('');
  const [showInvoice, setShowInvoice] = useState(false);
  const [lastOrder, setLastOrder] = useState<WholesaleOrder | null>(null);

  // Return state
  const [showReturnDialog, setShowReturnDialog] = useState(false);
  const [returnOrderNumber, setReturnOrderNumber] = useState('');
  const [returnItems, setReturnItems] = useState<{ productId: string; productName: string; quantity: number; reason: string }[]>([]);
  const [returnReason, setReturnReason] = useState('');

  // المنتجات المتاحة للمبيعات (من الـ store مباشرة)
  const availableProducts = storeProducts.filter(p => 
    p.isActive && 
    (p.availableForWholesale || p.availableForBranches) &&
    (p.name.includes(searchTerm) || (p.code || '').includes(searchTerm) || (p.nameEn || '').toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getDeptName = (product: Product) => {
    const dept = initialDepartments.find(d => d.id === product.departmentId);
    return dept?.name || product.category || '-';
  };

  const getCustomerPrice = (product: Product) => {
    const basePrice = product.priceWholesale || product.price;
    if (!selectedCustomer) return basePrice;
    const discountedPrice = basePrice * (1 - selectedCustomer.discount / 100);
    return Math.round(discountedPrice * 100) / 100;
  };

  const addToCart = (product: Product) => {
    if (!selectedCustomer) {
      toast({ title: 'خطأ', description: 'اختر العميل أولاً', variant: 'destructive' });
      return;
    }

    const price = getCustomerPrice(product);
    
    setCart(prev => {
      const existing = prev.findIndex(c => c.productId === product.id);
      if (existing >= 0) {
        const updated = [...prev];
        updated[existing].quantity += 1;
        updated[existing].total = updated[existing].quantity * updated[existing].unitPrice;
        return updated;
      }
      return [...prev, {
        productId: product.id,
        productCode: product.code || '',
        productName: product.name,
        quantity: 1,
        unit: product.unit || 'قطعة',
        unitPrice: price,
        discount: selectedCustomer.discount,
        total: price,
      }];
    });
  };

  const updateQuantity = (index: number, qty: number) => {
    if (qty <= 0) {
      setCart(prev => prev.filter((_, i) => i !== index));
      return;
    }
    setCart(prev => {
      const updated = [...prev];
      updated[index].quantity = qty;
      updated[index].total = qty * updated[index].unitPrice;
      return updated;
    });
  };

  const subtotal = cart.reduce((sum, item) => sum + item.total, 0);
  const taxAmount = subtotal * 0.15;
  const total = subtotal + taxAmount;

  const submitOrder = () => {
    if (!selectedCustomer || cart.length === 0) {
      toast({ title: 'خطأ', description: 'اختر عميل وأضف منتجات', variant: 'destructive' });
      return;
    }

    const newOrder: WholesaleOrder = {
      id: `wo_${Date.now()}`,
      orderNumber: generateOrderNumber(),
      customerId: selectedCustomer.id,
      customerName: selectedCustomer.companyName || selectedCustomer.name,
      items: cart,
      subtotal,
      discount: selectedCustomer.discount,
      discountAmount: 0,
      tax: 15,
      taxAmount,
      total,
      status: 'pending',
      priority: 'medium',
      deliveryAddress: selectedCustomer.address,
      notes: `طلب من موظف مبيعات: ${currentUser?.name || 'غير معروف'}`,
      createdBy: currentUser?.id || 'sales',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Also add to main store as order
    useAljoudiaStore.getState().addOrder({
      branchId: 'branch-sales',
      branchName: `جملة: ${selectedCustomer.companyName || selectedCustomer.name}`,
      channel: 'factory_wholesale',
      products: cart.map(item => ({
        productId: item.productId,
        productName: item.productName,
        quantity: item.quantity,
        price: item.unitPrice,
      })),
      totalAmount: total,
      status: 'pending',
      priority: 'medium',
      requestedDeliveryDate: new Date(Date.now() + 2 * 86400000).toISOString(),
      notes: `طلب جملة - ${selectedCustomer.companyName} - ${newOrder.orderNumber}`,
    });

    setOrders(prev => [newOrder, ...prev]);
    setLastOrder(newOrder);
    setShowInvoice(true);
    setCart([]);
    toast({ title: 'تم إنشاء الطلب', description: `رقم الطلب: ${newOrder.orderNumber}` });
  };

  const submitReturn = () => {
    if (!selectedCustomer) {
      toast({ title: 'خطأ', description: 'اختر العميل أولاً', variant: 'destructive' });
      return;
    }
    if (!selectedCustomer.canReturn) {
      toast({ title: 'غير مسموح', description: 'هذا العميل غير مصرح له بالمرتجعات', variant: 'destructive' });
      return;
    }
    if (!returnOrderNumber.trim()) {
      toast({ title: 'خطأ', description: 'رقم الطلب الأصلي مطلوب', variant: 'destructive' });
      return;
    }
    if (returnItems.length === 0) {
      toast({ title: 'خطأ', description: 'أضف منتجات للمرتجع', variant: 'destructive' });
      return;
    }

    toast({ title: 'تم إرسال المرتجع', description: `مرتجع مرتبط بالطلب: ${returnOrderNumber}` });
    setShowReturnDialog(false);
    setReturnOrderNumber('');
    setReturnItems([]);
    setReturnReason('');
  };

  const getStatusBadge = (status: string) => {
    const map: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
      pending: { label: 'قيد المراجعة', variant: 'secondary' },
      approved: { label: 'معتمد', variant: 'default' },
      processing: { label: 'قيد التنفيذ', variant: 'outline' },
      ready: { label: 'جاهز', variant: 'default' },
      delivered: { label: 'تم التسليم', variant: 'default' },
      cancelled: { label: 'ملغي', variant: 'destructive' },
    };
    return map[status] || { label: status, variant: 'secondary' as const };
  };

  const customerOrders = selectedCustomer 
    ? orders.filter(o => o.customerId === selectedCustomer.id)
    : orders;

  return (
    <DashboardLayout title="لوحة المبيعات" subtitle={`مرحباً ${currentUser?.name || 'موظف المبيعات'} — إدارة طلبات الجملة والعملاء`}>
      <div className="space-y-6">
        {/* اختيار العميل */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Users className="w-5 h-5" />
              اختر العميل
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {initialWholesaleCustomers.filter(c => c.status === 'active').map(customer => (
                <Card 
                  key={customer.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${selectedCustomer?.id === customer.id ? 'ring-2 ring-primary bg-primary/5' : ''}`}
                  onClick={() => { setSelectedCustomer(customer); setCart([]); }}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                        <Building2 className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-sm truncate">{customer.companyName || customer.name}</h4>
                        <p className="text-xs text-muted-foreground">{customer.city} | خصم {customer.discount}%</p>
                      </div>
                      {selectedCustomer?.id === customer.id && (
                        <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                      )}
                    </div>
                    <div className="mt-2 flex gap-2">
                      <Badge variant="outline" className="text-xs">
                        {customer.canReturn ? '✅ مرتجع' : '❌ بدون مرتجع'}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        رصيد: {customer.currentBalance.toLocaleString()} ر.س
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="order" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="order">
              <ShoppingCart className="w-4 h-4 ml-2" />
              إنشاء طلب
            </TabsTrigger>
            <TabsTrigger value="return" disabled={!selectedCustomer?.canReturn}>
              <RotateCcw className="w-4 h-4 ml-2" />
              مرتجع
            </TabsTrigger>
            <TabsTrigger value="orders">
              <FileText className="w-4 h-4 ml-2" />
              الطلبات
            </TabsTrigger>
            <TabsTrigger value="customers">
              <Users className="w-4 h-4 ml-2" />
              العملاء
            </TabsTrigger>
          </TabsList>

          {/* إنشاء طلب */}
          <TabsContent value="order">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* المنتجات */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">المنتجات المتاحة ({availableProducts.length})</CardTitle>
                    <div className="relative mt-2">
                      <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        placeholder="بحث بالاسم أو الكود..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pr-10"
                      />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-[400px]">
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {availableProducts.map(product => (
                          <Card 
                            key={product.id} 
                            className="hover:shadow-md transition-shadow cursor-pointer"
                            onClick={() => addToCart(product)}
                          >
                            <CardContent className="p-3 text-center">
                              <p className="text-xs text-muted-foreground">{product.code || '-'}</p>
                              <h4 className="font-semibold text-sm mt-1">{product.name}</h4>
                              <Badge variant="outline" className="text-xs mt-1">{getDeptName(product)}</Badge>
                              {selectedCustomer ? (
                                <>
                                  <p className="text-xs text-muted-foreground line-through mt-1">{product.priceWholesale || product.price} ر.س</p>
                                  <p className="text-primary font-bold text-sm">{getCustomerPrice(product)} ر.س</p>
                                </>
                              ) : (
                                <p className="text-primary font-bold text-sm mt-1">{product.priceWholesale || product.price} ر.س</p>
                              )}
                              <p className="text-xs text-muted-foreground">{product.unit || 'قطعة'}</p>
                              <Button size="sm" className="mt-2 w-full text-xs" disabled={!selectedCustomer}>
                                <Plus className="w-3 h-3 ml-1" />
                                إضافة
                              </Button>
                            </CardContent>
                          </Card>
                        ))}
                        {availableProducts.length === 0 && (
                          <div className="col-span-3 text-center py-8 text-muted-foreground">
                            لا توجد منتجات متاحة
                          </div>
                        )}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </div>

              {/* السلة */}
              <div>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <ShoppingCart className="w-4 h-4" />
                      السلة ({cart.length})
                    </CardTitle>
                    {selectedCustomer && (
                      <p className="text-sm text-muted-foreground">{selectedCustomer.companyName} — خصم {selectedCustomer.discount}%</p>
                    )}
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {cart.length === 0 ? (
                      <p className="text-center text-muted-foreground py-8 text-sm">السلة فارغة</p>
                    ) : (
                      <>
                        <ScrollArea className="h-[250px]">
                          {cart.map((item, index) => (
                            <div key={index} className="flex items-center justify-between py-2 border-b">
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-sm truncate">{item.productName}</p>
                                <p className="text-xs text-muted-foreground">{item.unitPrice} ر.س × {item.quantity} {item.unit}</p>
                              </div>
                              <div className="flex items-center gap-1">
                                <Button size="icon" variant="outline" className="h-6 w-6" onClick={() => updateQuantity(index, item.quantity - 1)}>
                                  <Minus className="w-3 h-3" />
                                </Button>
                                <Input
                                  type="number"
                                  className="w-14 h-6 text-center text-sm p-0"
                                  value={item.quantity}
                                  step={item.unit === 'كيلو' ? 0.25 : 1}
                                  min={item.unit === 'كيلو' ? 0.25 : 1}
                                  onChange={(e) => updateQuantity(index, Number(e.target.value))}
                                />
                                <Button size="icon" variant="outline" className="h-6 w-6" onClick={() => updateQuantity(index, item.quantity + 1)}>
                                  <Plus className="w-3 h-3" />
                                </Button>
                                <Button size="icon" variant="ghost" className="h-6 w-6 text-destructive" onClick={() => updateQuantity(index, 0)}>
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </ScrollArea>

                        <div className="border-t pt-3 space-y-1">
                          <div className="flex justify-between text-sm">
                            <span>المجموع الفرعي:</span>
                            <span className="font-mono">{subtotal.toFixed(2)} ر.س</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>الضريبة (15%):</span>
                            <span className="font-mono">{taxAmount.toFixed(2)} ر.س</span>
                          </div>
                          <div className="flex justify-between font-bold text-lg border-t pt-2">
                            <span>الإجمالي:</span>
                            <span className="text-primary">{total.toFixed(2)} ر.س</span>
                          </div>
                        </div>

                        <Button className="w-full" onClick={submitOrder}>
                          <Send className="w-4 h-4 ml-2" />
                          إرسال الطلب
                        </Button>
                      </>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* المرتجع */}
          <TabsContent value="return">
            <Card>
              <CardHeader>
                <CardTitle>إنشاء طلب مرتجع</CardTitle>
                <CardDescription>رقم الطلب الأصلي إلزامي عند إنشاء مرتجع</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 max-w-xl">
                <div>
                  <Label className="text-sm font-medium">
                    رقم الطلب الأصلي <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    placeholder="مثال: WO-2024-001"
                    value={returnOrderNumber}
                    onChange={(e) => setReturnOrderNumber(e.target.value)}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium">المنتجات المرتجعة</Label>
                  <div className="space-y-2 mt-2">
                    {returnItems.map((item, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 border rounded">
                        <span className="flex-1 text-sm">{item.productName}</span>
                        <Input 
                          type="number" 
                          className="w-20" 
                          value={item.quantity}
                          onChange={(e) => {
                            const updated = [...returnItems];
                            updated[index].quantity = Number(e.target.value);
                            setReturnItems(updated);
                          }}
                        />
                        <Button size="icon" variant="ghost" className="text-destructive" onClick={() => setReturnItems(prev => prev.filter((_, i) => i !== index))}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                    <Select onValueChange={(val) => {
                      const product = storeProducts.find(p => p.id === val);
                      if (product) {
                        setReturnItems(prev => [...prev, { productId: product.id, productName: product.name, quantity: 1, reason: '' }]);
                      }
                    }}>
                      <SelectTrigger>
                        <SelectValue placeholder="إضافة منتج للمرتجع..." />
                      </SelectTrigger>
                      <SelectContent>
                        {storeProducts.filter(p => p.isActive).map(p => (
                          <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium">سبب المرتجع</Label>
                  <Textarea
                    placeholder="اذكر سبب المرتجع..."
                    value={returnReason}
                    onChange={(e) => setReturnReason(e.target.value)}
                    className="mt-1"
                  />
                </div>

                <Button onClick={submitReturn} disabled={!returnOrderNumber || returnItems.length === 0}>
                  <Send className="w-4 h-4 ml-2" />
                  إرسال المرتجع
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* الطلبات */}
          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle>سجل الطلبات</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">رقم الطلب</TableHead>
                      <TableHead className="text-right">العميل</TableHead>
                      <TableHead className="text-center">المنتجات</TableHead>
                      <TableHead className="text-center">الإجمالي</TableHead>
                      <TableHead className="text-center">الحالة</TableHead>
                      <TableHead className="text-center">التاريخ</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {customerOrders.map(order => {
                      const status = getStatusBadge(order.status);
                      return (
                        <TableRow key={order.id}>
                          <TableCell className="font-mono text-sm">{order.orderNumber}</TableCell>
                          <TableCell>{order.customerName}</TableCell>
                          <TableCell className="text-center">{order.items.length} منتج</TableCell>
                          <TableCell className="text-center font-mono">{order.total.toFixed(2)} ر.س</TableCell>
                          <TableCell className="text-center">
                            <Badge variant={status.variant}>{status.label}</Badge>
                          </TableCell>
                          <TableCell className="text-center text-sm text-muted-foreground">
                            {new Date(order.createdAt).toLocaleDateString('ar-SA')}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                    {customerOrders.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                          لا توجد طلبات
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* العملاء */}
          <TabsContent value="customers">
            <Card>
              <CardHeader>
                <CardTitle>عملاء الجملة</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">الكود</TableHead>
                      <TableHead className="text-right">الشركة</TableHead>
                      <TableHead className="text-right">المدينة</TableHead>
                      <TableHead className="text-center">الخصم</TableHead>
                      <TableHead className="text-center">حد الائتمان</TableHead>
                      <TableHead className="text-center">الرصيد</TableHead>
                      <TableHead className="text-center">المرتجع</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {initialWholesaleCustomers.map(customer => (
                      <TableRow key={customer.id}>
                        <TableCell className="font-mono">{customer.code}</TableCell>
                        <TableCell className="font-medium">{customer.companyName || customer.name}</TableCell>
                        <TableCell>{customer.city}</TableCell>
                        <TableCell className="text-center">
                          <Badge variant="outline">{customer.discount}%</Badge>
                        </TableCell>
                        <TableCell className="text-center font-mono">{customer.creditLimit.toLocaleString()}</TableCell>
                        <TableCell className="text-center">
                          <span className={customer.currentBalance > 0 ? 'text-destructive font-bold' : 'text-green-600'}>
                            {customer.currentBalance.toLocaleString()} ر.س
                          </span>
                        </TableCell>
                        <TableCell className="text-center">
                          {customer.canReturn ? (
                            <Badge className="bg-green-100 text-green-800">مسموح</Badge>
                          ) : (
                            <Badge variant="secondary">غير مسموح</Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* فاتورة */}
        {showInvoice && lastOrder && (
          <Dialog open={showInvoice} onOpenChange={setShowInvoice}>
            <DialogContent className="max-w-lg" dir="rtl">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  فاتورة الطلب
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="flex justify-between border-b pb-3">
                  <div>
                    <p className="font-bold text-lg">مصنع الجودية للحلويات</p>
                    <p className="text-sm text-muted-foreground">فاتورة مبيعات جملة</p>
                  </div>
                  <div className="text-left">
                    <p className="font-mono font-bold">{lastOrder.orderNumber}</p>
                    <p className="text-sm text-muted-foreground">{new Date(lastOrder.createdAt).toLocaleDateString('ar-SA')}</p>
                  </div>
                </div>
                <div className="bg-muted/50 p-3 rounded">
                  <p className="font-medium">{lastOrder.customerName}</p>
                  <p className="text-sm text-muted-foreground">{lastOrder.deliveryAddress}</p>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">المنتج</TableHead>
                      <TableHead className="text-center">الكمية</TableHead>
                      <TableHead className="text-center">السعر</TableHead>
                      <TableHead className="text-center">الإجمالي</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {lastOrder.items.map((item, i) => (
                      <TableRow key={i}>
                        <TableCell>{item.productName}</TableCell>
                        <TableCell className="text-center">{item.quantity} {item.unit}</TableCell>
                        <TableCell className="text-center font-mono">{item.unitPrice}</TableCell>
                        <TableCell className="text-center font-mono">{item.total.toFixed(2)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <div className="border-t pt-3 space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>المجموع:</span><span className="font-mono">{lastOrder.subtotal.toFixed(2)} ر.س</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>الضريبة (15%):</span><span className="font-mono">{lastOrder.taxAmount.toFixed(2)} ر.س</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg border-t pt-2">
                    <span>الإجمالي:</span><span className="text-primary">{lastOrder.total.toFixed(2)} ر.س</span>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowInvoice(false)}>إغلاق</Button>
                <Button onClick={() => window.print()}>
                  <Printer className="w-4 h-4 ml-2" />
                  طباعة
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </DashboardLayout>
  );
};

export default SalesPortal;
