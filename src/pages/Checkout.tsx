import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  ShoppingCart, CreditCard, Truck, MapPin, Phone, User, ChevronRight,
  CheckCircle, Clock, Shield
} from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';

const Checkout = () => {
  const { language, t, dir } = useLanguage();
  const { items, getTotal, clearCart, getItemCount } = useCartStore();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    address: '',
    notes: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [deliveryOption, setDeliveryOption] = useState('standard');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const total = getTotal();
  const deliveryFee = deliveryOption === 'express' ? 30 : total >= 200 ? 0 : 20;
  const grandTotal = total + deliveryFee;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.city || !formData.address) {
      toast({
        title: language === 'ar' ? 'أكمل البيانات المطلوبة' : 'Complete required fields',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate order submission
    setTimeout(() => {
      const orderId = `ORD-${Date.now()}`;
      
      // Save order to localStorage
      const orders = JSON.parse(localStorage.getItem('aljoudia-orders') || '[]');
      orders.push({
        id: orderId,
        items,
        total: grandTotal,
        customer: formData,
        paymentMethod,
        deliveryOption,
        status: 'pending',
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem('aljoudia-orders', JSON.stringify(orders));
      
      clearCart();
      
      toast({
        title: language === 'ar' ? 'تم إرسال طلبك بنجاح!' : 'Order submitted successfully!',
        description: language === 'ar' ? `رقم الطلب: ${orderId}` : `Order ID: ${orderId}`,
      });
      
      navigate('/order-success', { state: { orderId, total: grandTotal } });
      setIsSubmitting(false);
    }, 1500);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background" dir={dir}>
        <Helmet>
          <title>{language === 'ar' ? 'إتمام الطلب | الجودية' : 'Checkout | Al-Joudia'}</title>
        </Helmet>
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <div className="w-24 h-24 bg-secondary/50 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="w-12 h-12 text-muted-foreground" />
          </div>
          <h1 className="text-2xl font-bold mb-4">
            {language === 'ar' ? 'سلتك فارغة' : 'Your cart is empty'}
          </h1>
          <p className="text-muted-foreground mb-6">
            {language === 'ar' ? 'أضف منتجات للمتابعة' : 'Add products to continue'}
          </p>
          <Link to="/products">
            <Button size="lg">
              {language === 'ar' ? 'تصفح المنتجات' : 'Browse Products'}
            </Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" dir={dir}>
      <Helmet>
        <title>{language === 'ar' ? 'إتمام الطلب | الجودية للحلويات' : 'Checkout | Al-Joudia Sweets'}</title>
      </Helmet>
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-secondary/20 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary">{t('home')}</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/products" className="hover:text-primary">{t('products')}</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground font-medium">{language === 'ar' ? 'إتمام الطلب' : 'Checkout'}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-8">{language === 'ar' ? 'إتمام الطلب' : 'Checkout'}</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form Section */}
            <div className="lg:col-span-2 space-y-6">
              {/* Customer Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5 text-primary" />
                    {language === 'ar' ? 'معلومات العميل' : 'Customer Information'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">{language === 'ar' ? 'الاسم الكامل' : 'Full Name'} *</Label>
                      <Input id="name" name="name" value={formData.name} onChange={handleInputChange} className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="phone">{language === 'ar' ? 'رقم الجوال' : 'Phone Number'} *</Label>
                      <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleInputChange} className="mt-1" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="email">{language === 'ar' ? 'البريد الإلكتروني' : 'Email'}</Label>
                    <Input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} className="mt-1" />
                  </div>
                </CardContent>
              </Card>

              {/* Delivery Address */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    {language === 'ar' ? 'عنوان التوصيل' : 'Delivery Address'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="city">{language === 'ar' ? 'المدينة' : 'City'} *</Label>
                    <Input id="city" name="city" value={formData.city} onChange={handleInputChange} className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="address">{language === 'ar' ? 'العنوان التفصيلي' : 'Detailed Address'} *</Label>
                    <Textarea id="address" name="address" value={formData.address} onChange={handleInputChange} className="mt-1" rows={3} />
                  </div>
                  <div>
                    <Label htmlFor="notes">{language === 'ar' ? 'ملاحظات إضافية' : 'Additional Notes'}</Label>
                    <Textarea id="notes" name="notes" value={formData.notes} onChange={handleInputChange} className="mt-1" rows={2} />
                  </div>
                </CardContent>
              </Card>

              {/* Delivery Option */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Truck className="w-5 h-5 text-primary" />
                    {language === 'ar' ? 'خيار التوصيل' : 'Delivery Option'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={deliveryOption} onValueChange={setDeliveryOption} className="space-y-3">
                    <div className={`flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer transition-all ${deliveryOption === 'standard' ? 'border-primary bg-primary/5' : 'border-border'}`}>
                      <div className="flex items-center gap-3">
                        <RadioGroupItem value="standard" id="standard" />
                        <Label htmlFor="standard" className="cursor-pointer">
                          <span className="font-medium">{language === 'ar' ? 'توصيل عادي' : 'Standard Delivery'}</span>
                          <p className="text-sm text-muted-foreground">{language === 'ar' ? '2-4 ساعات' : '2-4 hours'}</p>
                        </Label>
                      </div>
                      <span className="font-semibold text-primary">
                        {total >= 200 ? (language === 'ar' ? 'مجاني' : 'Free') : `20 ${t('sar')}`}
                      </span>
                    </div>
                    <div className={`flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer transition-all ${deliveryOption === 'express' ? 'border-primary bg-primary/5' : 'border-border'}`}>
                      <div className="flex items-center gap-3">
                        <RadioGroupItem value="express" id="express" />
                        <Label htmlFor="express" className="cursor-pointer">
                          <span className="font-medium">{language === 'ar' ? 'توصيل سريع' : 'Express Delivery'}</span>
                          <p className="text-sm text-muted-foreground">{language === 'ar' ? 'خلال ساعة' : 'Within 1 hour'}</p>
                        </Label>
                      </div>
                      <span className="font-semibold text-primary">30 {t('sar')}</span>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-primary" />
                    {language === 'ar' ? 'طريقة الدفع' : 'Payment Method'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                    <div className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${paymentMethod === 'cash' ? 'border-primary bg-primary/5' : 'border-border'}`}>
                      <RadioGroupItem value="cash" id="cash" />
                      <Label htmlFor="cash" className="cursor-pointer flex-1">
                        <span className="font-medium">{language === 'ar' ? 'الدفع عند الاستلام' : 'Cash on Delivery'}</span>
                      </Label>
                    </div>
                    <div className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-primary bg-primary/5' : 'border-border'}`}>
                      <RadioGroupItem value="card" id="card" />
                      <Label htmlFor="card" className="cursor-pointer flex-1">
                        <span className="font-medium">{language === 'ar' ? 'بطاقة ائتمان / مدى' : 'Credit Card / Mada'}</span>
                      </Label>
                    </div>
                    <div className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${paymentMethod === 'apple' ? 'border-primary bg-primary/5' : 'border-border'}`}>
                      <RadioGroupItem value="apple" id="apple" />
                      <Label htmlFor="apple" className="cursor-pointer flex-1">
                        <span className="font-medium">Apple Pay</span>
                      </Label>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-4">
                <CardHeader>
                  <CardTitle>{language === 'ar' ? 'ملخص الطلب' : 'Order Summary'}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <img
                        src={item.image || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=100'}
                        alt={item.name}
                        className="w-14 h-14 object-cover rounded"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium line-clamp-1">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.quantity} x {item.price} {t('sar')}</p>
                      </div>
                      <span className="text-sm font-semibold">{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}

                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{language === 'ar' ? 'المجموع الفرعي' : 'Subtotal'}</span>
                      <span>{total.toFixed(2)} {t('sar')}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>{language === 'ar' ? 'التوصيل' : 'Delivery'}</span>
                      <span>{deliveryFee === 0 ? (language === 'ar' ? 'مجاني' : 'Free') : `${deliveryFee} ${t('sar')}`}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg pt-2 border-t">
                      <span>{language === 'ar' ? 'الإجمالي' : 'Total'}</span>
                      <span className="text-primary">{grandTotal.toFixed(2)} {t('sar')}</span>
                    </div>
                  </div>

                  <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <Clock className="w-4 h-4 animate-spin" />
                        {language === 'ar' ? 'جاري الإرسال...' : 'Submitting...'}
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5" />
                        {language === 'ar' ? 'تأكيد الطلب' : 'Confirm Order'}
                      </span>
                    )}
                  </Button>

                  <div className="flex items-center gap-2 text-xs text-muted-foreground justify-center">
                    <Shield className="w-4 h-4" />
                    {language === 'ar' ? 'دفع آمن ومشفر' : 'Secure & encrypted payment'}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </form>
      </div>

      <Footer />
    </div>
  );
};

export default Checkout;
