
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  ShoppingCart, 
  Plus, 
  Minus, 
  Package, 
  Send,
  AlertCircle
} from 'lucide-react';
import { aljoudiaStore, type Product, type Order } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

const CreateOrder = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<{[key: string]: number}>({});
  const [notes, setNotes] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [requestedDate, setRequestedDate] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const { toast } = useToast();

  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  const branchId = currentUser.branchId || 'branch-1';
  const branch = aljoudiaStore.getBranches().find(b => b.id === branchId);

  useEffect(() => {
    loadProducts();
    // Set default date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setRequestedDate(tomorrow.toISOString().split('T')[0]);
  }, []);

  const loadProducts = () => {
    setProducts(aljoudiaStore.getProducts().filter(p => p.isActive));
  };

  const handleQuantityChange = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      const newSelected = { ...selectedProducts };
      delete newSelected[productId];
      setSelectedProducts(newSelected);
    } else {
      setSelectedProducts({
        ...selectedProducts,
        [productId]: quantity
      });
    }
  };

  const handleSubmitOrder = () => {
    const selectedProductsList = Object.entries(selectedProducts);
    
    if (selectedProductsList.length === 0) {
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

    const orderProducts = selectedProductsList.map(([productId, quantity]) => {
      const product = products.find(p => p.id === productId)!;
      return {
        productId,
        productName: product.name,
        quantity,
        price: product.price
      };
    });

    const totalAmount = orderProducts.reduce((sum, item) => sum + (item.price * item.quantity), 0);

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
      aljoudiaStore.addOrder(orderData);
      
      // إضافة إشعار للإدارة التقنية
      aljoudiaStore.addNotification({
        userId: 'technical',
        title: 'طلب جديد من الفرع',
        message: `طلب جديد من ${branch?.name} بقيمة ${totalAmount} ريال`,
        type: 'info',
        isRead: false,
      });

      toast({
        title: "تم إرسال الطلب بنجاح",
        description: "سيتم مراجعة طلبك من قبل الإدارة التقنية"
      });

      // إعادة تعيين النموذج
      setSelectedProducts({});
      setNotes('');
      setPriority('medium');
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
  const totalSelectedItems = Object.values(selectedProducts).reduce((sum, qty) => sum + qty, 0);
  const totalAmount = Object.entries(selectedProducts).reduce((sum, [productId, quantity]) => {
    const product = products.find(p => p.id === productId);
    return sum + (product ? product.price * quantity : 0);
  }, 0);

  return (
    <DashboardLayout title="إنشاء طلب جديد" subtitle="إضافة طلب منتجات جديد للفرع">
      <div className="space-y-6">
        {/* معلومات الطلب */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي المنتجات</p>
                  <p className="text-2xl font-bold text-judia-primary">{totalSelectedItems}</p>
                </div>
                <Package className="w-8 h-8 text-judia-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي القيمة</p>
                  <p className="text-2xl font-bold text-judia-secondary">{totalAmount} ر.س</p>
                </div>
                <ShoppingCart className="w-8 h-8 text-judia-secondary" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">أولوية الطلب</p>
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
        </div>

        {/* فلترة المنتجات */}
        <Card>
          <CardHeader>
            <CardTitle>البحث والفلترة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">البحث</label>
                <Input
                  placeholder="البحث في المنتجات..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">الفئة</label>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger>
                    <SelectValue />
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
            <CardTitle>المنتجات المتاحة</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right">المنتج</TableHead>
                  <TableHead className="text-right">الفئة</TableHead>
                  <TableHead className="text-right">السعر</TableHead>
                  <TableHead className="text-center">الكمية</TableHead>
                  <TableHead className="text-center">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{product.category}</Badge>
                    </TableCell>
                    <TableCell className="font-medium text-judia-primary">
                      {product.price} ر.س
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleQuantityChange(product.id, (selectedProducts[product.id] || 0) - 1)}
                          disabled={!selectedProducts[product.id]}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="w-8 text-center font-medium">
                          {selectedProducts[product.id] || 0}
                        </span>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleQuantityChange(product.id, (selectedProducts[product.id] || 0) + 1)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <Button
                        size="sm"
                        onClick={() => handleQuantityChange(product.id, 1)}
                        className="bg-judia-primary hover:bg-judia-primary/90"
                        disabled={selectedProducts[product.id] > 0}
                      >
                        إضافة
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* تفاصيل الطلب */}
        <Card>
          <CardHeader>
            <CardTitle>تفاصيل الطلب</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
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
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  أولوية الطلب
                </label>
                <Select value={priority} onValueChange={(value: 'low' | 'medium' | 'high') => setPriority(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">منخفضة</SelectItem>
                    <SelectItem value="medium">متوسطة</SelectItem>
                    <SelectItem value="high">عالية</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                ملاحظات (اختياري)
              </label>
              <Textarea
                placeholder="أي ملاحظات إضافية حول الطلب..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />
            </div>

            <div className="flex justify-end gap-4 pt-4 border-t">
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedProducts({});
                  setNotes('');
                  setPriority('medium');
                }}
              >
                إلغاء
              </Button>
              <Button
                onClick={handleSubmitOrder}
                className="bg-judia-primary hover:bg-judia-primary/90"
                disabled={Object.keys(selectedProducts).length === 0}
              >
                <Send className="w-4 h-4 ml-2" />
                إرسال الطلب
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default CreateOrder;
