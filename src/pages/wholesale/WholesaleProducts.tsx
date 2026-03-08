 import React, { useState, useEffect } from 'react';
 import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
 import { Button } from '@/components/ui/button';
 import { Input } from '@/components/ui/input';
 import { Badge } from '@/components/ui/badge';
 import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
 import { 
   Search, 
   ShoppingCart, 
   Plus, 
   Minus,
   Package,
   ArrowRight,
   LogOut,
   Home
 } from 'lucide-react';
 import { useToast } from '@/hooks/use-toast';
 import { useNavigate } from 'react-router-dom';
 import { useAljoudiaStore, type Product } from '@/store/aljoudiaStore';
 import { initialProducts, productCategories } from '@/data/products';
 import { initialDepartments } from '@/data/departments';
 type ProductData = Product;
 import { 
   initialWholesaleCustomers,
   type WholesaleCustomer
 } from '@/data/wholesaleCustomers';
 import { useLanguage } from '@/contexts/LanguageContext';
 
 interface CartItem {
   product: ProductData;
   quantity: number;
   unit: string;
 }
 
 const WholesaleProducts = () => {
   const { toast } = useToast();
   const navigate = useNavigate();
   const { language } = useLanguage();
   const isRTL = language === 'ar';
   
   const [currentCustomer, setCurrentCustomer] = useState<WholesaleCustomer | null>(null);
   const [isLoggedIn, setIsLoggedIn] = useState(false);
   const [loginForm, setLoginForm] = useState({ username: '', password: '' });
   const [searchTerm, setSearchTerm] = useState('');
   const [categoryFilter, setCategoryFilter] = useState('all');
   const [cart, setCart] = useState<CartItem[]>([]);
   
   // تحميل العميل من التخزين المحلي
   useEffect(() => {
     const savedCustomer = localStorage.getItem('wholesaleCustomer');
     if (savedCustomer) {
       const customer = JSON.parse(savedCustomer) as WholesaleCustomer;
       setCurrentCustomer(customer);
       setIsLoggedIn(true);
     }
   }, []);
 
   // تسجيل الدخول
   const handleLogin = () => {
     const customer = initialWholesaleCustomers.find(
       c => c.portalUsername === loginForm.username && c.portalPassword === loginForm.password && c.hasPortalAccess
     );
     
     if (customer) {
       setCurrentCustomer(customer);
       setIsLoggedIn(true);
       localStorage.setItem('wholesaleCustomer', JSON.stringify(customer));
       toast({ title: 'تم تسجيل الدخول', description: `مرحباً ${customer.name}` });
     } else {
       toast({ title: 'خطأ', description: 'اسم المستخدم أو كلمة المرور غير صحيحة', variant: 'destructive' });
     }
   };
 
   const handleLogout = () => {
     setCurrentCustomer(null);
     setIsLoggedIn(false);
     localStorage.removeItem('wholesaleCustomer');
     navigate('/');
   };
 
   // الحصول على المنتجات المتاحة للجملة
   const getWholesaleProducts = () => {
     if (!currentCustomer) return [];
     
     return initialProducts.filter(p => 
       p.availableForWholesale && 
       p.status === 'active' &&
       (currentCustomer.allowedProducts.length === 0 || currentCustomer.allowedProducts.includes(p.id))
     );
   };
 
   const wholesaleProducts = getWholesaleProducts();
   
   // تصفية المنتجات
   const filteredProducts = wholesaleProducts.filter(product => {
     const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.code.includes(searchTerm);
     const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
     return matchesSearch && matchesCategory;
   });
 
   // إضافة للسلة
   const addToCart = (product: ProductData) => {
     setCart(prev => {
       const existing = prev.find(item => item.product.id === product.id);
       if (existing) {
         return prev.map(item => 
           item.product.id === product.id 
             ? { ...item, quantity: Math.min(item.quantity + 1, product.limits.maxOrder) }
             : item
         );
       }
       return [...prev, { 
         product, 
         quantity: product.limits.minOrder,
         unit: product.defaultUnit === 'piece' ? 'قطعة' : product.defaultUnit === 'kg' ? 'كيلو' : product.defaultUnit
       }];
     });
     toast({ title: 'تمت الإضافة', description: `${product.name} أضيف للسلة` });
   };
 
   // تحديث كمية
   const updateQuantity = (productId: string, delta: number) => {
     setCart(prev => prev.map(item => {
       if (item.product.id === productId) {
         const newQty = item.quantity + delta;
         if (newQty < item.product.limits.minOrder) return item;
         if (newQty > item.product.limits.maxOrder) return item;
         return { ...item, quantity: newQty };
       }
       return item;
     }));
   };
 
   // حذف من السلة
   const removeFromCart = (productId: string) => {
     setCart(prev => prev.filter(item => item.product.id !== productId));
   };
 
   // حساب الإجمالي
   const calculateTotal = () => {
     if (!currentCustomer) return 0;
     const subtotal = cart.reduce((sum, item) => {
       const price = item.product.pricing.wholesale;
       return sum + (price * item.quantity);
     }, 0);
     const discount = subtotal * (currentCustomer.discount / 100);
     return subtotal - discount;
   };
 
   // إرسال الطلب
   const submitOrder = () => {
     if (cart.length === 0) {
       toast({ title: 'خطأ', description: 'السلة فارغة', variant: 'destructive' });
       return;
     }
     
     // حفظ السلة في التخزين المحلي للاستخدام في صفحة البوابة
     localStorage.setItem('wholesaleCart', JSON.stringify(cart));
     navigate('/wholesale-portal');
     toast({ title: 'تم نقلك للبوابة', description: 'أكمل تفاصيل الطلب' });
   };
 
   // صفحة تسجيل الدخول
   if (!isLoggedIn) {
     return (
       <div className="min-h-screen bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center p-4" dir={isRTL ? 'rtl' : 'ltr'}>
         <Card className="w-full max-w-md">
           <CardHeader className="text-center">
             <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
               <Package className="w-8 h-8 text-primary" />
             </div>
             <CardTitle className="text-2xl">منتجات الجملة</CardTitle>
             <p className="text-muted-foreground">سجل دخولك لعرض منتجات الجملة المتاحة لك</p>
           </CardHeader>
           <CardContent className="space-y-4">
             <div>
               <Input
                 value={loginForm.username}
                 onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                 placeholder="اسم المستخدم"
               />
             </div>
             <div>
               <Input
                 type="password"
                 value={loginForm.password}
                 onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                 placeholder="كلمة المرور"
                 onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
               />
             </div>
             <Button className="w-full" onClick={handleLogin}>تسجيل الدخول</Button>
             <Button variant="outline" className="w-full" onClick={() => navigate('/')}>
               <Home className="w-4 h-4 ml-2" />
               العودة للرئيسية
             </Button>
             
             <div className="mt-4 p-3 bg-muted rounded-lg text-sm">
               <p className="text-muted-foreground">بيانات تجريبية:</p>
               <p className="font-mono">gulf_trade / 123456</p>
             </div>
           </CardContent>
         </Card>
       </div>
     );
   }
 
   return (
     <div className="min-h-screen bg-background" dir={isRTL ? 'rtl' : 'ltr'}>
       {/* Header */}
       <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur">
         <div className="container mx-auto px-4 py-3">
           <div className="flex items-center justify-between gap-4">
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                 <Package className="w-5 h-5 text-primary" />
               </div>
               <div>
                 <h1 className="font-bold">منتجات الجملة</h1>
                 <p className="text-xs text-muted-foreground">
                   {currentCustomer?.companyName} | خصم {currentCustomer?.discount}%
                 </p>
               </div>
             </div>
             
             <div className="flex items-center gap-2">
               <Button variant="outline" size="sm" onClick={() => navigate('/wholesale-portal')}>
                 بوابتي
                 <ArrowRight className="w-4 h-4 mr-1" />
               </Button>
               <Button variant="ghost" size="icon" onClick={handleLogout}>
                 <LogOut className="w-5 h-5" />
               </Button>
             </div>
           </div>
         </div>
       </header>
 
       <div className="container mx-auto px-4 py-6">
         <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
           {/* قائمة المنتجات */}
           <div className="lg:col-span-3 space-y-4">
             {/* فلاتر البحث */}
             <Card>
               <CardContent className="p-4">
                 <div className="flex flex-col sm:flex-row gap-3">
                   <div className="flex-1 relative">
                     <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                     <Input
                       placeholder="ابحث بالاسم أو الكود..."
                       value={searchTerm}
                       onChange={(e) => setSearchTerm(e.target.value)}
                       className="pr-10"
                     />
                   </div>
                   <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                     <SelectTrigger className="w-full sm:w-40">
                       <SelectValue placeholder="التصنيف" />
                     </SelectTrigger>
                     <SelectContent>
                       <SelectItem value="all">جميع التصنيفات</SelectItem>
                       {productCategories.map(cat => (
                         <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                       ))}
                     </SelectContent>
                   </Select>
                 </div>
               </CardContent>
             </Card>
 
             {/* شبكة المنتجات */}
             <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
               {filteredProducts.map(product => {
                 const inCart = cart.find(item => item.product.id === product.id);
                 const discountedPrice = product.pricing.wholesale * (1 - (currentCustomer?.discount || 0) / 100);
                 
                 return (
                   <Card key={product.id} className="overflow-hidden hover:shadow-md transition-shadow">
                     <div className="aspect-square bg-muted relative">
                       <img 
                         src={product.image || '/placeholder.svg'} 
                         alt={product.name}
                         className="w-full h-full object-cover"
                       />
                       <Badge className="absolute top-2 right-2 text-xs">
                         {productCategories.find(c => c.id === product.category)?.name}
                       </Badge>
                       {inCart && (
                         <Badge className="absolute top-2 left-2 bg-green-500">
                           في السلة: {inCart.quantity}
                         </Badge>
                       )}
                     </div>
                     <CardContent className="p-3">
                       <p className="text-xs text-muted-foreground mb-1">#{product.code}</p>
                       <h3 className="font-semibold text-sm line-clamp-1">{product.name}</h3>
                       
                       <div className="mt-2 flex items-center justify-between">
                         <div>
                           <span className="text-primary font-bold">{discountedPrice.toFixed(0)} ر.س</span>
                           {currentCustomer && currentCustomer.discount > 0 && (
                             <span className="text-xs text-muted-foreground line-through mr-2">
                               {product.pricing.wholesale} ر.س
                             </span>
                           )}
                         </div>
                         <Button size="sm" onClick={() => addToCart(product)}>
                           <Plus className="w-4 h-4" />
                         </Button>
                       </div>
                       
                       <p className="text-xs text-muted-foreground mt-2">
                         الحد: {product.limits.minOrder} - {product.limits.maxOrder} {product.defaultUnit === 'piece' ? 'قطعة' : 'كيلو'}
                       </p>
                     </CardContent>
                   </Card>
                 );
               })}
             </div>
 
             {filteredProducts.length === 0 && (
               <div className="text-center py-12">
                 <Package className="w-16 h-16 mx-auto text-muted-foreground/30 mb-4" />
                 <p className="text-muted-foreground">لا توجد منتجات متاحة</p>
               </div>
             )}
           </div>
 
           {/* سلة الشراء */}
           <div className="lg:col-span-1">
             <Card className="sticky top-20">
               <CardHeader className="pb-2">
                 <CardTitle className="flex items-center gap-2 text-base">
                   <ShoppingCart className="w-5 h-5" />
                   سلة الطلب ({cart.length})
                 </CardTitle>
               </CardHeader>
               <CardContent>
                 {cart.length === 0 ? (
                   <div className="text-center py-8">
                     <ShoppingCart className="w-12 h-12 mx-auto text-muted-foreground/30 mb-2" />
                     <p className="text-sm text-muted-foreground">السلة فارغة</p>
                   </div>
                 ) : (
                   <div className="space-y-3">
                     {cart.map(item => (
                       <div key={item.product.id} className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg">
                         <div className="flex-1 min-w-0">
                           <p className="text-sm font-medium truncate">{item.product.name}</p>
                           <p className="text-xs text-muted-foreground">
                             {(item.product.pricing.wholesale * (1 - (currentCustomer?.discount || 0) / 100) * item.quantity).toFixed(0)} ر.س
                           </p>
                         </div>
                         <div className="flex items-center gap-1">
                           <Button 
                             size="icon" 
                             variant="outline" 
                             className="h-7 w-7"
                             onClick={() => {
                               if (item.quantity <= item.product.limits.minOrder) {
                                 removeFromCart(item.product.id);
                               } else {
                                 updateQuantity(item.product.id, -1);
                               }
                             }}
                           >
                             <Minus className="w-3 h-3" />
                           </Button>
                           <span className="w-8 text-center text-sm">{item.quantity}</span>
                           <Button 
                             size="icon" 
                             variant="outline" 
                             className="h-7 w-7"
                             onClick={() => updateQuantity(item.product.id, 1)}
                           >
                             <Plus className="w-3 h-3" />
                           </Button>
                         </div>
                       </div>
                     ))}
                     
                     <div className="border-t pt-3 mt-3">
                       <div className="flex justify-between text-sm mb-1">
                         <span>الخصم ({currentCustomer?.discount}%)</span>
                         <span className="text-green-600">
                           -{(cart.reduce((sum, item) => sum + item.product.pricing.wholesale * item.quantity, 0) * (currentCustomer?.discount || 0) / 100).toFixed(0)} ر.س
                         </span>
                       </div>
                       <div className="flex justify-between font-bold">
                         <span>الإجمالي</span>
                         <span className="text-primary">{calculateTotal().toFixed(0)} ر.س</span>
                       </div>
                     </div>
                     
                     <Button className="w-full" onClick={submitOrder}>
                       <ShoppingCart className="w-4 h-4 ml-2" />
                       إرسال الطلب
                     </Button>
                   </div>
                 )}
               </CardContent>
             </Card>
           </div>
         </div>
       </div>
     </div>
   );
 };
 
 export default WholesaleProducts;