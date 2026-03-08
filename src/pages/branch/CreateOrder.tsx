import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  ShoppingCart, 
  Plus, 
  Minus, 
  Package, 
  Send,
  AlertCircle,
  Search,
  Filter,
  Trash2,
  CheckCircle2,
  Clock,
  Factory,
  History
} from 'lucide-react';
import { useAljoudiaStore, type Product, type Order } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { initialProducts } from '@/data/products';
import { initialDepartments } from '@/data/departments';

interface CartItem {
  productId: string;
  productName: string;
  quantity: number;
  unit: 'piece' | 'kg' | 'box';
  price: number;
  notes?: string;
}

const CreateOrder = () => {
  const { language, dir } = useLanguage();
  const store = useAljoudiaStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [notes, setNotes] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [requestedDate, setRequestedDate] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const { toast } = useToast();

  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  const branchId = currentUser.branchId || 'branch-1';
  const branch = store.getBranches().find(b => b.id === branchId);

  useEffect(() => {
    loadProducts();
    loadRecentOrders();
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setRequestedDate(tomorrow.toISOString().split('T')[0]);
  }, []);

  const loadProducts = () => {
    const storeProducts = store.getProducts().filter(p => p.isActive && p.availableForBranches !== false);
    const branchProducts = storeProducts.map(p => ({ ...p, price: p.priceInternal || p.price }));
      setProducts(storeProducts);
    } else {
      // استخدام البيانات المحلية
      setProducts(initialProducts.map(p => ({
        id: p.id,
        name: p.name,
        category: p.category,
        price: p.pricing.retail,
        description: p.description,
        image: p.image,
        departmentId: p.departmentId,
        isActive: p.status === 'active',
        createdAt: p.createdAt,
        updatedAt: p.updatedAt,
      })));
    }
  };

  const loadRecentOrders = () => {
    const orders = store.getOrders()
      .filter(o => o.branchId === branchId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);
    setRecentOrders(orders);
  };

  const addToCart = (product: Product, unit: 'piece' | 'kg' | 'box' = 'piece') => {
    const existingIndex = cart.findIndex(item => item.productId === product.id && item.unit === unit);
    
    if (existingIndex >= 0) {
      const newCart = [...cart];
      newCart[existingIndex].quantity += 1;
      setCart(newCart);
    } else {
      setCart([...cart, {
        productId: product.id,
        productName: product.name,
        quantity: 1,
        unit,
        price: product.price,
      }]);
    }
    
    toast({
      title: "تمت الإضافة",
      description: `تم إضافة ${product.name} للسلة`,
    });
  };

  const updateCartQuantity = (index: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(index);
      return;
    }
    const newCart = [...cart];
    newCart[index].quantity = quantity;
    setCart(newCart);
  };

  const updateCartUnit = (index: number, unit: 'piece' | 'kg' | 'box') => {
    const newCart = [...cart];
    newCart[index].unit = unit;
    setCart(newCart);
  };

  const updateCartNotes = (index: number, notes: string) => {
    const newCart = [...cart];
    newCart[index].notes = notes;
    setCart(newCart);
  };

  const removeFromCart = (index: number) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const clearCart = () => {
    setCart([]);
    setNotes('');
    setPriority('medium');
  };

  const handleSubmitOrder = () => {
    if (cart.length === 0) {
      toast({
        title: "خطأ",
        description: "يجب اختيار منتج واحد على الأقل",
        variant: "destructive"
      });
      return;
    }

    if (!requestedDate) {
      toast({
        title: "خطأ",
        description: "يجب تحديد تاريخ التسليم المطلوب",
        variant: "destructive"
      });
      return;
    }

    const orderProducts = cart.map(item => ({
      productId: item.productId,
      productName: `${item.productName} (${item.unit === 'piece' ? 'حبة' : item.unit === 'kg' ? 'كيلو' : 'صندوق'})`,
      quantity: item.quantity,
      price: item.price,
      unit: item.unit,
      notes: item.notes
    }));

    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'> = {
      branchId,
      branchName: branch?.name || 'فرع غير محدد',
      products: orderProducts,
      totalAmount,
      status: 'pending',
      priority,
      requestedDeliveryDate: new Date(requestedDate).toISOString(),
      notes: notes || undefined
    };

    try {
      store.addOrder(orderData);
      
      store.addNotification({
        userId: 'technical',
        title: 'طلب جديد من الفرع',
        message: `طلب جديد من ${branch?.name} بقيمة ${totalAmount} ريال - ${cart.length} منتج`,
        type: 'info',
        isRead: false,
      });

      toast({
        title: "تم إرسال الطلب بنجاح",
        description: "سيتم مراجعة طلبك من قبل الإدارة التقنية"
      });

      // إعادة تعيين النموذج
      clearCart();
      loadRecentOrders();
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setRequestedDate(tomorrow.toISOString().split('T')[0]);

    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء إرسال الطلب",
        variant: "destructive"
      });
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = [...new Set(products.map(p => p.category))];
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
      pending: { label: 'قيد الانتظار', variant: 'secondary' },
      approved: { label: 'تمت الموافقة', variant: 'default' },
      in_progress: { label: 'قيد التنفيذ', variant: 'outline' },
      ready: { label: 'جاهز', variant: 'default' },
      delivered: { label: 'تم التسليم', variant: 'default' },
      cancelled: { label: 'ملغي', variant: 'destructive' },
    };
    const config = statusConfig[status] || { label: status, variant: 'secondary' };
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  return (
    <DashboardLayout title="إنشاء طلب للمصنع" subtitle="إضافة طلب منتجات جديد للفرع">
      <Tabs defaultValue="create" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="create" className="flex items-center gap-2">
            <Factory className="w-4 h-4" />
            إنشاء طلب جديد
          </TabsTrigger>
          <TabsTrigger value="cart" className="flex items-center gap-2">
            <ShoppingCart className="w-4 h-4" />
            السلة ({totalItems})
          </TabsTrigger>
          <TabsTrigger value="history" className="flex items-center gap-2">
            <History className="w-4 h-4" />
            الطلبات السابقة
          </TabsTrigger>
        </TabsList>

        {/* Tab: إنشاء طلب جديد */}
        <TabsContent value="create" className="space-y-6">
          {/* إحصائيات سريعة */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">عدد المنتجات</p>
                    <p className="text-2xl font-bold text-primary">{totalItems}</p>
                  </div>
                  <Package className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">إجمالي القيمة</p>
                    <p className="text-2xl font-bold text-green-600">{totalAmount} ر.س</p>
                  </div>
                  <ShoppingCart className="w-8 h-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-amber-500/10 to-amber-500/5 border-amber-500/20">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">أولوية الطلب</p>
                    <Badge 
                      className={
                        priority === 'high' ? 'bg-red-100 text-red-800' :
                        priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }
                    >
                      {priority === 'high' ? 'عالية' : priority === 'medium' ? 'متوسطة' : 'منخفضة'}
                    </Badge>
                  </div>
                  <AlertCircle className={`w-8 h-8 ${
                    priority === 'high' ? 'text-red-600' :
                    priority === 'medium' ? 'text-yellow-600' :
                    'text-green-600'
                  }`} />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">تاريخ التسليم</p>
                    <p className="text-lg font-bold text-blue-600">
                      {requestedDate ? new Date(requestedDate).toLocaleDateString('ar-SA') : 'غير محدد'}
                    </p>
                  </div>
                  <Clock className="w-8 h-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* فلترة المنتجات */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="w-5 h-5" />
                البحث والفلترة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <div className="relative">
                    <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="البحث في المنتجات..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pr-10"
                    />
                  </div>
                </div>
                <div>
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger>
                      <Filter className="w-4 h-4 ml-2" />
                      <SelectValue placeholder="جميع الفئات" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">جميع الفئات</SelectItem>
                      {categories.map(category => (
                        <SelectItem key={category} value={category}>{category}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* قائمة المنتجات */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5" />
                المنتجات المتاحة ({filteredProducts.length})
              </CardTitle>
              <CardDescription>
                اختر المنتجات وحدد الكمية والوحدة المناسبة
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px]">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredProducts.map((product) => (
                    <Card key={product.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex flex-col gap-3">
                          <div>
                            <h4 className="font-semibold text-foreground">{product.name}</h4>
                            <Badge variant="outline" className="mt-1">{product.category}</Badge>
                          </div>
                          <p className="text-lg font-bold text-primary">{product.price} ر.س</p>
                          <div className="grid grid-cols-3 gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => addToCart(product, 'piece')}
                              className="text-xs"
                            >
                              <Plus className="w-3 h-3 ml-1" />
                              حبة
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => addToCart(product, 'kg')}
                              className="text-xs"
                            >
                              <Plus className="w-3 h-3 ml-1" />
                              كيلو
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => addToCart(product, 'box')}
                              className="text-xs"
                            >
                              <Plus className="w-3 h-3 ml-1" />
                              صندوق
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab: السلة */}
        <TabsContent value="cart" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  سلة الطلب ({cart.length} منتج)
                </CardTitle>
                {cart.length > 0 && (
                  <Button variant="destructive" size="sm" onClick={clearCart}>
                    <Trash2 className="w-4 h-4 ml-2" />
                    إفراغ السلة
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingCart className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">السلة فارغة</p>
                  <p className="text-sm text-muted-foreground">أضف منتجات من قائمة المنتجات المتاحة</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">المنتج</TableHead>
                      <TableHead className="text-right">الوحدة</TableHead>
                      <TableHead className="text-center">الكمية</TableHead>
                      <TableHead className="text-right">السعر</TableHead>
                      <TableHead className="text-right">ملاحظات</TableHead>
                      <TableHead className="text-center">حذف</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {cart.map((item, index) => (
                      <TableRow key={`${item.productId}-${item.unit}-${index}`}>
                        <TableCell className="font-medium">{item.productName}</TableCell>
                        <TableCell>
                          <Select 
                            value={item.unit} 
                            onValueChange={(value: 'piece' | 'kg' | 'box') => updateCartUnit(index, value)}
                          >
                            <SelectTrigger className="w-24">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="piece">حبة</SelectItem>
                              <SelectItem value="kg">كيلو</SelectItem>
                              <SelectItem value="box">صندوق</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell className="text-center">
                          <div className="flex items-center justify-center gap-2">
                            <Button
                              size="icon"
                              variant="outline"
                              className="h-8 w-8"
                              onClick={() => updateCartQuantity(index, item.quantity - 1)}
                            >
                              <Minus className="w-4 h-4" />
                            </Button>
                            <Input
                              type="number"
                              value={item.quantity}
                              onChange={(e) => updateCartQuantity(index, parseInt(e.target.value) || 0)}
                              className="w-16 text-center"
                              min="1"
                            />
                            <Button
                              size="icon"
                              variant="outline"
                              className="h-8 w-8"
                              onClick={() => updateCartQuantity(index, item.quantity + 1)}
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium text-primary">
                          {item.price * item.quantity} ر.س
                        </TableCell>
                        <TableCell>
                          <Input
                            placeholder="ملاحظات..."
                            value={item.notes || ''}
                            onChange={(e) => updateCartNotes(index, e.target.value)}
                            className="w-32"
                          />
                        </TableCell>
                        <TableCell className="text-center">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="text-destructive hover:text-destructive"
                            onClick={() => removeFromCart(index)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>

          {/* تفاصيل الطلب */}
          {cart.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>تفاصيل الطلب</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-1 block">
                      تاريخ التسليم المطلوب
                    </label>
                    <Input
                      type="date"
                      value={requestedDate}
                      onChange={(e) => setRequestedDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-1 block">
                      أولوية الطلب
                    </label>
                    <Select value={priority} onValueChange={(value: 'low' | 'medium' | 'high') => setPriority(value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">منخفضة</SelectItem>
                        <SelectItem value="medium">متوسطة</SelectItem>
                        <SelectItem value="high">عالية (مستعجل)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-muted-foreground mb-1 block">
                    ملاحظات عامة (اختياري)
                  </label>
                  <Textarea
                    placeholder="أي ملاحظات إضافية حول الطلب..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                  />
                </div>

                {/* ملخص الطلب */}
                <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">عدد المنتجات:</span>
                    <span className="font-semibold">{cart.length} منتج</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">إجمالي الكميات:</span>
                    <span className="font-semibold">{totalItems} وحدة</span>
                  </div>
                  <div className="flex justify-between text-lg border-t pt-2">
                    <span className="font-semibold">الإجمالي:</span>
                    <span className="font-bold text-primary">{totalAmount} ر.س</span>
                  </div>
                </div>

                <div className="flex justify-end gap-4 pt-4 border-t">
                  <Button variant="outline" onClick={clearCart}>
                    إلغاء
                  </Button>
                  <Button
                    onClick={handleSubmitOrder}
                    className="bg-primary hover:bg-primary/90"
                    disabled={cart.length === 0}
                  >
                    <Send className="w-4 h-4 ml-2" />
                    إرسال الطلب للمصنع
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Tab: الطلبات السابقة */}
        <TabsContent value="history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="w-5 h-5" />
                آخر الطلبات
              </CardTitle>
            </CardHeader>
            <CardContent>
              {recentOrders.length === 0 ? (
                <div className="text-center py-12">
                  <History className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">لا توجد طلبات سابقة</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">رقم الطلب</TableHead>
                      <TableHead className="text-right">التاريخ</TableHead>
                      <TableHead className="text-right">المنتجات</TableHead>
                      <TableHead className="text-right">القيمة</TableHead>
                      <TableHead className="text-right">الحالة</TableHead>
                      <TableHead className="text-center">إعادة الطلب</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentOrders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-mono text-sm">
                          #{order.id.slice(0, 8)}
                        </TableCell>
                        <TableCell>
                          {new Date(order.createdAt).toLocaleDateString('ar-SA')}
                        </TableCell>
                        <TableCell>{order.products.length} منتج</TableCell>
                        <TableCell className="font-medium text-primary">
                          {order.totalAmount} ر.س
                        </TableCell>
                        <TableCell>{getStatusBadge(order.status)}</TableCell>
                        <TableCell className="text-center">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              // إعادة إنشاء نفس الطلب
                              const newCart: CartItem[] = order.products.map(p => ({
                                productId: p.productId,
                                productName: p.productName.replace(/ \(.*\)$/, ''),
                                quantity: p.quantity,
                                unit: 'piece' as const,
                                price: p.price,
                              }));
                              setCart(newCart);
                              toast({
                                title: "تم نسخ الطلب",
                                description: "يمكنك تعديل الطلب قبل إرساله",
                              });
                            }}
                          >
                            <CheckCircle2 className="w-4 h-4 ml-1" />
                            إعادة الطلب
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
};

export default CreateOrder;
