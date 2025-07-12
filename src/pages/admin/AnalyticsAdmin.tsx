
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Calendar, TrendingUp, TrendingDown, BarChart3, PieChart as PieChartIcon, Download } from 'lucide-react';
import { analyticsService } from '@/services';
import { toast } from 'sonner';

const AnalyticsAdmin = () => {
  const [dateRange, setDateRange] = useState({
    startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0]
  });
  const [analytics, setAnalytics] = useState<any>({
    revenue: { total: 0, growth: 0, trend: [] },
    orders: { total: 0, growth: 0, trend: [] },
    returns: { total: 0, growth: 0, trend: [] },
    branches: [],
    products: [],
    chefs: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalyticsData();
  }, [dateRange]);

  const loadAnalyticsData = async () => {
    try {
      setLoading(true);
      const [revenueData, orderData, returnData, branchData, productData, chefData] = await Promise.all([
        analyticsService.getRevenueAnalytics({ startDate: dateRange.startDate, endDate: dateRange.endDate }),
        analyticsService.getOrderAnalytics({ startDate: dateRange.startDate, endDate: dateRange.endDate }),
        analyticsService.getReturnAnalytics({ startDate: dateRange.startDate, endDate: dateRange.endDate }),
        analyticsService.getBranchAnalytics({ startDate: dateRange.startDate, endDate: dateRange.endDate }),
        analyticsService.getProductAnalytics({ startDate: dateRange.startDate, endDate: dateRange.endDate }),
        analyticsService.getChefAnalytics({ startDate: dateRange.startDate, endDate: dateRange.endDate })
      ]);
      
      setAnalytics({
        revenue: revenueData,
        orders: orderData,
        returns: returnData,
        branches: branchData,
        products: productData,
        chefs: chefData
      });
    } catch (error) {
      toast.error('فشل في تحميل بيانات التحليلات');
      console.error('Error loading analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDateRangeChange = (field: string, value: string) => {
    setDateRange(prev => ({ ...prev, [field]: value }));
  };

  const exportReport = () => {
    toast.success('سيتم تحميل التقرير قريباً');
  };

  const COLORS = ['#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4', '#F97316'];

  if (loading) {
    return (
      <DashboardLayout title="التحليلات والتقارير" subtitle="جاري تحميل البيانات...">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="التحليلات والتقارير" subtitle="تحليلات ذكية وتقارير شاملة">
      <div className="space-y-6">
        {/* فلاتر التاريخ */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                فترة التقرير
              </CardTitle>
              <div className="flex gap-4 items-center">
                <div className="flex gap-2 items-center">
                  <label className="text-sm">من:</label>
                  <input
                    type="date"
                    value={dateRange.startDate}
                    onChange={(e) => handleDateRangeChange('startDate', e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div className="flex gap-2 items-center">
                  <label className="text-sm">إلى:</label>
                  <input
                    type="date"
                    value={dateRange.endDate}
                    onChange={(e) => handleDateRangeChange('endDate', e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <Button onClick={exportReport} className="bg-emerald-600 hover:bg-emerald-700">
                  <Download className="w-4 h-4 ml-1" />
                  تصدير التقرير
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* المؤشرات الرئيسية */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي الإيرادات</p>
                  <p className="text-3xl font-bold text-emerald-600">
                    {analytics.revenue.total.toLocaleString()} ر.س
                  </p>
                  <div className="flex items-center gap-1 mt-1">
                    {analytics.revenue.growth >= 0 ? (
                      <TrendingUp className="w-4 h-4 text-green-500" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-500" />
                    )}
                    <span className={`text-sm ${analytics.revenue.growth >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {Math.abs(analytics.revenue.growth)}%
                    </span>
                  </div>
                </div>
                <BarChart3 className="w-12 h-12 text-emerald-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي الطلبات</p>
                  <p className="text-3xl font-bold text-blue-600">{analytics.orders.total}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {analytics.orders.growth >= 0 ? (
                      <TrendingUp className="w-4 h-4 text-green-500" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-500" />
                    )}
                    <span className={`text-sm ${analytics.orders.growth >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {Math.abs(analytics.orders.growth)}%
                    </span>
                  </div>
                </div>
                <PieChartIcon className="w-12 h-12 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي المرتجعات</p>
                  <p className="text-3xl font-bold text-red-600">{analytics.returns.total}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {analytics.returns.growth <= 0 ? (
                      <TrendingDown className="w-4 h-4 text-green-500" />
                    ) : (
                      <TrendingUp className="w-4 h-4 text-red-500" />
                    )}
                    <span className={`text-sm ${analytics.returns.growth <= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {Math.abs(analytics.returns.growth)}%
                    </span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <div className="w-6 h-6 bg-red-500 rounded-full"></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="revenue" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="revenue">الإيرادات</TabsTrigger>
            <TabsTrigger value="orders">الطلبات</TabsTrigger>
            <TabsTrigger value="branches">الفروع</TabsTrigger>
            <TabsTrigger value="products">المنتجات</TabsTrigger>
            <TabsTrigger value="chefs">الشيفات</TabsTrigger>
          </TabsList>

          <TabsContent value="revenue" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>اتجاه الإيرادات</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <AreaChart data={analytics.revenue.trend}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="revenue" stroke="#10B981" fill="#10B981" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="orders" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>اتجاه الطلبات</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={analytics.orders.trend}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="orders" stroke="#3B82F6" strokeWidth={3} />
                    <Line type="monotone" dataKey="returns" stroke="#EF4444" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="branches" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>أداء الفروع - الطلبات</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={analytics.branches}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="orders" fill="#10B981" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>أداء الفروع - الإيرادات</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={analytics.branches}
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        dataKey="revenue"
                        nameKey="name"
                      >
                        {analytics.branches.map((entry: any, index: number) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="products" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>المنتجات الأكثر طلباً</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={analytics.products.slice(0, 10)} layout="horizontal">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="name" type="category" width={100} />
                      <Tooltip />
                      <Bar dataKey="orders" fill="#F59E0B" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>المنتجات الأعلى إيراداً</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={analytics.products.slice(0, 10)} layout="horizontal">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="name" type="category" width={100} />
                      <Tooltip />
                      <Bar dataKey="revenue" fill="#10B981" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="chefs" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>أداء الشيفات</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={analytics.chefs}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="completedTasks" fill="#8B5CF6" name="المهام المكتملة" />
                    <Bar dataKey="averageTime" fill="#06B6D4" name="متوسط الوقت (دقيقة)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default AnalyticsAdmin;
