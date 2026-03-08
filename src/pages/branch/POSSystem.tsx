import React, { useState, useMemo } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Search, Plus, Minus, Trash2, ShoppingCart, CreditCard,
  Banknote, Receipt, Package, Calculator, CheckCircle
} from 'lucide-react';
import { useAljoudiaStore } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';
import { getProductImage } from '@/utils/productImages';

interface POSItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

const POSSystem = () => {
  const { toast } = useToast();
  const { products, createSale, getBranchInventory } = useAljoudiaStore();
  const user = useAljoudiaStore(state => state.currentUser);
  const localUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
  const currentUser = user || localUser;
  const branchId = currentUser?.branchId || 'branch-1';

  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState<POSItem[]>([]);
  const [discount, setDiscount] = useState(0);
  const [customerName, setCustomerName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'transfer'>('cash');
  const [cashReceived, setCashReceived] = useState('');
  const [showReceipt, setShowReceipt] = useState(false);
  const [lastSale, setLastSale] = useState<any>(null);

  const activeProducts = products.filter(p => p.isActive);
  const branchInventory = getBranchInventory(branchId);

  const filteredProducts = useMemo(() => {
    if (!searchTerm) return activeProducts;
    return activeProducts.filter(p =>
      p.name.includes(searchTerm) || p.category.includes(searchTerm)
    );
  }, [searchTerm, activeProducts]);

  const subtotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
  const discountAmount = subtotal * (discount / 100);
  const tax = (subtotal - discountAmount) * 0.15;
  const total = subtotal - discountAmount + tax;
  const change = parseFloat(cashReceived || '0') - total;

  const addToCart = (product: typeof products[0]) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        return prev.map(item =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1, totalPrice: (item.quantity + 1) * item.unitPrice }
            : item
        );
      }
      return [...prev, {
        productId: product.id,
        productName: product.name,
        quantity: 1,
        unitPrice: product.price,
        totalPrice: product.price
      }];
    });
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.productId === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty, totalPrice: newQty * item.unitPrice };
      }
      return item;
    }));
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
  };

  const completeSale = () => {
    if (cart.length === 0) {
      toast({ title: 'خطأ', description: 'السلة فارغة', variant: 'destructive' });
      return;
    }
    if (paymentMethod === 'cash' && change < 0) {
      toast({ title: 'خطأ', description: 'المبلغ المدفوع أقل من الإجمالي', variant: 'destructive' });
      return;
    }

    const sale = createSale({
      branchId,
      customerName: customerName || 'عميل عام',
      items: cart.map(item => ({
        productId: item.productId,
        productName: item.productName,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        totalPrice: item.totalPrice
      })),
      subtotal,
      discount: discountAmount,
      tax,
      total,
      paymentMethod,
      status: 'completed'
    });

    setLastSale({ ...sale, change: paymentMethod === 'cash' ? change : 0 });
    setShowReceipt(true);
    toast({ title: 'تمت العملية', description: `تم تسجيل المبيعة بمبلغ ${total.toFixed(2)} ر.س` });
  };

  const newSale = () => {
    setCart([]);
    setDiscount(0);
    setCustomerName('');
    setCashReceived('');
    setShowReceipt(false);
    setLastSale(null);
  };

  // Receipt view
  if (showReceipt && lastSale) {
    return (
      <DashboardLayout title="نقطة البيع" subtitle="إيصال البيع">
        <div className="max-w-md mx-auto">
          <Card className="border-2 border-dashed">
            <CardContent className="p-6 text-center space-y-4">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
              <h2 className="text-2xl font-bold">تمت العملية بنجاح</h2>
              
              <div className="text-right space-y-2 border-y py-4">
                <p className="text-sm text-muted-foreground">رقم الفاتورة: #{lastSale.id?.slice(0, 8)}</p>
                <p className="text-sm">العميل: {lastSale.customerName}</p>
                <Separator />
                {lastSale.items?.map((item: any, i: number) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span>{item.productName} × {item.quantity}</span>
                    <span>{item.totalPrice.toFixed(2)} ر.س</span>
                  </div>
                ))}
                <Separator />
                <div className="flex justify-between text-sm">
                  <span>المجموع</span>
                  <span>{lastSale.subtotal?.toFixed(2)} ر.س</span>
                </div>
                {lastSale.discount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>الخصم</span>
                    <span>-{lastSale.discount?.toFixed(2)} ر.س</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span>الضريبة (15%)</span>
                  <span>{lastSale.tax?.toFixed(2)} ر.س</span>
                </div>
                <div className="flex justify-between font-bold text-lg">
                  <span>الإجمالي</span>
                  <span className="text-primary">{lastSale.total?.toFixed(2)} ر.س</span>
                </div>
                {lastSale.change > 0 && (
                  <div className="flex justify-between font-bold text-green-600">
                    <span>الباقي</span>
                    <span>{lastSale.change.toFixed(2)} ر.س</span>
                  </div>
                )}
              </div>

              <div className="flex gap-3">
                <Button className="flex-1" onClick={newSale}>
                  <ShoppingCart className="w-4 h-4 ml-2" />
                  عملية جديدة
                </Button>
                <Button variant="outline" className="flex-1" onClick={() => window.print()}>
                  <Receipt className="w-4 h-4 ml-2" />
                  طباعة
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="نقطة البيع (POS)" subtitle="نظام المبيعات السريع">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-[calc(100vh-180px)]">
        {/* قائمة المنتجات */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="ابحث عن منتج بالاسم أو التصنيف..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pr-10 text-lg h-12"
              autoFocus
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 overflow-auto flex-1">
            {filteredProducts.map(product => {
              const inv = branchInventory.find(i => i.productId === product.id);
              const inCart = cart.find(item => item.productId === product.id);
              return (
                <Card
                  key={product.id}
                  className={`cursor-pointer hover:shadow-md transition-all ${inCart ? 'ring-2 ring-primary' : ''}`}
                  onClick={() => addToCart(product)}
                >
                  <CardContent className="p-3 text-center">
                    <div className="w-12 h-12 mx-auto mb-2 rounded-lg overflow-hidden">
                      <img src={getProductImage(product.id)} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <p className="font-semibold text-sm line-clamp-1">{product.name}</p>
                    <p className="text-primary font-bold mt-1">{product.price} ر.س</p>
                    <div className="flex items-center justify-center gap-1 mt-1">
                      <Badge variant="outline" className="text-xs">
                        {inv?.quantity ?? 0} متوفر
                      </Badge>
                      {inCart && (
                        <Badge className="text-xs bg-primary">{inCart.quantity}</Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* سلة المشتريات */}
        <div className="flex flex-col gap-3">
          <Card className="flex-1 flex flex-col">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center justify-between text-base">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  الفاتورة ({cart.length})
                </div>
                {cart.length > 0 && (
                  <Button variant="ghost" size="sm" className="text-red-500" onClick={() => setCart([])}>
                    مسح الكل
                  </Button>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-auto space-y-2">
              {cart.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <ShoppingCart className="w-12 h-12 mx-auto mb-2 opacity-30" />
                  <p>اختر منتجات من القائمة</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.productId} className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.productName}</p>
                      <p className="text-xs text-muted-foreground">{item.unitPrice} ر.س</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => updateQuantity(item.productId, -1)}>
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                      <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => updateQuantity(item.productId, 1)}>
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                    <span className="text-sm font-bold w-16 text-left">{item.totalPrice.toFixed(0)} ر.س</span>
                    <Button size="icon" variant="ghost" className="h-7 w-7 text-red-500" onClick={() => removeFromCart(item.productId)}>
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* ملخص الدفع */}
          <Card>
            <CardContent className="p-4 space-y-3">
              <Input
                placeholder="اسم العميل (اختياري)"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="h-9"
              />

              <div className="flex items-center gap-2">
                <span className="text-sm whitespace-nowrap">خصم %</span>
                <Input
                  type="number"
                  value={discount}
                  onChange={(e) => setDiscount(Math.min(100, parseInt(e.target.value) || 0))}
                  className="h-9 w-20"
                  min="0" max="100"
                />
              </div>

              <Separator />
              
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>المجموع</span>
                  <span>{subtotal.toFixed(2)} ر.س</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>الخصم ({discount}%)</span>
                    <span>-{discountAmount.toFixed(2)} ر.س</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>الضريبة (15%)</span>
                  <span>{tax.toFixed(2)} ر.س</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-1 border-t">
                  <span>الإجمالي</span>
                  <span className="text-primary">{total.toFixed(2)} ر.س</span>
                </div>
              </div>

              {/* طرق الدفع */}
              <div className="flex gap-2">
                <Button
                  variant={paymentMethod === 'cash' ? 'default' : 'outline'}
                  className="flex-1 h-10"
                  onClick={() => setPaymentMethod('cash')}
                >
                  <Banknote className="w-4 h-4 ml-1" />
                  نقد
                </Button>
                <Button
                  variant={paymentMethod === 'card' ? 'default' : 'outline'}
                  className="flex-1 h-10"
                  onClick={() => setPaymentMethod('card')}
                >
                  <CreditCard className="w-4 h-4 ml-1" />
                  بطاقة
                </Button>
                <Button
                  variant={paymentMethod === 'transfer' ? 'default' : 'outline'}
                  className="flex-1 h-10"
                  onClick={() => setPaymentMethod('transfer')}
                >
                  <Calculator className="w-4 h-4 ml-1" />
                  تحويل
                </Button>
              </div>

              {paymentMethod === 'cash' && (
                <div className="space-y-2">
                  <Input
                    type="number"
                    placeholder="المبلغ المدفوع"
                    value={cashReceived}
                    onChange={(e) => setCashReceived(e.target.value)}
                    className="h-12 text-lg text-center font-bold"
                  />
                  {parseFloat(cashReceived) > 0 && (
                    <div className={`text-center text-lg font-bold ${change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      الباقي: {change.toFixed(2)} ر.س
                    </div>
                  )}
                </div>
              )}

              <Button
                className="w-full h-12 text-lg"
                onClick={completeSale}
                disabled={cart.length === 0}
              >
                <Receipt className="w-5 h-5 ml-2" />
                إتمام البيع
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default POSSystem;
