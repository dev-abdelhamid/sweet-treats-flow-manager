
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  ShoppingCart, 
  Plus, 
  Minus, 
  Package, 
  Send,
  FileText,
  RotateCcw,
  History,
  User,
  Phone,
  Building2,
  Search,
  Printer,
  Download,
  CheckCircle,
  AlertCircle,
  Trash2
} from 'lucide-react';
import { aljoudiaStore, type Product, type Order, type Return } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface WholesaleCustomer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  company?: string;
  canReturn: boolean;
  allowedProducts: string[];
  discount: number;
  creditLimit: number;
  currentBalance: number;
}

interface CartItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  discount: number;
}

// بيانات تجريبية لعملاء الجملة
const wholesaleCustomers: WholesaleCustomer[] = [
  {
    id: 'wc-1',
    name: 'شركة الخليج للتجارة',
    phone: '0501234567',
    email: 'info@gulf-trade.com',
    company: 'شركة الخليج للتجارة',
    canReturn: true,
    allowedProducts: ['prod-1', 'prod-2', 'prod-3'],
    discount: 15,
    creditLimit: 50000,
    currentBalance: 12000
  },
  {
    id: 'wc-2',
    name: 'مؤسسة النجاح',
    phone: '0559876543',
    email: 'sales@najah.com',
    company: 'مؤسسة النجاح للتموين',
    canReturn: false,
    allowedProducts: ['prod-1', 'prod-4', 'prod-5'],
    discount: 10,
    creditLimit: 30000,
    currentBalance: 5000
  },
  {
    id: 'wc-3',
    name: 'محلات الرياض',
    phone: '0551112222',
    company: 'محلات الرياض للحلويات',
    canReturn: true,
    allowedProducts: [],
    discount: 20,
    creditLimit: 100000,
    currentBalance: 45000
  }
];

