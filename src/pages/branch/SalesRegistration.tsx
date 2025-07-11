
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  ShoppingCart, 
  Plus, 
  Minus, 
  Package, 
  Save,
  AlertCircle,
  Calculator,
  Receipt,
  Users,
  Phone
} from 'lucide-react';
import { aljoudiaStore, type Sale, type Inventory } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

const SalesRegistration = () => {
  const [inventory, setInventory] = useState<Inventory[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<{[key: string]: number}>({});
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'transfer'>('cash');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  const branchId = currentUser.branchId || 'branch-1';
  const branch = aljoudiaStore.getBranches().find(b => b.id === branchId);

  useEffect(() => {
    loadInventory();
  }, []);

  const loadInventory = () => {
    const branchInventory = aljoudiaStore.getBranchInventory(branchId);
    setInventory(branchInventory.filter(inv => inv.currentStock > 0));
  };

  const handleQuantityChange = (productId: string, quantity: number) => {
    const inventoryItem = inventory.find(inv => inv.productId === productId);
    if (!inventoryItem) return;

    if (quantity <= 0) {
      const newSelected = { ...selectedProducts };
      delete newSelected[productId];
      setSelectedProducts(newSelected);
    } else if (quantity <= inventoryItem.currentStock) {
      setSelectedProducts({
        ...selectedProducts,
        [productId]: quantity
      });
    } else {
      toast({
        title: "كمية غير متوفرة",
        description: `الكمية المتوفرة: ${inventoryItem.currentStock}`,
        variant: "destructive"
      });
    }
  };

  const handleRegisterSale = () => {
    const selectedProductsList = Object.entries(selectedProducts);
    
    if (selectedProductsList.length === 0) {
      toast({
        title: "خطأ",
        description: "يجب اختيار منتج واحد على الأقل",
        variant: "destructive"
      });
      return;
    }

    const products = aljoudiaStore.getProducts();
    const saleProducts = selectedProductsList.map(([productId, quantity]) => {
      const product = products.find(p => p.id === productId)!;
      const totalPrice = product.price * quantity;
      return {
        productId,
        productName: product.name,
        quantity,
        price: product.price,
        totalPrice
      };
    });

    const subtotal = saleProducts.reduce((sum, item) => sum + item.totalPrice, 0);
    const totalAmount = subtotal - discountAmount;
    const taxAmount = totalAmount * 0.15; // 15% VAT

    const saleData: Omit<Sale, 'id' | 'createdAt' | 'updatedAt'> = {
      branchId,
      branchName: branch?.name || 'فرع غير محدد',
      products: saleProducts,
      totalAmount: totalAmount + taxAmount,
      paymentMethod,
      customerName: customerName || undefined,
      customerPhone: customerPhone || undefined,
      discountAmount: discountAmount > 0 ? discountAmount : undefined,
      taxAmount
    };

    try {
      aljoudiaStore.addSale(saleData);
      
      toast({
        title: "تم تسجيل البيع بنجاح",
        description: `إجمالي المبلغ: ${(totalAmount + taxAmount).toFixed(2)} ر.س`
      });

      // Reset form
      setSelectedProducts({});
      setCustomerName('');
      setCustomerPhone('');
      setDiscountAmount(0);
      setPaymentMethod('cash');
      setIsDialogOpen(false);
      
      // Reload inventory to reflect stock changes
      loadInventory();

    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء تسجيل البيع",
        variant: "destructive"
      });
    }
  };

  const filteredInventory = inventory.filter(inv =>
    inv.productName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalSelectedItems = Object.values(selectedProducts).reduce((sum, qty) => sum + qty, 0);
  const subtotal = Object.entries(selectedProducts).reduce((sum, [productId, quantity]) => {
    const product = aljoudiaStore.getProducts().find(p => p.id === productId);
    return sum + (product ? product.price * quantity : 0);
  }, 0);
  const totalAfterDiscount = subtotal - discountAmount;
  const taxAmount = totalAfterDiscount * 0.15;
  const finalTotal = totalAfterDiscount + taxAmount;

  return (
    <DashboardLayout title="تسجيل المبيعات اليومية" subtitle="تسجيل مبيعات الفرع بناءً على المخزون المتوفر">
      <div className="space-y-6" dir="rtl">
        {/* معلومات الفاتورة */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي المنتجات</p>
                  <p className="text-2xl font-bold text-blue-600">{totalSelectedItems}</p>
                </div>
                <Package className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">المجموع الفرعي</p>
                  <p className="text-2xl font-bold text-green-600">{subtotal.toFixed(2)} ر.س</p>
                </div>
                <Calculator className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">الخصم</p>
                  <p className="text-2xl font-bold text-red-600">{discountAmount.toFixed(2)} ر.س</p>
                </div>
                <AlertCircle className="w-8 h-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">الإجمالي النهائي</p>
                  <p className="text-2xl font-bold text-purple-600">{finalTotal.toFixed(2)} ر.س</p>
                </div>
                <Receipt className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* البحث */}
        <Card>
          <CardContent className="p-4">
            <div className="flex gap-4">
              <Input
                placeholder="البحث في المنتجات المتوفرة..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1"
              />
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button 
                    className="bg-green-600 hover:bg-green-700"
                    disabled={totalSelectedItems === 0}
                  >
                    <Save className="w-4 h-4 ml-2" />
                    إنهاء البيع
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md" dir="rtl">
                  <DialogHeader>
                    <DialogTitle>إنهاء عملية البيع</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">
                        اسم العميل (اختياري)
                      </label>
                      <div className="relative">
                        <Users className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="اسم العميل"
                          className="pr-10"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">
                        رقم الهاتف (اختياري)
                      </label>
                      <div className="relative">
                        <Phone className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="رقم الهاتف"
                          className="pr-10"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">
                        طريقة الدفع
                      </label>
                      <Select value={paymentMethod} onValueChange={(value: 'cash' | 'card' | 'transfer') => setPaymentMethod(value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="cash">نقداً</SelectItem>
                          <SelectItem value="card">بطاقة ائتمان</SelectItem>
                          <SelectItem value="transfer">تحويل بنكي</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">
                        مبلغ الخصم (ر.س)
                      </label>
                      <Input
                        type="number"
                        value={discountAmount}
                        onChange={(e) => setDiscountAmount(Number(e.target.value) || 0)}
                        placeholder="0"
                        min="0"
                        max={subtotal}
                      />
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                      <div className="flex justify-between">
                        <span>المجموع الفرعي:</span>
                        <span>{subtotal.toFixed(2)} ر.س</span>
                      </div>
                      <div className="flex justify-between">
                        <span>الخصم:</span>
                        <span>-{discountAmount.toFixed(2)} ر.س</span>
                      </div>
                      <div className="flex justify-between">
                        <span>ضريبة القيمة المضافة (15%):</span>
                        <span>{taxAmount.toFixed(2)} ر.س</span>
                      </div>
                      <div className="flex justify-between font-bold text-lg border-t pt-2">
                        <span>الإجمالي:</span>
                        <span>{finalTotal.toFixed(2)} ر.س</span>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 pt-4">
                      <Button onClick={handleRegisterSale} className="flex-1 bg-green-600 hover:bg-green-700">
                        تأكيد البيع
                      </Button>
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={() => setIsDialogOpen(false)}
                      >
                        إلغاء
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>

        {/* قائمة المنتجات المتوفرة */}
        <Card>
          <CardHeader>
            <CardTitle>المنتجات المتوفرة في المخزون</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right">المنتج</TableHead>
                  <TableHead className="text-right">السعر</TableHead>
                  <TableHead className="text-center">المخزون المتوفر</TableHead>
                  <TableHead className="text-center">الكمية المطلوبة</TableHead>
                  <TableHead className="text-center">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInventory.map((inv) => {
                  const product = aljoudiaStore.getProducts().find(p => p.id === inv.productId);
                  if (!product) return null;
                  
                  return (
                    <TableRow key={inv.id}>
                      <TableCell className="font-medium">
                        <div>
                          <p>{inv.productName}</p>
                          <Badge variant="outline">{product.category}</Badge>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium text-blue-600">
                        {product.price} ر.س
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge className={
                          inv.currentStock <= inv.minStock 
                            ? 'bg-red-100 text-red-800' 
                            : inv.currentStock <= inv.minStock * 1.5
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-green-100 text-green-800'
                        }>
                          {inv.currentStock}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleQuantityChange(inv.productId, (selectedProducts[inv.productId] || 0) - 1)}
                            disabled={!selectedProducts[inv.productId]}
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <span className="w-8 text-center font-medium">
                            {selectedProducts[inv.productId] || 0}
                          </span>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleQuantityChange(inv.productId, (selectedProducts[inv.productId] || 0) + 1)}
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <Button
                          size="sm"
                          onClick={() => handleQuantityChange(inv.productId, 1)}
                          disabled={selectedProducts[inv.productId] >= inv.currentStock}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          إضافة
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
            
            {filteredInventory.length === 0 && (
              <div className="text-center py-12">
                <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد منتجات متوفرة</h3>
                <p className="text-gray-600">
                  {searchTerm ? 'لا توجد منتجات تطابق البحث' : 'المخزون فارغ، يرجى طلب تجديد المخزون'}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default SalesRegistration;
