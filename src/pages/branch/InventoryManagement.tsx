
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Package, 
  Search, 
  Plus, 
  Minus,
  AlertTriangle,
  TrendingDown,
  RefreshCw
} from 'lucide-react';

const InventoryManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const inventory = [
    {
      id: 1,
      name: 'كنافة بالجبن',
      category: 'شرقي',
      currentStock: 25,
      minStock: 10,
      maxStock: 50,
      unit: 'كيلو',
      price: 45,
      lastUpdated: '2024-06-08 14:30'
    },
    {
      id: 2,
      name: 'كيك شوكولاتة',
      category: 'كيك',
      currentStock: 8,
      minStock: 15,
      maxStock: 40,
      unit: 'حبة',
      price: 85,
      lastUpdated: '2024-06-08 13:45'
    },
    {
      id: 3,
      name: 'تارت فراولة',
      category: 'تارت',
      currentStock: 18,
      minStock: 12,
      maxStock: 30,
      unit: 'حبة',
      price: 35,
      lastUpdated: '2024-06-08 15:20'
    }
  ];

  const getStockStatus = (current: number, min: number) => {
    if (current <= min) return { label: 'منخفض', color: 'bg-red-100 text-red-800' };
    if (current <= min * 1.5) return { label: 'تحذير', color: 'bg-yellow-100 text-yellow-800' };
    return { label: 'جيد', color: 'bg-green-100 text-green-800' };
  };

  return (
    <DashboardLayout 
      title="إدارة المخزون المحلي" 
      subtitle="متابعة وإدارة مخزون الفرع"
    >
      <div className="space-y-6">
        {/* إحصائيات المخزون */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-blue-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">
                إجمالي المنتجات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-800">48</div>
            </CardContent>
          </Card>
          
          <Card className="border-red-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-red-700">
                مخزون منخفض
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-800">5</div>
            </CardContent>
          </Card>
          
          <Card className="border-yellow-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-yellow-700">
                تحتاج تجديد
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-800">12</div>
            </CardContent>
          </Card>
          
          <Card className="border-green-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-green-700">
                قيمة المخزون
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-800">8,450 ر.س</div>
            </CardContent>
          </Card>
        </div>

        {/* البحث والفلاتر */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="البحث في المخزون..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pr-10"
                />
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="تصنيف المنتج" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">جميع التصنيفات</SelectItem>
                  <SelectItem value="كيك">كيك</SelectItem>
                  <SelectItem value="تارت">تارت</SelectItem>
                  <SelectItem value="شرقي">شرقي</SelectItem>
                </SelectContent>
              </Select>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <RefreshCw className="w-4 h-4 mr-2" />
                تحديث المخزون
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* قائمة المخزون */}
        <div className="space-y-4">
          {inventory.map((item) => {
            const stockStatus = getStockStatus(item.currentStock, item.minStock);
            
            return (
              <Card key={item.id} className="border-purple-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Package className="w-8 h-8 text-purple-600" />
                      <div>
                        <h3 className="font-semibold text-lg">{item.name}</h3>
                        <p className="text-sm text-gray-600">
                          تصنيف: {item.category} • السعر: {item.price} ر.س/{item.unit}
                        </p>
                        <p className="text-xs text-gray-500">
                          آخر تحديث: {item.lastUpdated}
                        </p>
                      </div>
                    </div>
                    
                    <div className="text-right space-y-2">
                      <Badge className={stockStatus.color}>
                        {stockStatus.label}
                      </Badge>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="font-bold text-lg min-w-12 text-center">
                          {item.currentStock}
                        </span>
                        <Button variant="outline" size="sm">
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                      <p className="text-xs text-gray-500">
                        الحد الأدنى: {item.minStock} {item.unit}
                      </p>
                    </div>
                  </div>
                  
                  {item.currentStock <= item.minStock && (
                    <div className="mt-4 p-3 bg-red-50 rounded-lg flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                      <span className="text-sm text-red-700">
                        تحذير: المخزون أقل من الحد الأدنى المطلوب
                      </span>
                      <Button size="sm" className="mr-auto bg-red-600 hover:bg-red-700">
                        طلب تجديد
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default InventoryManagement;
