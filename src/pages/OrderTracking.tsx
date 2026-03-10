import React, { useState, useMemo } from 'react';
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
  Store, ShoppingBag
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { useAljoudiaStore, type Order } from '@/store/aljoudiaStore';

const OrderTracking = () => {
  const { language, dir, t } = useLanguage();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [foundOrders, setFoundOrders] = useState<Order[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const orders = useAljoudiaStore(s => s.orders);

  const handleSearch = () => {
    if (!searchTerm.trim()) {
      toast({
        title: language === 'ar' ? 'أدخل رقم الطلب أو رقم الجوال' : 'Enter order ID or phone',
        variant: 'destructive'
      });
      return;
    }

    setIsSearching(true);
    setTimeout(() => {
      const term = searchTerm.trim().toLowerCase();
      const results = orders.filter(o => 
        o.id.toLowerCase().includes(term) ||
        o.customerInfo?.phone?.includes(term) ||
        o.customerInfo?.name?.toLowerCase().includes(term)
      );
      setFoundOrders(results);
      setHasSearched(true);
      if (results.length === 0) {
        toast({
          title: language === 'ar' ? 'لم يتم العثور على طلبات' : 'No orders found',
          variant: 'destructive'
        });
      }
      setIsSearching(false);
    }, 500);
  };

  const getStatusInfo = (status: Order['status']) => {
    const map: Record<string, { label: string; labelEn: string; cls: string; step: number }> = {
      pending: { label: 'قيد الانتظار', labelEn: 'Pending', cls: 'bg-yellow-100 text-yellow-800', step: 0 },
      approved: { label: 'تمت الموافقة', labelEn: 'Approved', cls: 'bg-blue-100 text-blue-800', step: 1 },
      in_progress: { label: 'جاري التحضير', labelEn: 'Preparing', cls: 'bg-purple-100 text-purple-800', step: 2 },
      ready: { label: 'جاهز', labelEn: 'Ready', cls: 'bg-emerald-100 text-emerald-800', step: 3 },
      delivered: { label: 'تم التسليم', labelEn: 'Delivered', cls: 'bg-green-100 text-green-800', step: 4 },
      completed: { label: 'مكتمل', labelEn: 'Completed', cls: 'bg-green-100 text-green-800', step: 4 },
      cancelled: { label: 'ملغي', labelEn: 'Cancelled', cls: 'bg-red-100 text-red-800', step: -1 },
      partially_available: { label: 'متوفر جزئياً', labelEn: 'Partial', cls: 'bg-orange-100 text-orange-800', step: 1 },
    };
    return map[status] || { label: status, labelEn: status, cls: 'bg-muted text-muted-foreground', step: 0 };
  };

  const stages = [
    { label: 'تم الاستلام', labelEn: 'Received', icon: Package },
    { label: 'تمت الموافقة', labelEn: 'Approved', icon: CheckCircle },
    { label: 'جاري التحضير', labelEn: 'Preparing', icon: ChefHat },
    { label: 'جاهز', labelEn: 'Ready', icon: Warehouse },
    { label: 'تم التسليم', labelEn: 'Delivered', icon: Home },
  ];

  return (
    <>
      <Helmet>
        <title>{language === 'ar' ? 'تتبع الطلب | الجودية للحلويات' : 'Order Tracking | Al-Joudia Sweets'}</title>
      </Helmet>

      <div className="min-h-screen bg-background" dir={dir}>
        <Navbar />

        {/* Hero */}
        <section className="relative bg-gradient-to-br from-primary/10 via-secondary/20 to-accent/10 py-16">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30 px-4 py-2">
              <Truck className="w-4 h-4 me-2" />
              {language === 'ar' ? 'تتبع طلبك' : 'Track Your Order'}
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {language === 'ar' ? 'تتبع حالة طلبك' : 'Track Your Order Status'}
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              {language === 'ar'
                ? 'أدخل رقم الطلب أو رقم الجوال لمتابعة حالة طلبك'
                : 'Enter your order number or phone to track your order status'}
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 py-12">
          {/* Search */}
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
                  <Label>{language === 'ar' ? 'رقم الطلب أو رقم الجوال' : 'Order ID or Phone'}</Label>
                  <Input
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    placeholder={language === 'ar' ? 'أدخل رقم الطلب أو رقم الجوال...' : 'Enter order ID or phone...'}
                    className="mt-2"
                  />
                </div>
                <div className="flex items-end">
                  <Button onClick={handleSearch} disabled={isSearching} className="w-full gap-2">
                    {isSearching ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                    {language === 'ar' ? 'بحث' : 'Search'}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          {hasSearched && foundOrders.length === 0 && (
            <Card className="p-12 text-center">
              <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-40" />
              <h3 className="text-lg font-semibold mb-2">
                {language === 'ar' ? 'لم يتم العثور على طلبات' : 'No orders found'}
              </h3>
              <p className="text-muted-foreground">
                {language === 'ar' ? 'تأكد من البيانات وحاول مرة أخرى' : 'Check the details and try again'}
              </p>
            </Card>
          )}

          {foundOrders.length > 0 && (
            <div className="space-y-6">
              {foundOrders.map(order => {
                const status = getStatusInfo(order.status);
                const isPickup = order.deliveryMethod === 'pickup';

                return (
                  <Card key={order.id} className="border-primary/20">
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between flex-wrap gap-4">
                        <div>
                          <CardTitle className="text-lg flex items-center gap-2">
                            <ShoppingBag className="w-5 h-5 text-primary" />
                            {order.id.slice(0, 12)}
                          </CardTitle>
                          <p className="text-sm text-muted-foreground mt-1">
                            {new Date(order.createdAt).toLocaleDateString('ar-SA')} - {new Date(order.createdAt).toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                        <Badge className={status.cls}>
                          {language === 'ar' ? status.label : status.labelEn}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Progress Steps */}
                      {order.status !== 'cancelled' && (
                        <div className="flex items-center justify-between px-2">
                          {stages.map((stage, i) => {
                            const active = i <= status.step;
                            const Icon = stage.icon;
                            return (
                              <div key={i} className="flex flex-col items-center gap-1 flex-1">
                                <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                                  active ? 'bg-green-500' : 'bg-muted'
                                }`}>
                                  <Icon className={`w-4 h-4 ${active ? 'text-white' : 'text-muted-foreground'}`} />
                                </div>
                                <span className={`text-[10px] text-center ${active ? 'text-green-700 font-medium' : 'text-muted-foreground'}`}>
                                  {language === 'ar' ? stage.label : stage.labelEn}
                                </span>
                                {i < stages.length - 1 && (
                                  <div className={`hidden md:block absolute w-full h-0.5 ${active ? 'bg-green-500' : 'bg-muted'}`} />
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Order Info */}
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-3">
                          {order.customerInfo && (
                            <>
                              <div className="flex items-center gap-2 text-sm">
                                <Phone className="w-4 h-4 text-muted-foreground" />
                                <span>{order.customerInfo.phone}</span>
                              </div>
                              {order.deliveryMethod === 'delivery' && order.customerInfo.address && (
                                <div className="flex items-start gap-2 text-sm">
                                  <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                                  <span>{order.customerInfo.city} - {order.customerInfo.address}</span>
                                </div>
                              )}
                            </>
                          )}
                          <div className="flex items-center gap-2 text-sm">
                            {isPickup ? (
                              <>
                                <Store className="w-4 h-4 text-muted-foreground" />
                                <span>{language === 'ar' ? 'استلام من الفرع' : 'Branch Pickup'}</span>
                              </>
                            ) : (
                              <>
                                <Truck className="w-4 h-4 text-muted-foreground" />
                                <span>{language === 'ar' ? 'توصيل للعنوان' : 'Home Delivery'}</span>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Items */}
                        <div className="bg-secondary/30 rounded-lg p-3">
                          <h4 className="text-sm font-medium mb-2">{language === 'ar' ? 'المنتجات' : 'Products'}</h4>
                          <div className="space-y-1">
                            {order.products.map((p, i) => (
                              <div key={i} className="flex justify-between text-sm">
                                <span>{p.productName} × {p.quantity}</span>
                                <span className="font-medium">{(p.price * p.quantity).toFixed(0)} {t('sar')}</span>
                              </div>
                            ))}
                          </div>
                          <div className="border-t border-border mt-2 pt-2 flex justify-between font-bold">
                            <span>{language === 'ar' ? 'الإجمالي' : 'Total'}</span>
                            <span className="text-primary">{order.totalAmount.toFixed(0)} {t('sar')}</span>
                          </div>
                        </div>
                      </div>

                      {order.notes && (
                        <div className="p-3 bg-yellow-50 rounded-lg text-sm text-yellow-800">
                          <strong>{language === 'ar' ? 'ملاحظات:' : 'Notes:'}</strong> {order.notes}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>

        <Footer />
      </div>
    </>
  );
};

export default OrderTracking;