const SalesPortal = () => {
  const [customer, setCustomer] = useState<WholesaleCustomer | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [returns, setReturns] = useState<Return[]>([]);
  const [returnOrderId, setReturnOrderId] = useState('');
  const [returnProducts, setReturnProducts] = useState<{productId: string; quantity: number; reason: string}[]>([]);
  const [returnReason, setReturnReason] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showInvoice, setShowInvoice] = useState(false);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  const { toast } = useToast();

  // تحميل بيانات العميل من localStorage
  useEffect(() => {
    const savedCustomer = localStorage.getItem('wholesaleCustomer');
    if (savedCustomer) {
      setCustomer(JSON.parse(savedCustomer));
    }
    loadProducts();
  }, []);

  useEffect(() => {
    if (customer) {
      loadOrders();
      loadReturns();
    }
  }, [customer]);

  const loadProducts = () => {
    const allProducts = aljoudiaStore.getProducts().filter(p => p.isActive);
    setProducts(allProducts);
  };

  const loadOrders = () => {
    if (!customer) return;
    const customerOrders = aljoudiaStore.getOrders()
      .filter(o => o.notes?.includes(customer.id))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    setOrders(customerOrders);
  };

  const loadReturns = () => {
    if (!customer) return;
    const customerReturns = aljoudiaStore.getReturns()
      .filter(r => r.notes?.includes(customer.id))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    setReturns(customerReturns);
  };

  const getAvailableProducts = () => {
    if (!customer) return [];
    if (customer.allowedProducts.length === 0) return products;
    return products.filter(p => customer.allowedProducts.includes(p.id));
  };

  const addToCart = (product: Product) => {
    const existingIndex = cart.findIndex(item => item.productId === product.id);
    const discountedPrice = product.price * (1 - customer!.discount / 100);
    
    if (existingIndex >= 0) {
      const newCart = [...cart];
      newCart[existingIndex].quantity += 1;
      setCart(newCart);
    } else {
      setCart([...cart, {
        productId: product.id,
        productName: product.name,
        quantity: 1,
        price: discountedPrice,
        discount: customer!.discount
      }]);
    }
  };

  const updateQuantity = (index: number, quantity: number) => {
    if (quantity <= 0) {
      setCart(cart.filter((_, i) => i !== index));
      return;
    }
    const newCart = [...cart];
    newCart[index].quantity = quantity;
    setCart(newCart);
  };

  const removeFromCart = (index: number) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const calculateTotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const handleSubmitOrder = () => {
    if (cart.length === 0) {
      toast({ title: "خطأ", description: "السلة فارغة", variant: "destructive" });
      return;
    }

    const orderProducts = cart.map(item => ({
      productId: item.productId,
      productName: item.productName,
      quantity: item.quantity,
      price: item.price
    }));

    const totalAmount = calculateTotal();

    const orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'> = {
      branchId: 'sales',
      branchName: `مبيعات جملة - ${customer!.name}`,
      products: orderProducts,
      totalAmount,
      status: 'pending',
      priority: 'medium',
      requestedDeliveryDate: new Date().toISOString(),
      notes: `عميل جملة: ${customer!.id} | ${customer!.name} | خصم: ${customer!.discount}%`
    };

    try {
      const newOrder = { ...orderData, id: Math.random().toString(36).substring(2) + Date.now().toString(36), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
      aljoudiaStore.addOrder(orderData);
      
      setLastOrder(newOrder as Order);
      setShowInvoice(true);
      setCart([]);
      loadOrders();

      toast({
        title: "تم إنشاء الطلب بنجاح",
        description: `رقم الطلب: ${newOrder.id.slice(0, 8)}`
      });
    } catch (error) {
      toast({ title: "خطأ", description: "حدث خطأ أثناء إنشاء الطلب", variant: "destructive" });
    }
  };

  const handleSubmitReturn = () => {
    if (!customer?.canReturn) {
      toast({ title: "خطأ", description: "هذا العميل غير مصرح له بإنشاء مرتجعات", variant: "destructive" });
      return;
    }

    if (!returnOrderId) {
      toast({ title: "خطأ", description: "يجب إدخال رقم الطلب للمرتجع", variant: "destructive" });
      return;
    }

    if (returnProducts.length === 0) {
      toast({ title: "خطأ", description: "يجب إضافة منتجات للمرتجع", variant: "destructive" });
      return;
    }

    const returnData: Omit<Return, 'id' | 'createdAt' | 'updatedAt'> = {
      branchId: 'sales',
      branchName: `مبيعات جملة - ${customer.name}`,
      products: returnProducts.map(rp => ({
        productId: rp.productId,
        productName: products.find(p => p.id === rp.productId)?.name || 'غير معروف',
        quantity: rp.quantity,
        reason: rp.reason
      })),
      reason: returnReason || 'مرتجع عميل جملة',
      status: 'pending',
      notes: `عميل جملة: ${customer.id} | رقم الطلب الأصلي: ${returnOrderId}`
    };

    try {
      aljoudiaStore.addReturn(returnData);
      
      setReturnOrderId('');
      setReturnProducts([]);
      setReturnReason('');
      loadReturns();

      toast({
        title: "تم إنشاء طلب المرتجع",
        description: "سيتم مراجعة المرتجع من قبل الإدارة"
      });
    } catch (error) {
      toast({ title: "خطأ", description: "حدث خطأ أثناء إنشاء المرتجع", variant: "destructive" });
    }
  };

  const handleLogin = (customerId: string) => {
    const foundCustomer = wholesaleCustomers.find(c => c.id === customerId);
    if (foundCustomer) {
      setCustomer(foundCustomer);
      localStorage.setItem('wholesaleCustomer', JSON.stringify(foundCustomer));
    }
  };

  const handleLogout = () => {
    setCustomer(null);
    localStorage.removeItem('wholesaleCustomer');
  };

  // صفحة تسجيل الدخول
  if (!customer) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto py-12 px-4">
          <Card className="max-w-md mx-auto">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-8 h-8 text-primary-foreground" />
              </div>
              <CardTitle>بوابة عملاء الجملة</CardTitle>
              <CardDescription>اختر حسابك للدخول</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {wholesaleCustomers.map(c => (
                <Button
                  key={c.id}
                  variant="outline"
                  className="w-full justify-start gap-3 h-auto py-4"
                  onClick={() => handleLogin(c.id)}
                >
                  <Building2 className="w-5 h-5" />
                  <div className="text-right">
                    <p className="font-semibold">{c.name}</p>
                    <p className="text-sm text-muted-foreground">{c.company}</p>
                  </div>
                </Button>
              ))}
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  const availableProducts = getAvailableProducts().filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header */}
      <div className="bg-primary text-primary-foreground py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold">{customer.name}</h1>
                <p className="text-sm opacity-80">{customer.company}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="text-lg px-4 py-2">
                خصم {customer.discount}%
              </Badge>
              <Button variant="secondary" size="sm" onClick={handleLogout}>
                تسجيل الخروج
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto py-8 px-4">
        <Tabs defaultValue="order" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="order" className="flex items-center gap-2">
              <ShoppingCart className="w-4 h-4" />
              إنشاء طلب
            </TabsTrigger>
            <TabsTrigger value="return" className="flex items-center gap-2" disabled={!customer.canReturn}>
              <RotateCcw className="w-4 h-4" />
              إنشاء مرتجع
            </TabsTrigger>
            <TabsTrigger value="orders" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              طلباتي
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center gap-2">
              <History className="w-4 h-4" />
              سجل المرتجعات
            </TabsTrigger>
          </TabsList>

          {/* Tab: إنشاء طلب */}
          <TabsContent value="order" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* قائمة المنتجات */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Package className="w-5 h-5" />
                      المنتجات المتاحة
                    </CardTitle>
                    <div className="relative mt-4">
                      <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        placeholder="البحث في المنتجات..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pr-10"
                      />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-[400px]">
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {availableProducts.map((product) => (
                          <Card key={product.id} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => addToCart(product)}>
                            <CardContent className="p-4 text-center">
                              <h4 className="font-semibold mb-2">{product.name}</h4>
                              <p className="text-muted-foreground line-through text-sm">{product.price} ر.س</p>
                              <p className="text-primary font-bold">
                                {(product.price * (1 - customer.discount / 100)).toFixed(2)} ر.س
                              </p>
                              <Button size="sm" className="mt-2 w-full">
                                <Plus className="w-4 h-4 ml-1" />
                                إضافة
                              </Button>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </div>

              {/* سلة الطلب */}
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ShoppingCart className="w-5 h-5" />
                      سلة الطلب ({cart.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {cart.length === 0 ? (
                      <p className="text-center text-muted-foreground py-8">السلة فارغة</p>
                    ) : (
                      <>
                        <ScrollArea className="h-[250px]">
                          {cart.map((item, index) => (
                            <div key={index} className="flex items-center justify-between py-2 border-b">
                              <div className="flex-1">
                                <p className="font-medium text-sm">{item.productName}</p>
                                <p className="text-sm text-muted-foreground">{item.price.toFixed(2)} ر.س</p>
                              </div>
                              <div className="flex items-center gap-2">
                                <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => updateQuantity(index, item.quantity - 1)}>
                                  <Minus className="w-3 h-3" />
                                </Button>
                                <span className="w-8 text-center">{item.quantity}</span>
                                <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => updateQuantity(index, item.quantity + 1)}>
                                  <Plus className="w-3 h-3" />
                                </Button>
                                <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive" onClick={() => removeFromCart(index)}>
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </ScrollArea>
                        <div className="border-t pt-4 space-y-2">
                          <div className="flex justify-between">
                            <span>الخصم:</span>
                            <span className="text-green-600">{customer.discount}%</span>
                          </div>
                          <div className="flex justify-between text-lg font-bold">
                            <span>الإجمالي:</span>
                            <span className="text-primary">{calculateTotal().toFixed(2)} ر.س</span>
                          </div>
                        </div>
                        <Button className="w-full" onClick={handleSubmitOrder}>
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

          {/* Tab: إنشاء مرتجع */}
          <TabsContent value="return" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <RotateCcw className="w-5 h-5" />
                  إنشاء طلب مرتجع
                </CardTitle>
                <CardDescription>
                  أدخل رقم الطلب الأصلي وحدد المنتجات المراد إرجاعها
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">رقم الطلب الأصلي (إجباري)</label>
                  <Input
                    placeholder="أدخل رقم الطلب..."
                    value={returnOrderId}
                    onChange={(e) => setReturnOrderId(e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">اختر المنتجات للإرجاع</label>
                  <Select onValueChange={(value) => {
                    const product = products.find(p => p.id === value);
                    if (product && !returnProducts.find(rp => rp.productId === value)) {
                      setReturnProducts([...returnProducts, { productId: value, quantity: 1, reason: '' }]);
                    }
                  }}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر منتج" />
                    </SelectTrigger>
                    <SelectContent>
                      {products.map(p => (
                        <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {returnProducts.length > 0 && (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>المنتج</TableHead>
                        <TableHead>الكمية</TableHead>
                        <TableHead>السبب</TableHead>
                        <TableHead></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {returnProducts.map((rp, index) => (
                        <TableRow key={index}>
                          <TableCell>{products.find(p => p.id === rp.productId)?.name}</TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              min="1"
                              value={rp.quantity}
                              onChange={(e) => {
                                const newReturnProducts = [...returnProducts];
                                newReturnProducts[index].quantity = parseInt(e.target.value) || 1;
                                setReturnProducts(newReturnProducts);
                              }}
                              className="w-20"
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              placeholder="سبب الإرجاع"
                              value={rp.reason}
                              onChange={(e) => {
                                const newReturnProducts = [...returnProducts];
                                newReturnProducts[index].reason = e.target.value;
                                setReturnProducts(newReturnProducts);
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Button size="icon" variant="ghost" className="text-destructive" onClick={() => {
                              setReturnProducts(returnProducts.filter((_, i) => i !== index));
                            }}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}

                <div>
                  <label className="text-sm font-medium">ملاحظات إضافية</label>
                  <Textarea
                    placeholder="أضف أي ملاحظات..."
                    value={returnReason}
                    onChange={(e) => setReturnReason(e.target.value)}
                  />
                </div>

                <Button onClick={handleSubmitReturn} disabled={!returnOrderId || returnProducts.length === 0}>
                  <Send className="w-4 h-4 ml-2" />
                  إرسال طلب المرتجع
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab: طلباتي */}
          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle>طلباتي</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>رقم الطلب</TableHead>
                      <TableHead>التاريخ</TableHead>
                      <TableHead>المنتجات</TableHead>
                      <TableHead>المبلغ</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>فاتورة</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {orders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-mono">#{order.id.slice(0, 8)}</TableCell>
                        <TableCell>{new Date(order.createdAt).toLocaleDateString('ar-SA')}</TableCell>
                        <TableCell>{order.products.length} منتج</TableCell>
                        <TableCell className="font-bold text-primary">{order.totalAmount} ر.س</TableCell>
                        <TableCell>
                          <Badge variant={order.status === 'completed' ? 'default' : 'secondary'}>
                            {order.status === 'pending' ? 'قيد الانتظار' : 
                             order.status === 'completed' ? 'مكتمل' : order.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button size="sm" variant="outline">
                            <Printer className="w-4 h-4 ml-1" />
                            طباعة
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab: سجل المرتجعات */}
          <TabsContent value="history">
            <Card>
              <CardHeader>
                <CardTitle>سجل المرتجعات</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>رقم المرتجع</TableHead>
                      <TableHead>التاريخ</TableHead>
                      <TableHead>المنتجات</TableHead>
                      <TableHead>الحالة</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {returns.map((ret) => (
                      <TableRow key={ret.id}>
                        <TableCell className="font-mono">#{ret.id.slice(0, 8)}</TableCell>
                        <TableCell>{new Date(ret.createdAt).toLocaleDateString('ar-SA')}</TableCell>
                        <TableCell>{ret.products.length} منتج</TableCell>
                        <TableCell>
                          <Badge variant={
                            ret.status === 'approved' ? 'default' : 
                            ret.status === 'rejected' ? 'destructive' : 'secondary'
                          }>
                            {ret.status === 'pending' ? 'قيد المراجعة' : 
                             ret.status === 'approved' ? 'تمت الموافقة' :
                             ret.status === 'rejected' ? 'مرفوض' : ret.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Dialog: الفاتورة */}
      <Dialog open={showInvoice} onOpenChange={setShowInvoice}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-center">فاتورة الطلب</DialogTitle>
          </DialogHeader>
          {lastOrder && (
            <div className="space-y-4 text-sm">
              <div className="text-center border-b pb-4">
                <h3 className="text-xl font-bold">حلويات الجودية</h3>
                <p className="text-muted-foreground">فاتورة مبيعات جملة</p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <p><strong>رقم الطلب:</strong></p>
                <p className="font-mono">#{lastOrder.id.slice(0, 8)}</p>
                <p><strong>التاريخ:</strong></p>
                <p>{new Date(lastOrder.createdAt).toLocaleDateString('ar-SA')}</p>
                <p><strong>العميل:</strong></p>
                <p>{customer.name}</p>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>المنتج</TableHead>
                    <TableHead>الكمية</TableHead>
                    <TableHead>السعر</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lastOrder.products.map((p, i) => (
                    <TableRow key={i}>
                      <TableCell>{p.productName}</TableCell>
                      <TableCell>{p.quantity}</TableCell>
                      <TableCell>{(p.price * p.quantity).toFixed(2)} ر.س</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="border-t pt-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>الإجمالي:</span>
                  <span className="text-primary">{lastOrder.totalAmount.toFixed(2)} ر.س</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button className="flex-1" onClick={() => window.print()}>
                  <Printer className="w-4 h-4 ml-2" />
                  طباعة
                </Button>
                <Button variant="outline" className="flex-1" onClick={() => setShowInvoice(false)}>
                  إغلاق
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default SalesPortal;
