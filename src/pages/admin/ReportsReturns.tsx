
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  RotateCcw,
  TrendingDown,
  AlertCircle,
  Calendar,
  Download,
  FileText,
  Building2,
  Package,
  DollarSign
} from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line } from 'recharts';

const ReportsReturns = () => {
  const [dateFrom, setDateFrom] = useState('2024-01-01');
  const [dateTo, setDateTo] = useState('2024-01-31');
  const [selectedBranch, setSelectedBranch] = useState('all');

  const returnsStats = [
    { title: 'إجمالي المرتجعات', value: '8,450 ر.س', change: '-12%', changeType: 'decrease', icon: RotateCcw },
    { title: 'عدد المرتجعات', value: '342', change: '-8%', changeType: 'decrease', icon: Package },
    { title: 'معدل المرتجعات', value: '3.2%', change: '-0.5%', changeType: 'decrease', icon: TrendingDown },
    { title: 'المتوسط اليومي', value: '273 ر.س', change: '-15%', changeType: 'decrease', icon: DollarSign }
  ];

  const returnsChartData = [
    { name: 'يناير', returns: 1200, count: 48 },
    { name: 'فبراير', returns: 980, count: 39 },
    { name: 'مارس', returns: 1100, count: 44 },
    { name: 'أبريل', returns: 850, count: 34 },
    { name: 'مايو', returns: 920, count: 37 },
    { name: 'يونيو', returns: 780, count: 31 }
  ];

  const returnsData = [
    {
      id: '1',
      date: '2024-01-15',
      branch: 'فرع الرياض الرئيسي',
      product: 'كيك الشوكولاتة الفاخر',
      quantity: 5,
      value: '225 ر.س',
      reason: 'تلف في النقل',
      status: 'مكتمل',
      statusColor: 'green'
    },
    {
      id: '2',
      date: '2024-01-15',
      branch: 'فرع جدة التجاري',
      product: 'تارت الفراولة الطازجة',
      quantity: 8,
      value: '280 ر.س',
      reason: 'انتهاء الصلاحية',
      status: 'مكتمل',
      statusColor: 'green'
    },
    {
      id: '3',
      date: '2024-01-14',
      branch: 'فرع الدمام الشرقي',
      product: 'ماكرون ملون متنوع',
      quantity: 3,
      value: '165 ر.س',
      reason: 'عيب في التصنيع',
      status: 'قيد المراجعة',
      statusColor: 'yellow'
    },
    {
      id: '4',
      date: '2024-01-14',
      branch: 'فرع الرياض الشمالي',
      product: 'كيك الفانيليا الكلاسيكي',
      quantity: 6,
      value: '240 ر.س',
      reason: 'عدم رضا العميل',
      status: 'مكتمل',
      statusColor: 'green'
    },
    {
      id: '5',
      date: '2024-01-13',
      branch: 'فرع الرياض الرئيسي',
      product: 'إكلير الكراميل',
      quantity: 4,
      value: '160 ر.س',
      reason: 'تلف في التخزين',
      status: 'مرفوض',
      statusColor: 'red'
    }
  ];

  const returnReasons = [
    { reason: 'انتهاء الصلاحية', count: 125, percentage: 36.5, color: '#EF4444' },
    { reason: 'تلف في النقل', count: 89, percentage: 26.0, color: '#F59E0B' },
    { reason: 'عيب في التصنيع', count: 67, percentage: 19.6, color: '#8B5CF6' },
    { reason: 'عدم رضا العميل', count: 41, percentage: 12.0, color: '#3B82F6' },
    { reason: 'أسباب أخرى', count: 20, percentage: 5.9, color: '#6B7280' }
  ];

  const chartConfig = {
    returns: {
      label: "قيمة المرتجعات",
      color: "#EF4444",
    },
    count: {
      label: "عدد المرتجعات",
      color: "#F59E0B",
    },
  };

  return (
    <DashboardLayout 
      title="تقارير المرتجعات" 
      subtitle="تحليل ومتابعة المرتجعات والأسباب"
    >
      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
            <div className="flex gap-2 items-end">
              <Button className="bg-emerald-600 hover:bg-emerald-700 flex-1">
                <RotateCcw className="w-4 h-4 ml-2" />
                تحديث
              </Button>
              <Button variant="outline" className="border-emerald-200 text-emerald-700">
                <Download className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Returns Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {returnsStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="text-xs font-medium text-green-600">
                        {stat.change} (تحسن)
                      </span>
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-red-100">
                    <Icon className="w-6 h-6 text-red-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Returns Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="text-emerald-800">اتجاه المرتجعات الشهرية</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={returnsChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="returns" stroke="#EF4444" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Return Reasons */}
        <Card>
          <CardHeader>
            <CardTitle className="text-emerald-800">أسباب المرتجعات</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {returnReasons.map((reason, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">{reason.reason}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600">{reason.count}</span>
                      <span className="text-sm font-medium">{reason.percentage}%</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full"
                      style={{ 
                        width: `${reason.percentage}%`,
                        backgroundColor: reason.color
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Returns Details Table */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-emerald-800">تفاصيل المرتجعات</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-emerald-50">
                <TableHead className="text-right font-semibold text-emerald-800">التاريخ</TableHead>
                <TableHead className="text-right font-semibold text-emerald-800">الفرع</TableHead>
                <TableHead className="text-right font-semibold text-emerald-800">المنتج</TableHead>
                <TableHead className="text-right font-semibold text-emerald-800">الكمية</TableHead>
                <TableHead className="text-right font-semibold text-emerald-800">القيمة</TableHead>
                <TableHead className="text-right font-semibold text-emerald-800">السبب</TableHead>
                <TableHead className="text-right font-semibold text-emerald-800">الحالة</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {returnsData.map((item) => (
                <TableRow key={item.id} className="hover:bg-gray-50">
                  <TableCell className="text-gray-600">{item.date}</TableCell>
                  <TableCell>
                    <div className="font-medium text-gray-900">{item.branch}</div>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium text-gray-900">{item.product}</div>
                  </TableCell>
                  <TableCell className="text-center font-medium">{item.quantity}</TableCell>
                  <TableCell className="text-red-600 font-medium">{item.value}</TableCell>
                  <TableCell>
                    <Badge className="bg-gray-100 text-gray-800">{item.reason}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={
                      item.statusColor === 'green' 
                        ? 'bg-green-100 text-green-800' 
                        : item.statusColor === 'yellow'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }>
                      {item.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Export Actions */}
      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-600">
          إجمالي المرتجعات في الفترة المحددة: {returnsData.length} عملية مرتجع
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

export default ReportsReturns;
