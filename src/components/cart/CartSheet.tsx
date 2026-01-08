import React from 'react';
import { Link } from 'react-router-dom';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useLanguage } from '@/contexts/LanguageContext';

interface CartSheetProps {
  children?: React.ReactNode;
}

const CartSheet: React.FC<CartSheetProps> = ({ children }) => {
  const { language, t, dir } = useLanguage();
  const { items, removeItem, updateQuantity, getTotal, getItemCount, clearCart } = useCartStore();
  const itemCount = getItemCount();
  const total = getTotal();

  return (
    <Sheet>
      <SheetTrigger asChild>
        {children || (
          <Button variant="outline" size="icon" className="relative">
            <ShoppingCart className="h-5 w-5" />
            {itemCount > 0 && (
              <Badge className="absolute -top-2 -end-2 h-5 w-5 flex items-center justify-center p-0 text-xs">
                {itemCount}
              </Badge>
            )}
          </Button>
        )}
      </SheetTrigger>
      <SheetContent side={dir === 'rtl' ? 'left' : 'right'} className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            {language === 'ar' ? 'سلة التسوق' : 'Shopping Cart'}
            {itemCount > 0 && (
              <Badge variant="secondary">{itemCount}</Badge>
            )}
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-col h-full pt-6">
          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center">
              <div className="w-24 h-24 bg-secondary/50 rounded-full flex items-center justify-center mb-4">
                <ShoppingBag className="w-12 h-12 text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">
                {language === 'ar' ? 'سلتك فارغة' : 'Your cart is empty'}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {language === 'ar' ? 'أضف منتجات لتبدأ التسوق' : 'Add products to start shopping'}
              </p>
              <Link to="/products">
                <Button>
                  {language === 'ar' ? 'تصفح المنتجات' : 'Browse Products'}
                </Button>
              </Link>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto space-y-4 pb-4">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3 p-3 bg-secondary/20 rounded-lg">
                    <img
                      src={item.image || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=100'}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-foreground text-sm truncate">{item.name}</h4>
                      <p className="text-primary font-semibold text-sm">{item.price} {t('sar')}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7 rounded bg-secondary/50 flex items-center justify-center hover:bg-secondary transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 rounded bg-secondary/50 flex items-center justify-center hover:bg-secondary transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="w-7 h-7 rounded bg-destructive/10 flex items-center justify-center hover:bg-destructive/20 transition-colors ms-auto"
                        >
                          <Trash2 className="w-3 h-3 text-destructive" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">
                    {language === 'ar' ? 'المجموع الفرعي' : 'Subtotal'}
                  </span>
                  <span className="font-semibold">{total.toFixed(2)} {t('sar')}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">
                    {language === 'ar' ? 'التوصيل' : 'Delivery'}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {language === 'ar' ? 'يحسب عند الدفع' : 'Calculated at checkout'}
                  </span>
                </div>
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>{language === 'ar' ? 'الإجمالي' : 'Total'}</span>
                  <span className="text-primary">{total.toFixed(2)} {t('sar')}</span>
                </div>

                <Link to="/checkout" className="block">
                  <Button className="w-full gap-2" size="lg">
                    <ShoppingCart className="w-5 h-5" />
                    {language === 'ar' ? 'إتمام الطلب' : 'Checkout'}
                  </Button>
                </Link>
                
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={clearCart}
                >
                  {language === 'ar' ? 'إفراغ السلة' : 'Clear Cart'}
                </Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default CartSheet;
