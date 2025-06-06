
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Package,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Archive,
  RotateCcw,
  Calendar,
  Download,
  FileText,
  Building2
} from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const ReportsInventory = () => {
  const [selectedDate, setSelectedDate] = useState('2024-01-15');
  const [selectedBranch, setSelectedBranch] = useState('all');

  const inventoryStats = [
    { title: 'إجمالي المنتجات', value: '156', change: '+5', changeType: 'increase', icon: Package },
    { title: 'منتجات منخفضة المخزون', value: '12', change: '+3', changeType: 'warning', icon: AlertTriangle },
    { title: 'قيمة المخزون الحالي', value: '125,400 ر.س', change: '+8%', changeType: 'increase', icon: TrendingUp },
    { title: 'معدل دوران المخزون', value: '2.8', change: '+0.3', changeType: 'increase', icon: RotateCcw }
  ];

  const inventoryData = [
    {
      id: '1',
      product: 'كيك الشوكولاتة الفاخر',
      category: 'كيك',
      currentStock: 45,
      minStock: 20,
      maxStock: 100,
      status: 'جيد',
      statusColor: 'green',
      value: '2,025 ر.س',
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      product: 'تارت الفراولة الطازجة',
      category: 'تارت',
      currentStock: 15,
      minStock: 20,
      maxStock: 80,
      status: 'منخفض',
      statusColor: 'red',
      value: '525 ر.س',
      lastUpdated: '2024-01-15'
    },
    {
      id: '3',
      product: 'ماكرون ملون متنوع',
      category: 'ماكرون',
      currentStock: 28,
      minStock: 15,
      maxStock: 60,
      status: 'جيد',
      statusColor: 'green',
      value: '1,540 ر.س',
      lastUpdated: '2024-01-14'
    },
    {
      id: '4',
      product: 'كيك الفانيليا الكلاسيكي',
      category: 'كيك',
      currentStock: 8,
      minStock: 15,
      maxStock: 75,
      status: 'منخفض',
      statusColor: 'red',
      value: '320 ر.س',
      lastUpdated: '2024-01-15'
    },
    {
      id: '5',
      product: 'إكلير الكراميل',
      category: 'إكلير',
      currentStock: 35,
      minStock: 25,
      maxStock: 70,
      status: 'جيد',
      statusColor: 'green',
      value: '1,400 ر.س',
      lastUpdated: '2024-01-15'
    }
  ];

  const branchInventory = [
    {
      branch: 'فرع الرياض الرئيسي',
      totalItems: 42,
      lowStock: 3,
      totalValue: '35,200 ر.س',
      lastUpdate: '2024-01-15 09:30'
    },
    {
      branch: 'فرع جدة التجاري',
      totalItems: 38,
      lowStock: 2,
      totalValue: '28,500 ر.س',
      lastUpdate: '2024-01-15 08:45'
    },
    {
      branch: 'فرع الدمام الشرقي',
      totalItems: 35,
      lowStock: 4,
      totalValue: '31,100 ر.س',
      lastUpdate: '2024-01-15 10:15'
    },
    {
      branch: 'فرع الرياض الشمالي',
      totalItems: 41,
      lowStock: 3,
      totalValue: '30,600 ر.س',
      lastUpdate: '2024-01-15 09:00'
    }
  ];

  const getStockPercentage = (current: number, min: number, max: number) => {
    return ((current - min) / (max - min)) * 100;
  };

  return (
    <DashboardLayout 
      title="تقارير المخزون" 
      subtitle="مراقبة وتحليل مستويات المخزون"
    >
      {/* Filters */}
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
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-emerald-600" />
                <label className="text-sm font-medium text-gray-700">الفرع:</label>
              </div>
              <Select value={selectedBranch} onValueChange={setSelectedBranch}>
                <SelectTrigger className="w-48 border-emerald-200 focus:border-emerald-400">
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

      {/* Inventory Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {inventoryStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <span className={`text-xs font-medium ${
                        stat.changeType === 'increase' ? 'text-green-600' : 
                        stat.changeType === 'warning' ? 'text-orange-600' : 'text-red-600'
                      }`}>
                        {stat.change}
                      </span>
                    </div>
                  </div>
                  <div className={`p-3 rounded-lg ${
                    stat.changeType === 'warning' ? 'bg-orange-100' : 'bg-emerald-100'
                  }`}>
                    <Icon className={`w-6 h-6 ${
                      stat.changeType === 'warning' ? 'text-orange-600' : 'text-emerald-600'
                    }`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Inventory Details Table */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-emerald-800">تفاصيل المخزون</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-emerald-50">
                <TableHead className="text-right font-semibold text-emerald-800">المنتج</TableHead>
                <TableHead className="text-right font-semibold text-emerald-800">الفئة</TableHead>
                <TableHead className="text-right font-semibold text-emerald-800">المخزون الحالي</TableHead>
                <TableHead className="text-right font-semibold text-emerald-800">مستوى المخزون</TableHead>
                <TableHead className="text-right font-semibold text-emerald-800">الحالة</TableHead>
                <TableHead className="text-right font-semibold text-emerald-800">القيمة</TableHead>
                <TableHead className="text-right font-semibold text-emerald-800">آخر تحديث</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inventoryData.map((item) => (
                <TableRow key={item.id} className="hover:bg-gray-50">
                  <TableCell>
                    <div className="font-medium text-gray-900">{item.product}</div>
                  </TableCell>
                  <TableCell>
                    <Badge className="bg-blue-100 text-blue-800">{item.category}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">{item.currentStock}</div>
                    <div className="text-xs text-gray-500">الحد الأدنى: {item.minStock}</div>
                  </TableCell>
                  <TableCell>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          item.currentStock <= item.minStock ? 'bg-red-500' : 'bg-green-500'
                        }`}
                        style={{ 
                          width: `${Math.min(100, getStockPercentage(item.currentStock, item.minStock, item.maxStock))}%` 
                        }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {item.currentStock}/{item.maxStock}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={
                      item.statusColor === 'green' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }>
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-emerald-600 font-medium">{item.value}</TableCell>
                  <TableCell className="text-gray-600 text-sm">{item.lastUpdated}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Branch Inventory Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-emerald-800">ملخص مخزون الفروع</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {branchInventory.map((branch, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-lg">
                <div className="font-medium text-gray-900 mb-3">{branch.branch}</div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">إجمالي الأصناف:</span>
                    <span className="font-medium">{branch.totalItems}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">مخزون منخفض:</span>
                    <span className={`font-medium ${branch.lowStock > 0 ? 'text-red-600' : 'text-green-600'}`}>
                      {branch.lowStock}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">إجمالي القيمة:</span>
                    <span className="font-medium text-emerald-600">{branch.totalValue}</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-2">
                    آخر تحديث: {branch.lastUpdate}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};

export default ReportsInventory;
