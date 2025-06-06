
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Calendar,
  Download,
  FileText,
  TrendingUp,
  TrendingDown,
  Package,
  Building2,
  DollarSign,
  Users,
  BarChart3,
  PieChart,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart as RechartsPieChart, Cell, LineChart, Line } from 'recharts';

const ReportsSales = () => {
  const [dateFrom, setDateFrom] = useState('2024-01-01');
  const [dateTo, setDateTo] = useState('2024-01-31');
  const [selectedBranch, setSelectedBranch] = useState('all');
  const [reportType, setReportType] = useState('monthly');

  const salesStats = [
    { title: 'إجمالي المبيعات', value: '284,500 ر.س', change: '+15%', changeType: 'increase', icon: DollarSign },
    { title: 'عدد المعاملات', value: '1,247', change: '+8%', changeType: 'increase', icon: Package },
    { title: 'متوسط قيمة المعاملة', value: '228 ر.س', change: '+3%', changeType: 'increase', icon: TrendingUp },
    { title: 'الفروع النشطة', value: '8/8', change: '100%', changeType: 'stable', icon: Building2 }
  ];

  const chartData = [
    { name: 'يناير', sales: 45000, orders: 180, returns: 2300 },
    { name: 'فبراير', sales: 52000, orders: 210, returns: 1800 },
    { name: 'مارس', sales: 48000, orders: 195, returns: 2100 },
    { name: 'أبريل', sales: 61000, orders: 240, returns: 1900 },
    { name: 'مايو', sales: 55000, orders: 220, returns: 2400 },
    { name: 'يونيو', sales: 68000, orders: 275, returns: 2000 }
  ];

  const productSalesData = [
    { name: 'كيك الشوكولاتة', value: 35, color: '#10B981' },
    { name: 'تارت الفراولة', value: 25, color: '#3B82F6' },
    { name: 'ماكرون ملون', value: 20, color: '#8B5CF6' },
    { name: 'كيك الفانيليا', value: 12, color: '#F59E0B' },
    { name: 'منتجات أخرى', value: 8, color: '#EF4444' }
  ];

  const branchSalesData = [
    {
      branch: 'فرع الرياض الرئيسي',
      totalSales: '95,400 ر.س',
      orders: 385,
      growth: '+18%',
      growthType: 'increase',
      topProduct: 'كيك الشوكولاتة'
    },
    {
      branch: 'فرع جدة التجاري',
      totalSales: '82,300 ر.س',
      orders: 312,
      growth: '+12%',
      growthType: 'increase',
      topProduct: 'تارت الفراولة'
    },
    {
      branch: 'فرع الدمام الشرقي',
      totalSales: '67,200 ر.س',
      orders: 268,
      growth: '+8%',
      growthType: 'increase',
      topProduct: 'ماكرون ملون'
    },
    {
      branch: 'فرع الرياض الشمالي',
      totalSales: '78,600 ر.س',
      orders: 298,
      growth: '+15%',
      growthType: 'increase',
      topProduct: 'كيك الفانيليا'
    }
  ];

  const chartConfig = {
    sales: {
      label: "المبيعات",
      color: "#10B981",
    },
    orders: {
      label: "الطلبات",
      color: "#3B82F6",
    },
    returns: {
      label: "المرتجعات",
      color: "#EF4444",
    },
  };

  return (
    <DashboardLayout 
      title="تقارير المبيعات" 
      subtitle="تحليل شامل لمبيعات الفروع والمنتجات"
    >
      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">من تاريخ:</label>
              <Input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="border-emerald-200 focus:border-emerald-400"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">إلى تاريخ:</label>
              <Input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="border-emerald-200 focus:border-emerald-400"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">الفرع:</label>
              <Select value={selectedBranch} onValueChange={setSelectedBranch}>
                <SelectTrigger className="border-emerald-200 focus:border-emerald-400">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">جميع الفروع</SelectItem>
                  <SelectItem value="riyadh">فرع الرياض الرئيسي</SelectItem>
                  <SelectItem value="jeddah">فرع جدة التجاري</SelectItem>
                  <SelectItem value="dammam">فرع الدمام الشرقي</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">نوع التقرير:</label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger className="border-emerald-200 focus:border-emerald-400">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">يومي</SelectItem>
                  <SelectItem value="weekly">أسبوعي</SelectItem>
                  <SelectItem value="monthly">شهري</SelectItem>
                  <SelectItem value="yearly">سنوي</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2 items-end">
              <Button className="bg-emerald-600 hover:bg-emerald-700 flex-1">
                <BarChart3 className="w-4 h-4 ml-2" />
                تحديث
              </Button>
              <Button variant="outline" className="border-emerald-200 text-emerald-700">
                <Download className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sales Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {salesStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <div className="flex items-center gap-1 mt-1">
                      {stat.changeType === 'increase' ? (
                        <ArrowUpRight className="w-3 h-3 text-green-500" />
                      ) : stat.changeType === 'decrease' ? (
                        <ArrowDownRight className="w-3 h-3 text-red-500" />
                      ) : null}
                      <span className={`text-xs font-medium ${
                        stat.changeType === 'increase' ? 'text-green-600' : 
                        stat.changeType === 'decrease' ? 'text-red-600' : 'text-gray-600'
                      }`}>
                        {stat.change}
                      </span>
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-emerald-100">
                    <Icon className="w-6 h-6 text-emerald-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Sales Trend Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-emerald-800">اتجاه المبيعات الشهرية</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="sales" stroke="#10B981" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Product Sales Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="text-emerald-800">توزيع مبيعات المنتجات</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <RechartsPieChart data={productSalesData} cx="50%" cy="50%" outerRadius={80} dataKey="value">
                    {productSalesData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </RechartsPieChart>
                </RechartsPieChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="mt-4 space-y-2">
              {productSalesData.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded" style={{ backgroundColor: item.color }}></div>
                    <span>{item.name}</span>
                  </div>
                  <span className="font-medium">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Branch Sales Comparison */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-emerald-800">مقارنة مبيعات الفروع</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px] w-full mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="sales" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {branchSalesData.map((branch, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-lg">
                <div className="text-sm font-medium text-gray-900 mb-2">{branch.branch}</div>
                <div className="text-xl font-bold text-emerald-600 mb-1">{branch.totalSales}</div>
                <div className="text-sm text-gray-600 mb-2">{branch.orders} طلب</div>
                <div className="flex items-center gap-2 mb-2">
                  <ArrowUpRight className="w-3 h-3 text-green-500" />
                  <span className="text-xs font-medium text-green-600">{branch.growth}</span>
                </div>
                <div className="text-xs text-gray-500">الأكثر مبيعاً: {branch.topProduct}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Export Actions */}
      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-600">
          آخر تحديث: {new Date().toLocaleDateString('ar-SA')} في {new Date().toLocaleTimeString('ar-SA')}
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-emerald-200 text-emerald-700">
            <Download className="w-4 h-4 ml-2" />
            تصدير Excel
          </Button>
          <Button className="bg-emerald-600 hover:bg-emerald-700">
            <FileText className="w-4 h-4 ml-2" />
            تصدير PDF
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ReportsSales;
