import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Package, Truck, CheckCircle, Clock, MapPin, Phone,
  Search, ChefHat, Warehouse, Route, Home, RefreshCw,
  MessageCircle, Star
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';

interface OrderStep {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  status: 'completed' | 'current' | 'pending';
  time?: string;
}

interface OrderDetails {
  orderId: string;
  status: string;
  customerName: string;
  phone: string;
  branch: string;
  items: { name: string; quantity: number; price: number }[];
  totalAmount: number;
  orderDate: string;
  estimatedDelivery: string;
  deliveryAddress: string;
  driverName?: string;
  driverPhone?: string;
  steps: OrderStep[];
}

const OrderTracking = () => {
  const { language, dir, t } = useLanguage();
  const { toast } = useToast();
  const [orderNumber, setOrderNumber] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [orderDetails, setOrderDetails] = useState<OrderDetails | null>(null);

  // Mock order data - in production this would come from API
  const mockOrders: Record<string, OrderDetails> = {
    'ORD-2024-001': {
      orderId: 'ORD-2024-001',
      status: 'in_transit',
      customerName: language === 'ar' ? 'أحمد محمد' : 'Ahmed Mohamed',
      phone: '0551234567',
      branch: language === 'ar' ? 'فرع بريدة' : 'Buraidah Branch',
      items: [
        { name: language === 'ar' ? 'كيك شوكولاتة فاخر' : 'Premium Chocolate Cake', quantity: 1, price: 180 },
        { name: language === 'ar' ? 'بقلاوة تركية' : 'Turkish Baklava', quantity: 2, price: 90 },
      ],
      totalAmount: 270,
      orderDate: '2024-01-10 14:30',
      estimatedDelivery: '2024-01-10 17:00',
      deliveryAddress: language === 'ar' ? 'بريدة - حي الصفراء - شارع الملك فهد' : 'Buraidah - Al Safra District - King Fahd Road',
      driverName: language === 'ar' ? 'خالد العتيبي' : 'Khalid Al-Otaibi',
      driverPhone: '0559876543',
      steps: [
        {
          id: '1',
          title: language === 'ar' ? 'تم استلام الطلب' : 'Order Received',
          description: language === 'ar' ? 'تم استلام طلبك بنجاح' : 'Your order has been received successfully',
          icon: Package,
          status: 'completed',
          time: '14:30'
        },
        {
          id: '2',
          title: language === 'ar' ? 'جاري التحضير' : 'Being Prepared',
          description: language === 'ar' ? 'يتم تحضير طلبك الآن بعناية' : 'Your order is being prepared with care',
          icon: ChefHat,
          status: 'completed',
          time: '14:45'
        },
        {
          id: '3',
          title: language === 'ar' ? 'جاهز للتوصيل' : 'Ready for Delivery',
          description: language === 'ar' ? 'طلبك جاهز وتم تسليمه للسائق' : 'Your order is ready and handed to the driver',
          icon: Warehouse,
          status: 'completed',
          time: '15:30'
        },
        {
          id: '4',
          title: language === 'ar' ? 'في الطريق إليك' : 'On the Way',
          description: language === 'ar' ? 'السائق في طريقه إلى موقعك' : 'Driver is on the way to your location',
          icon: Truck,
          status: 'current',
          time: '16:00'
        },
        {
          id: '5',
          title: language === 'ar' ? 'تم التسليم' : 'Delivered',
          description: language === 'ar' ? 'تم توصيل طلبك بنجاح' : 'Your order has been delivered successfully',
          icon: Home,
          status: 'pending',
        },
      ]
    },
    'ORD-2024-002': {
      orderId: 'ORD-2024-002',
      status: 'preparing',
      customerName: language === 'ar' ? 'سارة أحمد' : 'Sara Ahmed',
      phone: '0559876543',
      branch: language === 'ar' ? 'فرع عنيزة' : 'Unaizah Branch',
      items: [
        { name: language === 'ar' ? 'كيك زفاف 3 طبقات' : '3-Tier Wedding Cake', quantity: 1, price: 1500 },
      ],
      totalAmount: 1500,
      orderDate: '2024-01-10 10:00',
      estimatedDelivery: '2024-01-12 14:00',
      deliveryAddress: language === 'ar' ? 'عنيزة - حي الملك فهد' : 'Unaizah - King Fahd District',
      steps: [
        {
          id: '1',
          title: language === 'ar' ? 'تم استلام الطلب' : 'Order Received',
          description: language === 'ar' ? 'تم استلام طلبك بنجاح' : 'Your order has been received successfully',
          icon: Package,
          status: 'completed',
          time: '10:00'
        },
        {
          id: '2',
          title: language === 'ar' ? 'جاري التحضير' : 'Being Prepared',
          description: language === 'ar' ? 'يتم تحضير طلبك الآن بعناية فائقة' : 'Your order is being prepared with extra care',
          icon: ChefHat,
          status: 'current',
          time: '10:30'
        },
        {
          id: '3',
          title: language === 'ar' ? 'جاهز للتوصيل' : 'Ready for Delivery',
          description: language === 'ar' ? 'طلبك جاهز وتم تسليمه للسائق' : 'Your order is ready',
          icon: Warehouse,
          status: 'pending',
        },
        {
          id: '4',
          title: language === 'ar' ? 'في الطريق إليك' : 'On the Way',
          description: language === 'ar' ? 'السائق في طريقه إلى موقعك' : 'Driver on the way',
          icon: Truck,
          status: 'pending',
        },
        {
          id: '5',
          title: language === 'ar' ? 'تم التسليم' : 'Delivered',
          description: language === 'ar' ? 'تم توصيل طلبك بنجاح' : 'Delivered',
          icon: Home,
          status: 'pending',
        },
      ]
    },
  };

  const handleSearch = () => {
    if (!orderNumber) {
      toast({
        title: language === 'ar' ? 'أدخل رقم الطلب' : 'Enter Order Number',
        variant: 'destructive'
      });
      return;
    }

    setIsSearching(true);
    
    // Simulate API call
    setTimeout(() => {
      const order = mockOrders[orderNumber.toUpperCase()];
      if (order) {
        setOrderDetails(order);
      } else {
        toast({
          title: language === 'ar' ? 'لم يتم العثور على الطلب' : 'Order Not Found',
          description: language === 'ar' ? 'تأكد من رقم الطلب وحاول مرة أخرى' : 'Please check the order number and try again',
          variant: 'destructive'
        });
        setOrderDetails(null);
      }
      setIsSearching(false);
    }, 1000);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-yellow-500">{language === 'ar' ? 'قيد الانتظار' : 'Pending'}</Badge>;
      case 'preparing':
        return <Badge className="bg-blue-500">{language === 'ar' ? 'جاري التحضير' : 'Preparing'}</Badge>;
      case 'in_transit':
        return <Badge className="bg-primary">{language === 'ar' ? 'في الطريق' : 'In Transit'}</Badge>;
      case 'delivered':
        return <Badge className="bg-green-500">{language === 'ar' ? 'تم التسليم' : 'Delivered'}</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <>
      <Helmet>
        <title>{language === 'ar' ? 'تتبع الطلب | الجودية للحلويات' : 'Order Tracking | Al-Joudia Sweets'}</title>
      </Helmet>

      <div className="min-h-screen bg-background" dir={dir}>
        <Navbar />

        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary/10 via-secondary/20 to-accent/10 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30 px-4 py-2">
              <Truck className="w-4 h-4 me-2" />
              {language === 'ar' ? 'تتبع طلبك' : 'Track Your Order'}
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {language === 'ar' ? 'تتبع حالة طلبك' : 'Track Your Order Status'}
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              {language === 'ar' 
                ? 'أدخل رقم الطلب لمتابعة حالته ومعرفة موقع التوصيل لحظياً'
                : 'Enter your order number to track its status and delivery location in real-time'
              }
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Search Form */}
          <Card className="mb-8 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <Search className="w-5 h-5 text-primary" />
                {language === 'ar' ? 'البحث عن الطلب' : 'Search Order'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <Label htmlFor="orderNumber">{language === 'ar' ? 'رقم الطلب' : 'Order Number'}</Label>
                  <Input
                    id="orderNumber"
                    value={orderNumber}
                    onChange={(e) => setOrderNumber(e.target.value)}
                    placeholder={language === 'ar' ? 'مثال: ORD-2024-001' : 'Example: ORD-2024-001'}
                    className="mt-2"
                  />
                </div>
                <div className="flex items-end">
                  <Button onClick={handleSearch} disabled={isSearching} className="w-full gap-2">
                    {isSearching ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : (
                      <Search className="w-4 h-4" />
                    )}
                    {language === 'ar' ? 'بحث' : 'Search'}
                  </Button>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-3">
                {language === 'ar' 
                  ? 'جرب: ORD-2024-001 أو ORD-2024-002'
                  : 'Try: ORD-2024-001 or ORD-2024-002'
                }
              </p>
            </CardContent>
          </Card>

          {/* Order Details */}
          {orderDetails && (
            <div className="space-y-6">
              {/* Order Info */}
              <Card className="border-primary/20">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <CardTitle className="text-xl">{language === 'ar' ? 'تفاصيل الطلب' : 'Order Details'}</CardTitle>
                      <p className="text-muted-foreground mt-1">{orderDetails.orderId}</p>
                    </div>
                    {getStatusBadge(orderDetails.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Package className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">{language === 'ar' ? 'الفرع' : 'Branch'}</p>
                          <p className="font-medium text-foreground">{orderDetails.branch}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Clock className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">{language === 'ar' ? 'تاريخ الطلب' : 'Order Date'}</p>
                          <p className="font-medium text-foreground">{orderDetails.orderDate}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                          <Truck className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">{language === 'ar' ? 'التوصيل المتوقع' : 'Expected Delivery'}</p>
                          <p className="font-medium text-green-600">{orderDetails.estimatedDelivery}</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">{language === 'ar' ? 'عنوان التوصيل' : 'Delivery Address'}</p>
                          <p className="font-medium text-foreground">{orderDetails.deliveryAddress}</p>
                        </div>
                      </div>
                      {orderDetails.driverName && (
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                            <Truck className="w-5 h-5 text-accent" />
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">{language === 'ar' ? 'السائق' : 'Driver'}</p>
                            <p className="font-medium text-foreground">{orderDetails.driverName}</p>
                            <a href={`tel:${orderDetails.driverPhone}`} className="text-sm text-primary hover:underline flex items-center gap-1">
                              <Phone className="w-3 h-3" />
                              {orderDetails.driverPhone}
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tracking Steps */}
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Route className="w-5 h-5 text-primary" />
                    {language === 'ar' ? 'مراحل الطلب' : 'Order Progress'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-1">
                    {orderDetails.steps.map((step, index) => (
                      <div key={step.id} className="relative flex gap-4">
                        {/* Line */}
                        {index < orderDetails.steps.length - 1 && (
                          <div className={`absolute start-5 top-12 w-0.5 h-full -translate-x-1/2 ${
                            step.status === 'completed' ? 'bg-green-500' : 'bg-border'
                          }`} />
                        )}
                        
                        {/* Icon */}
                        <div className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                          step.status === 'completed' 
                            ? 'bg-green-500 text-white' 
                            : step.status === 'current'
                            ? 'bg-primary text-primary-foreground animate-pulse'
                            : 'bg-muted text-muted-foreground'
                        }`}>
                          {step.status === 'completed' ? (
                            <CheckCircle className="w-5 h-5" />
                          ) : (
                            <step.icon className="w-5 h-5" />
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 pb-8">
                          <div className="flex items-center justify-between">
                            <h3 className={`font-bold ${
                              step.status === 'completed' ? 'text-green-600' : 
                              step.status === 'current' ? 'text-primary' : 'text-muted-foreground'
                            }`}>
                              {step.title}
                            </h3>
                            {step.time && (
                              <span className="text-sm text-muted-foreground">{step.time}</span>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{step.description}</p>
                          {step.status === 'current' && (
                            <Badge className="mt-2 bg-primary/20 text-primary border-0 animate-pulse">
                              {language === 'ar' ? 'الحالة الحالية' : 'Current Status'}
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Order Items */}
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Package className="w-5 h-5 text-primary" />
                    {language === 'ar' ? 'محتويات الطلب' : 'Order Items'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {orderDetails.items.map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-secondary/20 rounded-xl">
                        <div>
                          <p className="font-medium text-foreground">{item.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {language === 'ar' ? 'الكمية:' : 'Qty:'} {item.quantity}
                          </p>
                        </div>
                        <p className="font-bold text-primary">{item.price} {t('sar')}</p>
                      </div>
                    ))}
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <p className="font-bold text-lg text-foreground">{language === 'ar' ? 'الإجمالي' : 'Total'}</p>
                      <p className="font-bold text-xl text-primary">{orderDetails.totalAmount} {t('sar')}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Actions */}
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="flex-1">
                  <Button variant="outline" className="w-full gap-2">
                    <MessageCircle className="w-4 h-4" />
                    {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                  </Button>
                </Link>
                <Link to="/products" className="flex-1">
                  <Button className="w-full gap-2">
                    <Package className="w-4 h-4" />
                    {language === 'ar' ? 'طلب جديد' : 'New Order'}
                  </Button>
                </Link>
              </div>
            </div>
          )}

          {/* No Order State */}
          {!orderDetails && !isSearching && (
            <div className="text-center py-16">
              <div className="w-24 h-24 mx-auto mb-6 bg-secondary/50 rounded-full flex items-center justify-center">
                <Package className="w-12 h-12 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                {language === 'ar' ? 'ابحث عن طلبك' : 'Search for Your Order'}
              </h3>
              <p className="text-muted-foreground mb-6">
                {language === 'ar' 
                  ? 'أدخل رقم الطلب في الأعلى لعرض تفاصيله ومتابعة حالته'
                  : 'Enter your order number above to view its details and track its status'
                }
              </p>
              <Link to="/products">
                <Button variant="outline" className="gap-2">
                  {language === 'ar' ? 'تصفح المنتجات' : 'Browse Products'}
                </Button>
              </Link>
            </div>
          )}
        </div>

        <Footer />
      </div>
    </>
  );
};

export default OrderTracking;
