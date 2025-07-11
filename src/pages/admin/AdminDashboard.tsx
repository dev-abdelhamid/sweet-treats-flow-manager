
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ShoppingCart, 
  Package, 
  Users, 
  Building2, 
  ChefHat, 
  TrendingUp, 
  AlertTriangle, 
  BarChart3,
  RotateCcw,
  DollarSign,
  Clock,
  CheckCircle
} from 'lucide-react';
import { aljoudiaStore } from '@/store/aljoudiaStore';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line, PieChart, Cell } from 'recharts';

const AdminDashboard = () => {
  const [orders, setOrders] = useState(aljoudiaStore.getOrders());
  const [products, setProducts] = useState(aljoudiaStore.getProducts());
  const [branches, setBranches] = useState(aljoudiaStore.getBranches());
  const [chefs, setChefs] = useState(aljoudiaStore.getChefs());
  const [sales, setSales] = useState(aljoudiaStore.getSales());
  const [returns, setReturns] = useState(aljoudiaStore.getReturns());
  const [tasks, setTasks] = useState(aljoudiaStore.getTasks());

  useEffect(() => {
    const interval = setInterval(() => {
      setOrders(aljoudiaStore.getOrders());
      setSales(aljoudiaStore.getSales());
      setReturns(aljoudiaStore.getReturns());
      setTasks(aljoudiaStore.getTasks());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Calculate statistics
  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const inProgressOrders = orders.filter(o => o.status === 'in_progress').length;
  const completedOrders = orders.filter(o => o.status === 'completed').length;

  const totalSales = sales.reduce((sum, sale) => sum + sale.totalAmount, 0);
  const totalReturns = returns.reduce((sum, ret) => sum + ret.totalAmount, 0);
  const returnRate = totalSales > 0 ? (totalReturns / totalSales) * 100 : 0;

  const activeTasks = tasks.filter(t => t.status === 'in_progress').length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;

  // Chart data
  const salesChartData = [
    { name: 'الأسبوع الماضي', sales: 45000, orders: 180, returns: 2300 },
    { name: 'هذا الأسبوع', sales: 52000, orders: 210, returns: 1800 }
  ];

  const branchPerformanceData = branches.map(branch => {
    const branchOrders = orders.filter(o => o.branchId === branch.id);
    const branchSales = sales.filter(s => s.branchId === branch.id);
    return {
      name: branch.name,
      orders: branchOrders.length,
      sales: branchSales.reduce((sum, s) => sum + s.totalAmount, 0)
    };
  });

  const productCategoryData = [
    { name: 'كيك', value: 35, color: '#10B981' },
    { name: 'حلويات شرقية', value: 28, color: '#3B82F6' },
    { name: 'معجنات', value: 22, color: '#8B5CF6' },
    { name: 'تارت', value: 15, color: '#F59E0B' }
  ];

  const chartConfig = {
    sales: { label: "المبيعات", color: "#10B981" },
    orders: { label: "الطلبات", color: "#3B82F6" },
    returns: { label: "المرتجعات", color: "#EF4444" }
  };

  return (
    <DashboardLayout title="لوحة تحكم المدير العام" subtitle="نظرة شاملة على الأداء العام للشركة">
      <div className="space-y-6" dir="rtl">
        {/* الإحصائيات الرئيسية */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي الطلبات</p>
                  <p className="text-2xl font-bold text-blue-600">{totalOrders}</p>
                  <p className="text-xs text-green-600">+{pendingOrders} جديد</p>
                </div>
                <ShoppingCart className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي المبيعات</p>
                  <p className="text-2xl font-bold text-green-600">{totalSales.toLocaleString()} ر.س</p>
                  <p className="text-xs text-green-600">+15% من الشهر الماضي</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">المهام النشطة</p>
                  <p className="text-2xl font-bold text-purple-600">{activeTasks}</p>
                  <p className="text-xs text-gray-600">{completedTasks} مكتملة</p>
                </div>
                <Clock className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-red-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">معدل المرتجعات</p>
                  <p className="text-2xl font-bold text-red-600">{returnRate.toFixed(1)}%</p>
                  <p className="text-xs text-green-600">-2% من الشهر الماضي</p>
                </div>
                <RotateCcw className="w-8 h-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* الإحصائيات الثانوية */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">المنتجات</p>
                  <p className="text-xl font-bold">{products.length}</p>
                </div>
                <Package className="w-6 h-6 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">الفروع</p>
                  <p className="text-xl font-bold">{branches.length}</p>
                </div>
                <Building2 className="w-6 h-6 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">الشيفات</p>
                  <p className="text-xl font-bold">{chefs.length}</p>
                </div>
                <ChefHat className="w-6 h-6 text-purple-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">طلبات مكتملة</p>
                  <p className="text-xl font-bold">{completedOrders}</p>
                </div>
                <CheckCircle className="w-6 h-6 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* الرسوم البيانية */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>أداء المبيعات الأسبوعي</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={salesChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="sales" fill="#10B981" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>أداء الفروع</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={branchPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="orders" fill="#3B82F6" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* إجراءات سريعة */}
        <Card>
          <CardHeader>
            <CardTitle>الإجراءات السريعة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button 
                className="h-20 flex flex-col gap-2" 
                onClick={() => window.location.href = '/admin/products'}
              >
                <Package className="w-6 h-6" />
                إدارة المنتجات
              </Button>
              <Button 
                className="h-20 flex flex-col gap-2" 
                variant="outline"
                onClick={() => window.location.href = '/admin/orders'}
              >
                <ShoppingCart className="w-6 h-6" />
                إدارة الطلبات
              </Button>
              <Button 
                className="h-20 flex flex-col gap-2" 
                variant="outline"
                onClick={() => window.location.href = '/admin/branches'}
              >
                <Building2 className="w-6 h-6" />
                إدارة الفروع
              </Button>
              <Button 
                className="h-20 flex flex-col gap-2" 
                variant="outline"
                onClick={() => window.location.href = '/admin/reports/sales'}
              >
                <BarChart3 className="w-6 h-6" />
                التقارير
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* الطلبات الحديثة */}
        <Card>
          <CardHeader>
            <CardTitle>الطلبات الحديثة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {orders.slice(0, 5).map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">{order.id}</p>
                    <p className="text-sm text-gray-600">{order.branchName}</p>
                  </div>
                  <div className="text-center">
                    <p className="font-medium">{order.totalAmount} ر.س</p>
                    <p className="text-sm text-gray-600">{order.products.length} منتج</p>
                  </div>
                  <Badge className={
                    order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    order.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                    order.status === 'completed' ? 'bg-green-100 text-green-800' :
                    'bg-gray-100 text-gray-800'
                  }>
                    {order.status === 'pending' ? 'في الانتظار' :
                     order.status === 'in_progress' ? 'قيد التنفيذ' :
                     order.status === 'completed' ? 'مكتمل' : 'ملغي'}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
