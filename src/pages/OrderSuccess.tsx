import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Package, Home, Phone } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const OrderSuccess = () => {
  const { language, t, dir } = useLanguage();
  const location = useLocation();
  const { orderId, total } = location.state || { orderId: '', total: 0 };

  return (
    <div className="min-h-screen bg-background" dir={dir}>
      <Helmet>
        <title>{language === 'ar' ? 'تم الطلب بنجاح | الجودية' : 'Order Successful | Al-Joudia'}</title>
      </Helmet>
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 py-20">
        <Card className="text-center">
          <CardContent className="pt-10 pb-8 space-y-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-foreground mb-2">
                {language === 'ar' ? 'تم إرسال طلبك بنجاح!' : 'Order Submitted Successfully!'}
              </h1>
              <p className="text-muted-foreground">
                {language === 'ar' 
                  ? 'شكراً لتسوقك معنا. سنتواصل معك قريباً لتأكيد الطلب.'
                  : 'Thank you for shopping with us. We will contact you soon to confirm the order.'
                }
              </p>
            </div>

            {orderId && (
              <div className="bg-secondary/30 rounded-xl p-6">
                <p className="text-sm text-muted-foreground mb-1">
                  {language === 'ar' ? 'رقم الطلب' : 'Order Number'}
                </p>
                <p className="text-xl font-bold text-primary">{orderId}</p>
                {total > 0 && (
                  <p className="text-sm text-muted-foreground mt-2">
                    {language === 'ar' ? 'الإجمالي:' : 'Total:'} <span className="font-semibold">{total.toFixed(2)} {t('sar')}</span>
                  </p>
                )}
              </div>
            )}

            <div className="grid sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 bg-primary/5 rounded-lg">
                <Package className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-sm font-medium">{language === 'ar' ? 'جاري التحضير' : 'Being Prepared'}</p>
              </div>
              <div className="p-4 bg-secondary/30 rounded-lg">
                <Phone className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">{language === 'ar' ? 'سنتصل بك' : 'We will call you'}</p>
              </div>
              <div className="p-4 bg-secondary/30 rounded-lg">
                <Home className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">{language === 'ar' ? 'التوصيل' : 'Delivery'}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Link to="/order-tracking" className="flex-1">
                <Button className="w-full gap-2">
                  <Package className="w-4 h-4" />
                  {language === 'ar' ? 'تتبع الطلب' : 'Track Order'}
                </Button>
              </Link>
              <Link to="/products" className="flex-1">
                <Button variant="outline" className="w-full">
                  {language === 'ar' ? 'تسوق المزيد' : 'Continue Shopping'}
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default OrderSuccess;
