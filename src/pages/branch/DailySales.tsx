
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp, 
  DollarSign, 
  ShoppingCart, 
  Users,
  Download,
  Calendar
} from 'lucide-react';

const DailySales = () => {
  const todaySales = [
    {
      id: 'SALE-001',
      customerName: 'أحمد محمد',
      items: [
        { name: 'كنافة بالجبن', quantity: 2, price: 45 },
        { name: 'بقلاوة بالفستق', quantity: 1, price: 35 }
      ],
      total: 125,
      time: '14:30',
      paymentMethod: 'نقداً'
    },
    {
      id: 'SALE-002',
      customerName: 'فاطمة أحمد',
      items: [
        { name: 'كيك شوكولاتة', quantity: 1, price: 85 }
      ],
      total: 85,
      time: '13:15',
      paymentMethod: 'كارت'
    },
    {
      id: 'SALE-003',
      customerName: 'محمد سالم',
      items: [
        { name: 'تارت فراولة', quantity: 3, price: 35 }
      ],
      total: 105,
      time: '12:45',
      paymentMethod: 'نقداً'
    }
  ];

  const salesSummary = {
    totalSales: 1850,
    totalOrders: 24,
    avgOrderValue: 77,
    cashSales: 1200,
    cardSales: 650
  };

  return (
    <DashboardLayout 
      title="المبيعات اليومية" 
      subtitle="تتبع وإدارة مبيعات اليوم"
    >
      <div className="space-y-6">
        {/* ملخص المبيعات */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-green-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-green-700">
                إجمالي المبيعات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-800">
                {salesSummary.totalSales.toLocaleString()} ر.س
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-blue-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">
                عدد الطلبات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-800">{salesSummary.totalOrders}</div>
            </CardContent>
          </Card>
          
          <Card className="border-purple-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-purple-700">
                متوسط قيمة الطلب
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-800">{salesSummary.avgOrderValue} ر.س</div>
            </CardContent>
          </Card>
          
          <Card className="border-orange-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-orange-700">
                مبيعات نقدية
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-800">
                {salesSummary.cashSales.toLocaleString()} ر.س
              </div>
            </CardContent>
          </Card>
        </div>

        {/* تحليل وسائل الدفع */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                توزيع وسائل الدفع
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>نقداً</span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold">{salesSummary.cashSales.toLocaleString()} ر.س</span>
                    <Badge className="bg-green-100 text-green-800">
                      {Math.round((salesSummary.cashSales / salesSummary.totalSales) * 100)}%
                    </Badge>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span>بطاقة ائتمان</span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold">{salesSummary.cardSales.toLocaleString()} ر.س</span>
                    <Badge className="bg-blue-100 text-blue-800">
                      {Math.round((salesSummary.cardSales / salesSummary.totalSales) * 100)}%
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                إجراءات التقارير
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Button className="w-full bg-purple-600 hover:bg-purple-700">
                  <Download className="w-4 h-4 mr-2" />
                  تحميل تقرير يومي
                </Button>
                <Button variant="outline" className="w-full">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  مقارنة مع الأمس
                </Button>
                <Button variant="outline" className="w-full">
                  <Users className="w-4 h-4 mr-2" />
                  تحليل العملاء
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* المبيعات التفصيلية */}
        <Card>
          <CardHeader>
            <CardTitle>تفاصيل المبيعات اليوم</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {todaySales.map((sale) => (
                <div key={sale.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-semibold">{sale.id}</h4>
                      <p className="text-sm text-gray-600">
                        العميل: {sale.customerName} • الوقت: {sale.time}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg text-green-600">
                        {sale.total} ر.س
                      </div>
                      <Badge variant="outline">
                        {sale.paymentMethod}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    {sale.items.map((item, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span>{item.name} x {item.quantity}</span>
                        <span>{item.price * item.quantity} ر.س</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default DailySales;
