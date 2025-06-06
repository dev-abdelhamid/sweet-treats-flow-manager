
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar,
  Download,
  FileText,
  TrendingUp,
  TrendingDown,
  Package,
  Building2,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Clock
} from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';

const ReportsDaily = () => {
  const [selectedDate, setSelectedDate] = useState('2024-01-15');

  const dailyStats = [
    { title: 'إجمالي الطلبات', value: '45', change: '+12%', changeType: 'increase', icon: Package },
    { title: 'إجمالي المبيعات', value: '25,450 ر.س', change: '+8%', changeType: 'increase', icon: DollarSign },
    { title: 'الفروع النشطة', value: '8/8', change: '100%', changeType: 'stable', icon: Building2 },
    { title: 'المرتجعات', value: '2,150 ر.س', change: '-5%', changeType: 'decrease', icon: TrendingDown }
  ];

  const branchReports = [
    {
      id: '1',
      branch: 'فرع الرياض الرئيسي',
      orders: 12,
      sent: '15,500 ر.س',
      sold: '13,200 ر.س',
      returns: '300 ر.س',
      remaining: '2,000 ر.س',
      profit: '12,900 ر.س'
    },
    {
      id: '2',
      branch: 'فرع جدة التجاري',
      orders: 8,
      sent: '8,200 ر.س',
      sold: '7,500 ر.س',
      returns: '150 ر.س',
      remaining: '550 ر.س',
      profit: '7,350 ر.س'
    },
    {
      id: '3',
      branch: 'فرع الدمام الشرقي',
      orders: 6,
      sent: '6,800 ر.س',
      sold: '6,200 ر.س',
      returns: '100 ر.س',
      remaining: '500 ر.س',
      profit: '6,100 ر.س'
    },
    {
      id: '4',
      branch: 'فرع الرياض الشمالي',
      orders: 10,
      sent: '9,500 ر.س',
      sold: '8,800 ر.س',
      returns: '200 ر.س',
      remaining: '500 ر.س',
      profit: '8,600 ر.س'
    }
  ];

  const topProducts = [
    { name: 'كيك الشوكولاتة', sold: 125, value: '5,625 ر.س' },
    { name: 'تارت الفراولة', sold: 98, value: '3,430 ر.س' },
    { name: 'ماكرون ملون', sold: 85, value: '4,675 ر.س' },
    { name: 'كيك الفانيليا', sold: 72, value: '3,240 ر.س' },
    { name: 'إكلير الكراميل', sold: 56, value: '2,240 ر.س' }
  ];

  return (
    <DashboardLayout 
      title="التقارير اليومية" 
      subtitle="تقرير شامل للعمليات اليومية"
    >
      {/* Date Selection & Export */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-emerald-600" />
                <label className="text-sm font-medium text-gray-700">التاريخ:</label>
              </div>
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="border-emerald-200 focus:border-emerald-400"
              />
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
        </CardContent>
      </Card>

      {/* Daily Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {dailyStats.map((stat, index) => {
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

      {/* Branch Reports */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-emerald-800">تقرير الفروع اليومي</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-emerald-50">
                <tr>
                  <th className="text-right p-4 font-semibold text-emerald-800">الفرع</th>
                  <th className="text-right p-4 font-semibold text-emerald-800">الطلبات</th>
                  <th className="text-right p-4 font-semibold text-emerald-800">المرسل</th>
                  <th className="text-right p-4 font-semibold text-emerald-800">المباع</th>
                  <th className="text-right p-4 font-semibold text-emerald-800">المرتجع</th>
                  <th className="text-right p-4 font-semibold text-emerald-800">المتبقي</th>
                  <th className="text-right p-4 font-semibold text-emerald-800">صافي الربح</th>
                </tr>
              </thead>
              <tbody>
                {branchReports.map((report, index) => (
                  <tr 
                    key={report.id} 
                    className={`border-b border-gray-100 hover:bg-gray-50 ${
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                    }`}
                  >
                    <td className="p-4">
                      <div className="font-medium text-gray-900">{report.branch}</div>
                    </td>
                    <td className="p-4">
                      <Badge className="bg-blue-100 text-blue-800">
                        {report.orders} طلب
                      </Badge>
                    </td>
                    <td className="p-4 text-gray-900">{report.sent}</td>
                    <td className="p-4 text-green-600 font-medium">{report.sold}</td>
                    <td className="p-4 text-red-600">{report.returns}</td>
                    <td className="p-4 text-gray-600">{report.remaining}</td>
                    <td className="p-4 text-emerald-600 font-bold">{report.profit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Top Products */}
      <Card>
        <CardHeader>
          <CardTitle className="text-emerald-800">المنتجات الأكثر مبيعاً اليوم</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 font-bold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{product.name}</div>
                    <div className="text-sm text-gray-600">{product.sold} قطعة مباعة</div>
                  </div>
                </div>
                <div className="text-emerald-600 font-bold">{product.value}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};

export default ReportsDaily;
