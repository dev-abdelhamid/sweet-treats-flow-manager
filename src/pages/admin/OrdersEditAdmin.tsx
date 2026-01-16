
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
import { Textarea } from '@/components/ui/textarea';
import { 
  Edit, 
  Plus, 
  Minus, 
  Trash2,
  Search,
  AlertTriangle,
  CheckCircle,
  Save,
  History,
  Building2,
  Package,
  Clock
} from 'lucide-react';
import { aljoudiaStore, type Order, type Product } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

interface OrderEditLog {
  orderId: string;
  editedBy: string;
  editedAt: string;
  changes: string;
  previousValue: string;
  newValue: string;
}

const OrdersEditAdmin = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [branchFilter, setBranchFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editedProducts, setEditedProducts] = useState<Order['products']>([]);
  const [editReason, setEditReason] = useState('');
  const [editLogs, setEditLogs] = useState<OrderEditLog[]>([]);
  const { toast } = useToast();

  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  const branches = aljoudiaStore.getBranches();

  useEffect(() => {
    loadOrders();
    loadProducts();
    loadEditLogs();
  }, []);

  const loadOrders = () => {
    const allOrders = aljoudiaStore.getOrders()
      .filter(o => o.status === 'pending' || o.status === 'approved')
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    setOrders(allOrders);
  };

  const loadProducts = () => {
    setProducts(aljoudiaStore.getProducts().filter(p => p.isActive));
  };

  const loadEditLogs = () => {
    // تحميل سجل التعديلات من localStorage
    const logs = JSON.parse(localStorage.getItem('orderEditLogs') || '[]');
    setEditLogs(logs);
  };

  const saveEditLog = (log: OrderEditLog) => {
    const logs = [...editLogs, log];
    setEditLogs(logs);
    localStorage.setItem('orderEditLogs', JSON.stringify(logs));
  };

  const openEditDialog = (order: Order) => {
    setSelectedOrder(order);
    setEditedProducts([...order.products]);
    setEditReason('');
    setIsEditDialogOpen(true);
  };

  const updateProductQuantity = (index: number, quantity: number) => {
    if (quantity < 0) return;
    const newProducts = [...editedProducts];
    newProducts[index].quantity = quantity;
    setEditedProducts(newProducts);
  };

  const updateProductUnit = (index: number, productName: string) => {
    const newProducts = [...editedProducts];
    // تحديث اسم المنتج ليعكس الوحدة الجديدة
    const baseName = newProducts[index].productName.replace(/ \(.*\)$/, '');
    newProducts[index].productName = productName;
    setEditedProducts(newProducts);
  };

  const removeProduct = (index: number) => {
    setEditedProducts(editedProducts.filter((_, i) => i !== index));
  };

  const addProduct = (product: Product, unit: string) => {
    const existingIndex = editedProducts.findIndex(p => 
      p.productId === product.id && p.productName.includes(unit)
    );
    
    if (existingIndex >= 0) {
      updateProductQuantity(existingIndex, editedProducts[existingIndex].quantity + 1);
    } else {
      setEditedProducts([...editedProducts, {
        productId: product.id,
        productName: `${product.name} (${unit})`,
        quantity: 1,
        price: product.price
      }]);
    }
  };

  const handleSaveEdit = () => {
    if (!selectedOrder) return;
    
    if (editedProducts.length === 0) {
      toast({ title: "خطأ", description: "لا يمكن حفظ طلب فارغ", variant: "destructive" });
      return;
    }

    if (!editReason) {
      toast({ title: "خطأ", description: "يجب إدخال سبب التعديل", variant: "destructive" });
      return;
    }

    const totalAmount = editedProducts.reduce((sum, p) => sum + (p.price * p.quantity), 0);

    // حفظ التعديلات
    aljoudiaStore.updateOrder(selectedOrder.id, {
      products: editedProducts,
      totalAmount,
      notes: `${selectedOrder.notes || ''}\n[تعديل إداري: ${editReason}]`
    });

    // سجل التعديل
    saveEditLog({
      orderId: selectedOrder.id,
      editedBy: currentUser.name || 'مدير النظام',
      editedAt: new Date().toISOString(),
      changes: editReason,
      previousValue: JSON.stringify(selectedOrder.products),
      newValue: JSON.stringify(editedProducts)
    });

    // إشعار للفرع
    aljoudiaStore.addNotification({
      userId: selectedOrder.branchId,
      title: 'تم تعديل طلبك',
      message: `تم تعديل الطلب رقم ${selectedOrder.id.slice(0, 8)} من قبل الإدارة: ${editReason}`,
      type: 'warning',
      isRead: false
    });

    toast({
      title: "تم حفظ التعديلات",
      description: "تم تعديل الطلب وإشعار الفرع بالتغييرات"
    });

    setIsEditDialogOpen(false);
    loadOrders();
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.includes(searchTerm) || 
                         order.branchName.includes(searchTerm);
    const matchesBranch = branchFilter === 'all' || order.branchId === branchFilter;
    return matchesSearch && matchesBranch;
  });

  const getStatusBadge = (status: string) => {
    const config: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
      pending: { label: 'قيد الانتظار', variant: 'secondary' },
      approved: { label: 'معتمد', variant: 'default' },
    };
    const c = config[status] || { label: status, variant: 'outline' };
    return <Badge variant={c.variant}>{c.label}</Badge>;
  };

  const getPriorityBadge = (priority?: string) => {
    if (!priority) return null;
    const config: Record<string, { label: string; className: string }> = {
      high: { label: 'عالية', className: 'bg-red-100 text-red-800' },
      medium: { label: 'متوسطة', className: 'bg-yellow-100 text-yellow-800' },
      low: { label: 'منخفضة', className: 'bg-green-100 text-green-800' },
    };
    const c = config[priority] || { label: priority, className: '' };
    return <Badge className={c.className}>{c.label}</Badge>;
  };

  return (
    <DashboardLayout 
      title="تعديل طلبات الفروع" 
      subtitle="صلاحية تعديل الكميات وتصحيح الوحدات للطلبات"
    >
      <Tabs defaultValue="pending" className="space-y-6">
        <TabsList>
          <TabsTrigger value="pending" className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            الطلبات القابلة للتعديل
          </TabsTrigger>
          <TabsTrigger value="logs" className="flex items-center gap-2">
            <History className="w-4 h-4" />
            سجل التعديلات
          </TabsTrigger>
        </TabsList>

        {/* الطلبات القابلة للتعديل */}
        <TabsContent value="pending" className="space-y-6">
          {/* فلترة */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2 relative">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="البحث برقم الطلب أو اسم الفرع..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pr-10"
                  />
                </div>
                <Select value={branchFilter} onValueChange={setBranchFilter}>
                  <SelectTrigger>
                    <Building2 className="w-4 h-4 ml-2" />
                    <SelectValue placeholder="جميع الفروع" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">جميع الفروع</SelectItem>
                    {branches.map(b => (
                      <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* قائمة الطلبات */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5" />
                الطلبات ({filteredOrders.length})
              </CardTitle>
              <CardDescription>
                يمكنك تعديل الكميات وتصحيح الوحدات (حبة/كيلو/صندوق) للطلبات
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-right">رقم الطلب</TableHead>
                    <TableHead className="text-right">الفرع</TableHead>
                    <TableHead className="text-right">المنتجات</TableHead>
                    <TableHead className="text-right">القيمة</TableHead>
                    <TableHead className="text-right">الأولوية</TableHead>
                    <TableHead className="text-right">الحالة</TableHead>
                    <TableHead className="text-right">التاريخ</TableHead>
                    <TableHead className="text-center">تعديل</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-mono">#{order.id.slice(0, 8)}</TableCell>
                      <TableCell>{order.branchName}</TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          {order.products.slice(0, 2).map((p, i) => (
                            <div key={i} className="text-sm">
                              {p.productName} × {p.quantity}
                            </div>
                          ))}
                          {order.products.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{order.products.length - 2} منتج آخر
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="font-bold text-primary">{order.totalAmount} ر.س</TableCell>
                      <TableCell>{getPriorityBadge(order.priority)}</TableCell>
                      <TableCell>{getStatusBadge(order.status)}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {new Date(order.createdAt).toLocaleDateString('ar-SA')}
                      </TableCell>
                      <TableCell className="text-center">
                        <Button size="sm" onClick={() => openEditDialog(order)}>
                          <Edit className="w-4 h-4 ml-1" />
                          تعديل
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* سجل التعديلات */}
        <TabsContent value="logs">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="w-5 h-5" />
                سجل التعديلات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-right">رقم الطلب</TableHead>
                    <TableHead className="text-right">المعدّل</TableHead>
                    <TableHead className="text-right">التاريخ</TableHead>
                    <TableHead className="text-right">سبب التعديل</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {editLogs.slice().reverse().map((log, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-mono">#{log.orderId.slice(0, 8)}</TableCell>
                      <TableCell>{log.editedBy}</TableCell>
                      <TableCell className="text-sm">
                        {new Date(log.editedAt).toLocaleString('ar-SA')}
                      </TableCell>
                      <TableCell>{log.changes}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Dialog: تعديل الطلب */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Edit className="w-5 h-5" />
              تعديل الطلب #{selectedOrder?.id.slice(0, 8)}
            </DialogTitle>
          </DialogHeader>

          {selectedOrder && (
            <div className="space-y-6">
              {/* معلومات الطلب */}
              <div className="bg-muted/50 rounded-lg p-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">الفرع: </span>
                    <span className="font-semibold">{selectedOrder.branchName}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">التاريخ: </span>
                    <span>{new Date(selectedOrder.createdAt).toLocaleDateString('ar-SA')}</span>
                  </div>
                </div>
              </div>

              {/* تحذير */}
              <div className="flex items-center gap-2 text-amber-600 bg-amber-50 p-3 rounded-lg">
                <AlertTriangle className="w-5 h-5" />
                <span className="text-sm">
                  سيتم إشعار الفرع بأي تعديلات على الطلب
                </span>
              </div>

              {/* منتجات الطلب */}
              <div>
                <h4 className="font-semibold mb-3">منتجات الطلب</h4>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">المنتج</TableHead>
                      <TableHead className="text-center">الكمية</TableHead>
                      <TableHead className="text-right">السعر</TableHead>
                      <TableHead className="text-center">حذف</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {editedProducts.map((product, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <Select
                            value={product.productName}
                            onValueChange={(value) => {
                              const newProducts = [...editedProducts];
                              newProducts[index].productName = value;
                              setEditedProducts(newProducts);
                            }}
                          >
                            <SelectTrigger className="w-full">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value={product.productName}>{product.productName}</SelectItem>
                              <SelectItem value={`${product.productName.replace(/ \(.*\)$/, '')} (حبة)`}>
                                {product.productName.replace(/ \(.*\)$/, '')} (حبة)
                              </SelectItem>
                              <SelectItem value={`${product.productName.replace(/ \(.*\)$/, '')} (كيلو)`}>
                                {product.productName.replace(/ \(.*\)$/, '')} (كيلو)
                              </SelectItem>
                              <SelectItem value={`${product.productName.replace(/ \(.*\)$/, '')} (صندوق)`}>
                                {product.productName.replace(/ \(.*\)$/, '')} (صندوق)
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell className="text-center">
                          <div className="flex items-center justify-center gap-2">
                            <Button
                              size="icon"
                              variant="outline"
                              className="h-8 w-8"
                              onClick={() => updateProductQuantity(index, product.quantity - 1)}
                            >
                              <Minus className="w-4 h-4" />
                            </Button>
                            <Input
                              type="number"
                              value={product.quantity}
                              onChange={(e) => updateProductQuantity(index, parseInt(e.target.value) || 0)}
                              className="w-16 text-center"
                              min="0"
                            />
                            <Button
                              size="icon"
                              variant="outline"
                              className="h-8 w-8"
                              onClick={() => updateProductQuantity(index, product.quantity + 1)}
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium text-primary">
                          {(product.price * product.quantity).toFixed(2)} ر.س
                        </TableCell>
                        <TableCell className="text-center">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="text-destructive"
                            onClick={() => removeProduct(index)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* إضافة منتج جديد */}
              <div>
                <h4 className="font-semibold mb-3">إضافة منتج</h4>
                <Select onValueChange={(value) => {
                  const [productId, unit] = value.split('|');
                  const product = products.find(p => p.id === productId);
                  if (product) addProduct(product, unit);
                }}>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر منتج لإضافته" />
                  </SelectTrigger>
                  <SelectContent>
                    {products.map(p => (
                      <React.Fragment key={p.id}>
                        <SelectItem value={`${p.id}|حبة`}>{p.name} (حبة)</SelectItem>
                        <SelectItem value={`${p.id}|كيلو`}>{p.name} (كيلو)</SelectItem>
                        <SelectItem value={`${p.id}|صندوق`}>{p.name} (صندوق)</SelectItem>
                      </React.Fragment>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* ملخص */}
              <div className="bg-primary/10 rounded-lg p-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>الإجمالي الجديد:</span>
                  <span className="text-primary">
                    {editedProducts.reduce((sum, p) => sum + (p.price * p.quantity), 0).toFixed(2)} ر.س
                  </span>
                </div>
              </div>

              {/* سبب التعديل */}
              <div>
                <label className="text-sm font-medium">سبب التعديل (إجباري)</label>
                <Textarea
                  placeholder="مثال: تصحيح الوحدة من كيلو إلى حبة، أو زيادة الكمية بناءً على طلب الإدارة..."
                  value={editReason}
                  onChange={(e) => setEditReason(e.target.value)}
                  rows={3}
                />
              </div>
            </div>
          )}

          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              إلغاء
            </Button>
            <Button onClick={handleSaveEdit} disabled={!editReason}>
              <Save className="w-4 h-4 ml-2" />
              حفظ التعديلات
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default OrdersEditAdmin;
