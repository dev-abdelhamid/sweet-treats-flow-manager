import React, { useState, useEffect } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import AppSidebar from '@/components/AppSidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend, Area, AreaChart
} from 'recharts';
import {
  Cake, TrendingUp, TrendingDown, DollarSign, Package, Users,
  Calendar, Clock, ChefHat, Building2, Download, Filter, 
  Target, Award, Star, BarChart3
} from 'lucide-react';
import { realBranches } from '@/data/realBranches';

interface CustomOrder {
  id: string;
  cakeType: string;
  cakeName: string;
  size: string;
  flavor: string;
  total: number;
  status: string;
  source: string;
  branchId?: string;
  branchName?: string;
  createdAt: string;
  deliveryDate: string;
  assignedChef?: string;
}

const ReportsCustomOrders = () => {
  const [orders, setOrders] = useState<CustomOrder[]>([]);
  const [dateRange, setDateRange] = useState('week');
  const [selectedBranch, setSelectedBranch] = useState('all');

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem('customOrders') || '[]');
    setOrders(savedOrders);
  }, []);

  // إحصائيات عامة
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const completedOrders = orders.filter(o => o.status === 'delivered').length;
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const inProductionOrders = orders.filter(o => o.status === 'in_production').length;
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
  const completionRate = totalOrders > 0 ? (completedOrders / totalOrders) * 100 : 0;
  const branchOrdersCount = orders.filter(o => o.source === 'branch').length;
  const websiteOrdersCount = orders.filter(o => o.source === 'website').length;

  // بيانات الرسوم البيانية
  const statusData = [
    { name: 'في الانتظار', value: pendingOrders, color: '#fbbf24' },
    { name: 'تمت الموافقة', value: orders.filter(o => o.status === 'approved').length, color: '#3b82f6' },
    { name: 'قيد الإنتاج', value: inProductionOrders, color: '#8b5cf6' },
    { name: 'جاهز', value: orders.filter(o => o.status === 'ready').length, color: '#10b981' },
    { name: 'تم التسليم', value: completedOrders, color: '#059669' },
    { name: 'مرفوض', value: orders.filter(o => o.status === 'rejected').length, color: '#ef4444' },
  ].filter(d => d.value > 0);

  const sourceData = [
    { name: 'طلبات الفروع', value: branchOrdersCount, color: '#3b82f6' },
    { name: 'طلبات الموقع', value: websiteOrdersCount, color: '#10b981' },
  ];

  // بيانات حسب نوع الكيك
  const cakeTypeData = orders.reduce((acc, order) => {
    const type = order.cakeType || 'غير محدد';
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const cakeChartData = Object.entries(cakeTypeData).map(([name, value]) => ({
    name,
    طلبات: value,
  }));

  // بيانات حسب الفرع
  const branchData = realBranches.map(branch => {
    const branchOrders = orders.filter(o => o.branchId === branch.id || o.branchName === branch.name);
    return {
      name: branch.name,
      orders: branchOrders.length,
      revenue: branchOrders.reduce((sum, o) => sum + (o.total || 0), 0),
    };
  }).filter(b => b.orders > 0);

  // بيانات حسب الشيف
  const chefData = orders.reduce((acc, order) => {
    if (order.assignedChef) {
      if (!acc[order.assignedChef]) {
        acc[order.assignedChef] = { completed: 0, total: 0, revenue: 0 };
      }
      acc[order.assignedChef].total++;
      if (order.status === 'delivered') acc[order.assignedChef].completed++;
      acc[order.assignedChef].revenue += order.total || 0;
    }
    return acc;
  }, {} as Record<string, { completed: number; total: number; revenue: number }>);

  const chefChartData = Object.entries(chefData).map(([name, data]) => ({
    name,
    مكتملة: data.completed,
    إجمالي: data.total,
    revenue: data.revenue,
  }));

  // بيانات الأداء الأسبوعي (محاكاة)
  const weeklyData = [
    { day: 'السبت', طلبات: 12, إيرادات: 4500 },
    { day: 'الأحد', طلبات: 19, إيرادات: 7200 },
    { day: 'الاثنين', طلبات: 8, إيرادات: 3100 },
    { day: 'الثلاثاء', طلبات: 15, إيرادات: 5800 },
    { day: 'الأربعاء', طلبات: 22, إيرادات: 8500 },
    { day: 'الخميس', طلبات: 28, إيرادات: 10200 },
    { day: 'الجمعة', طلبات: 35, إيرادات: 13500 },
  ];

  // بيانات المقاسات الأكثر طلباً
  const sizeData = orders.reduce((acc, order) => {
    const size = order.size || 'غير محدد';
    acc[size] = (acc[size] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const sizeChartData = Object.entries(sizeData)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  // النكهات الأكثر طلباً
  const flavorData = orders.reduce((acc, order) => {
    const flavor = order.flavor || 'غير محدد';
    acc[flavor] = (acc[flavor] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topFlavors = Object.entries(flavorData)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const COLORS = ['#f97316', '#3b82f6', '#10b981', '#8b5cf6', '#ec4899', '#f59e0b'];

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-primary/5 to-background" dir="rtl">
        <AppSidebar />
        
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold flex items-center gap-3">
                  <BarChart3 className="w-7 h-7 text-primary" />
                  تقارير الطلبات المخصصة
                </h1>
                <p className="text-muted-foreground">
                  تحليلات وإحصائيات شاملة للطلبات المخصصة
                </p>
              </div>
              
              <div className="flex flex-wrap gap-3">
                <Select value={dateRange} onValueChange={setDateRange}>
                  <SelectTrigger className="w-40">
                    <Calendar className="w-4 h-4 me-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="today">اليوم</SelectItem>
                    <SelectItem value="week">هذا الأسبوع</SelectItem>
                    <SelectItem value="month">هذا الشهر</SelectItem>
                    <SelectItem value="year">هذا العام</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedBranch} onValueChange={setSelectedBranch}>
                  <SelectTrigger className="w-40">
                    <Building2 className="w-4 h-4 me-2" />
                    <SelectValue placeholder="كل الفروع" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">كل الفروع</SelectItem>
                    {realBranches.map(branch => (
                      <SelectItem key={branch.id} value={branch.id}>{branch.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Button variant="outline">
                  <Download className="w-4 h-4 me-2" />
                  تصدير التقرير
                </Button>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="border-primary/20 bg-gradient-to-br from-primary/10 to-primary/5">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">إجمالي الطلبات</p>
                      <p className="text-3xl font-bold text-primary">{totalOrders}</p>
                      <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                        <TrendingUp className="w-3 h-3" /> +15% من الشهر الماضي
                      </p>
                    </div>
                    <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center">
                      <Cake className="w-7 h-7 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-green-200 bg-gradient-to-br from-green-50 to-green-100/50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">الإيرادات</p>
                      <p className="text-3xl font-bold text-green-700">{totalRevenue.toLocaleString()}</p>
                      <p className="text-xs text-green-600">ريال سعودي</p>
                    </div>
                    <div className="w-14 h-14 rounded-full bg-green-200 flex items-center justify-center">
                      <DollarSign className="w-7 h-7 text-green-700" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100/50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">نسبة الإنجاز</p>
                      <p className="text-3xl font-bold text-blue-700">{completionRate.toFixed(0)}%</p>
                      <p className="text-xs text-blue-600">{completedOrders} من {totalOrders}</p>
                    </div>
                    <div className="w-14 h-14 rounded-full bg-blue-200 flex items-center justify-center">
                      <Target className="w-7 h-7 text-blue-700" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-purple-100/50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">متوسط قيمة الطلب</p>
                      <p className="text-3xl font-bold text-purple-700">{avgOrderValue.toFixed(0)}</p>
                      <p className="text-xs text-purple-600">ريال سعودي</p>
                    </div>
                    <div className="w-14 h-14 rounded-full bg-purple-200 flex items-center justify-center">
                      <Award className="w-7 h-7 text-purple-700" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* حالة الطلبات */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="w-5 h-5 text-primary" />
                    توزيع حالات الطلبات
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={statusData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={5}
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}`}
                        >
                          {statusData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* مصدر الطلبات */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-primary" />
                    مصدر الطلبات
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={sourceData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={5}
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}`}
                        >
                          {sourceData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <p className="text-2xl font-bold text-blue-700">{branchOrdersCount}</p>
                      <p className="text-sm text-blue-600">طلبات الفروع</p>
                    </div>
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <p className="text-2xl font-bold text-green-700">{websiteOrdersCount}</p>
                      <p className="text-sm text-green-600">طلبات الموقع</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* الأداء الأسبوعي */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    الأداء الأسبوعي
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={weeklyData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="day" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Area 
                          type="monotone" 
                          dataKey="طلبات" 
                          stroke="#f97316" 
                          fill="#fed7aa" 
                          strokeWidth={2}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* أنواع الكيك */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Cake className="w-5 h-5 text-primary" />
                    أنواع الكيك الأكثر طلباً
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={cakeChartData} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" />
                        <YAxis dataKey="name" type="category" width={100} />
                        <Tooltip />
                        <Bar dataKey="طلبات" fill="#f97316" radius={[0, 4, 4, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row 3 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* أداء الشيفات */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ChefHat className="w-5 h-5 text-primary" />
                    أداء الشيفات
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {chefChartData.length > 0 ? (
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chefChartData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip />
                          <Legend />
                          <Bar dataKey="إجمالي" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                          <Bar dataKey="مكتملة" fill="#10b981" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  ) : (
                    <div className="h-64 flex items-center justify-center text-muted-foreground">
                      لا توجد بيانات كافية
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* النكهات المفضلة */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-primary" />
                    النكهات المفضلة
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {topFlavors.length > 0 ? topFlavors.map((flavor, index) => (
                      <div key={flavor.name} className="flex items-center justify-between p-2 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold" 
                            style={{ backgroundColor: COLORS[index], color: 'white' }}>
                            {index + 1}
                          </span>
                          <span className="font-medium">{flavor.name}</span>
                        </div>
                        <Badge variant="outline">{flavor.count} طلب</Badge>
                      </div>
                    )) : (
                      <p className="text-center text-muted-foreground py-8">لا توجد بيانات</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* أداء الفروع */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-primary" />
                  أداء الفروع
                </CardTitle>
              </CardHeader>
              <CardContent>
                {branchData.length > 0 ? (
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={branchData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis yAxisId="left" orientation="left" stroke="#3b82f6" />
                        <YAxis yAxisId="right" orientation="right" stroke="#10b981" />
                        <Tooltip />
                        <Legend />
                        <Bar yAxisId="left" dataKey="orders" name="عدد الطلبات" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                        <Bar yAxisId="right" dataKey="revenue" name="الإيرادات (ريال)" fill="#10b981" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="h-64 flex items-center justify-center text-muted-foreground">
                    <div className="text-center">
                      <Building2 className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>لا توجد طلبات مرتبطة بالفروع حالياً</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* جدول ملخص الأداء */}
            <Card>
              <CardHeader>
                <CardTitle>ملخص الأداء الشهري</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  <div className="text-center p-4 border rounded-lg">
                    <Clock className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold">{pendingOrders}</p>
                    <p className="text-sm text-muted-foreground">في الانتظار</p>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <Package className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold">{orders.filter(o => o.status === 'approved').length}</p>
                    <p className="text-sm text-muted-foreground">تمت الموافقة</p>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <ChefHat className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold">{inProductionOrders}</p>
                    <p className="text-sm text-muted-foreground">قيد الإنتاج</p>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <Target className="w-8 h-8 text-green-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold">{orders.filter(o => o.status === 'ready').length}</p>
                    <p className="text-sm text-muted-foreground">جاهز للتسليم</p>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <Award className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold">{completedOrders}</p>
                    <p className="text-sm text-muted-foreground">تم التسليم</p>
                  </div>
                  <div className="text-center p-4 border rounded-lg border-red-200">
                    <TrendingDown className="w-8 h-8 text-red-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-red-600">{orders.filter(o => o.status === 'rejected').length}</p>
                    <p className="text-sm text-muted-foreground">مرفوض</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default ReportsCustomOrders;
