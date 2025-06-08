
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Download, TrendingUp, ShoppingCart, Package, Users, Building2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const ReportsDaily = () => {
  const [selectedDate, setSelectedDate] = useState('2024-01-15');

  const dailyStats = {
    totalOrders: 156,
    totalRevenue: 42500,
    completedOrders: 134,
    pendingOrders: 22,
    avgOrderValue: 272,
    topProduct: 'كنافة نابلسية'
  };

  const branchData = [
    { name: 'فرع الرياض', orders: 45, revenue: 15000, growth: '+12%' },
    { name: 'فرع جدة', orders: 32, revenue: 12000, growth: '+8%' },
    { name: 'فرع مكة', orders: 28, revenue: 9500, growth: '+15%' },
    { name: 'فرع الدمام', orders: 24, revenue: 6000, growth: '-3%' }
  ];

  const hourlyOrders = [
    { hour: '08:00', orders: 5 },
    { hour: '09:00', orders: 12 },
    { hour: '10:00', orders: 18 },
    { hour: '11:00', orders: 25 },
    { hour: '12:00', orders: 22 },
    { hour: '13:00', orders: 15 },
    { hour: '14:00', orders: 8 },
    { hour: '15:00', orders: 10 },
    { hour: '16:00', orders: 20 },
    { hour: '17:00', orders: 15 },
    { hour: '18:00', orders: 12 },
    { hour: '19:00', orders: 8 }
  ];

  const productSales = [
    { name: 'حلويات شرقية', value: 45, color: '#10b981' },
    { name: 'كيك وحلويات غربية', value: 30, color: '#3b82f6' },
    { name: 'معمول', value: 15, color: '#f59e0b' },
    { name: 'شوكولاتة', value: 10, color: '#ef4444' }
  ];

  const topProducts = [
    { name: 'كنافة نابلسية', sales: 45, revenue: 2025 },
    { name: 'تشيز كيك فراولة', sales: 32, revenue: 2080 },
    { name: 'بسبوسة بالقشطة', sales: 28, revenue: 980 },
    { name: 'معمول تمر', sales: 25, revenue: 625 },
    { name: 'كيك شوكولاتة', sales: 22, revenue: 2090 }
  ];

  return (
    <DashboardLayout title="التقارير اليومية" subtitle="متابعة الأداء اليومي للمبيعات والطلبات">
      <div className="space-y-6">
        {/* تحديد التاريخ */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between gap-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-emerald-600" />
                <h3 className="font-medium">تقرير يوم</h3>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <Button className="bg-emerald-600 hover:bg-emerald-700">
                <Download className="w-4 h-4 ml-2" />
                تصدير التقرير
              </Button>
            </div>
          </CardHeader>
        </Card>

        {/* الإحصائيات الرئيسية */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي الطلبات</p>
                  <p className="text-2xl font-bold text-emerald-600">{dailyStats.totalOrders}</p>
                </div>
                <ShoppingCart className="w-8 h-8 text-emerald-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي المبيعات</p>
                  <p className="text-2xl font-bold text-green-600">
                    {dailyStats.totalRevenue.toLocaleString()} ر.س
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">طلبات مكتملة</p>
                  <p className="text-2xl font-bold text-blue-600">{dailyStats.completedOrders}</p>
                </div>
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">طلبات معلقة</p>
                  <p className="text-2xl font-bold text-yellow-600">{dailyStats.pendingOrders}</p>
                </div>
                <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">متوسط قيمة الطلب</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {dailyStats.avgOrderValue} ر.س
                  </p>
                </div>
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">المنتج الأكثر مبيعاً</p>
                  <p className="text-lg font-bold text-orange-600">{dailyStats.topProduct}</p>
                </div>
                <Package className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">نظرة عامة</TabsTrigger>
            <TabsTrigger value="branches">أداء الفروع</TabsTrigger>
            <TabsTrigger value="products">المنتجات</TabsTrigger>
            <TabsTrigger value="timeline">التوقيتات</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>الطلبات حسب الساعة</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={hourlyOrders}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="hour" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="orders" fill="#10b981" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>توزيع المبيعات حسب النوع</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={productSales}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {productSales.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="branches" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="w-5 h-5" />
                  أداء الفروع اليوم
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {branchData.map((branch, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <h3 className="font-medium">{branch.name}</h3>
                        <div className="flex gap-4 mt-2 text-sm text-gray-600">
                          <span>{branch.orders} طلب</span>
                          <span>{branch.revenue.toLocaleString()} ر.س</span>
                        </div>
                      </div>
                      <div className="text-left">
                        <Badge className={
                          branch.growth.startsWith('+') 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }>
                          {branch.growth}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>أفضل المنتجات مبيعاً اليوم</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topProducts.map((product, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                          <span className="font-bold text-emerald-600">{index + 1}</span>
                        </div>
                        <div>
                          <h3 className="font-medium">{product.name}</h3>
                          <p className="text-sm text-gray-600">{product.sales} قطعة مباعة</p>
                        </div>
                      </div>
                      <div className="text-left">
                        <p className="font-bold text-emerald-600">{product.revenue.toLocaleString()} ر.س</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="timeline" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>تدفق الطلبات عبر اليوم</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={hourlyOrders}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hour" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="orders" stroke="#10b981" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default ReportsDaily;
