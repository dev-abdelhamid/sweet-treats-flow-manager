
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Plus, Minus, Package } from 'lucide-react';
import { productService, orderService } from '@/utils/localStorage';
import { useToast } from '@/hooks/use-toast';

interface RequestItem {
  productId: string;
  quantity: number;
}

const BranchRequestForm = () => {
  const [requestItems, setRequestItems] = useState<RequestItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState('');
  const [quantity, setQuantity] = useState(1);
  const { toast } = useToast();
  
  const products = productService.getAll();
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

  const addItem = () => {
    if (!selectedProduct) {
      toast({
        title: "خطأ",
        description: "يرجى اختيار منتج",
        variant: "destructive"
      });
      return;
    }

    const existingItemIndex = requestItems.findIndex(item => item.productId === selectedProduct);
    
    if (existingItemIndex > -1) {
      const updatedItems = [...requestItems];
      updatedItems[existingItemIndex].quantity += quantity;
      setRequestItems(updatedItems);
    } else {
      setRequestItems([...requestItems, { productId: selectedProduct, quantity }]);
    }

    setSelectedProduct('');
    setQuantity(1);
    
    toast({
      title: "تم الإضافة",
      description: "تم إضافة المنتج للطلب بنجاح"
    });
  };

  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity < 1) {
      removeItem(productId);
      return;
    }
    
    setRequestItems(requestItems.map(item => 
      item.productId === productId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeItem = (productId: string) => {
    setRequestItems(requestItems.filter(item => item.productId !== productId));
  };

  const submitRequest = () => {
    if (requestItems.length === 0) {
      toast({
        title: "خطأ",
        description: "يرجى إضافة منتجات للطلب",
        variant: "destructive"
      });
      return;
    }

    const order = {
      branchId: 'branch-1', // يتم استبداله بـ ID الفرع الحقيقي
      products: requestItems.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        requestedQuantity: item.quantity
      })),
      status: 'pending' as const,
      requestedBy: currentUser.email || 'فرع الرياض'
    };

    orderService.create(order);
    setRequestItems([]);
    
    toast({
      title: "تم الإرسال",
      description: "تم إرسال الطلب للمراجعة بنجاح"
    });
  };

  const getTotalItems = () => {
    return requestItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalValue = () => {
    return requestItems.reduce((total, item) => {
      const product = products.find(p => p.id === item.productId);
      return total + (product?.price || 0) * item.quantity;
    }, 0);
  };

  return (
    <div className="space-y-6">
      {/* إضافة منتج جديد */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="w-5 h-5 text-emerald-500" />
            طلب منتج جديد
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="product">اختر المنتج</Label>
              <Select value={selectedProduct} onValueChange={setSelectedProduct}>
                <SelectTrigger>
                  <SelectValue placeholder="اختر منتج" />
                </SelectTrigger>
                <SelectContent>
                  {products.map((product) => (
                    <SelectItem key={product.id} value={product.id}>
                      <div className="flex items-center justify-between w-full">
                        <span>{product.name}</span>
                        <span className="text-emerald-600 font-medium">{product.price} ر.س</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="quantity">الكمية</Label>
              <Input
                id="quantity"
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                placeholder="الكمية"
              />
            </div>
            
            <div className="flex items-end">
              <Button 
                onClick={addItem}
                className="w-full bg-emerald-600 hover:bg-emerald-700"
              >
                <Plus className="w-4 h-4 ml-2" />
                إضافة للطلب
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* عرض المنتجات المطلوبة */}
      {requestItems.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-emerald-500" />
                المنتجات المطلوبة
              </span>
              <Badge className="bg-emerald-100 text-emerald-800">
                {getTotalItems()} قطعة
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {requestItems.map((item) => {
                const product = products.find(p => p.id === item.productId);
                if (!product) return null;
                
                return (
                  <div key={item.productId} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <img
                        src={product.image || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=100'}
                        alt={product.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div>
                        <h4 className="font-medium text-gray-900">{product.name}</h4>
                        <p className="text-sm text-gray-600">{product.price} ر.س / {product.unit}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                      
                      <div className="text-left min-w-[80px]">
                        <div className="font-medium text-emerald-600">
                          {(product.price * item.quantity).toFixed(2)} ر.س
                        </div>
                      </div>
                      
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => removeItem(item.productId)}
                        className="text-red-600 hover:text-red-700"
                      >
                        حذف
                      </Button>
                    </div>
                  </div>
                );
              })}
              
              <div className="border-t pt-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>الإجمالي:</span>
                  <span className="text-emerald-600">{getTotalValue().toFixed(2)} ر.س</span>
                </div>
              </div>
              
              <Button 
                onClick={submitRequest}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3"
                size="lg"
              >
                <ShoppingCart className="w-5 h-5 ml-2" />
                إرسال الطلب للمراجعة
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default BranchRequestForm;
