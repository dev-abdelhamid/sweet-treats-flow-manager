import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Package, 
  Search, 
  Plus, 
  Minus,
  AlertTriangle,
  TrendingDown,
  TrendingUp,
  RefreshCw,
  Truck,
  BarChart3,
  History,
  Filter,
  Download,
  Bell,
  Settings
} from 'lucide-react';
import InventoryAlerts from '@/components/inventory/InventoryAlerts';
import InventoryHistory from '@/components/inventory/InventoryHistory';
import StockTransferModal from '@/components/inventory/StockTransferModal';
import { useToast } from '@/hooks/use-toast';

const InventoryManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('overview');
  const { toast } = useToast();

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
      lastUpdated: '2024-06-08 14:30',
      trend: 'up',
      weeklyUsage: 35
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
      lastUpdated: '2024-06-08 13:45',
      trend: 'down',
      weeklyUsage: 28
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
      lastUpdated: '2024-06-08 15:20',
      trend: 'stable',
      weeklyUsage: 20
    },
    {
      id: 4,
      name: 'بسبوسة',
      category: 'شرقي',
      currentStock: 40,
      minStock: 20,
      maxStock: 60,
      unit: 'كيلو',
      price: 30,
      lastUpdated: '2024-06-08 11:00',
      trend: 'up',
      weeklyUsage: 45
    },
    {
      id: 5,
      name: 'كيك ريد فيلفت',
      category: 'كيك',
      currentStock: 12,
      minStock: 10,
      maxStock: 25,
      unit: 'حبة',
      price: 95,
      lastUpdated: '2024-06-08 10:30',
      trend: 'down',
      weeklyUsage: 18
    }
  ];

  const getStockStatus = (current: number, min: number, max: number) => {
    const percentage = (current / max) * 100;
    if (current <= min) return { label: 'منخفض', color: 'bg-red-100 text-red-800', barColor: 'bg-red-500' };
    if (current <= min * 1.5) return { label: 'تحذير', color: 'bg-yellow-100 text-yellow-800', barColor: 'bg-yellow-500' };
    return { label: 'جيد', color: 'bg-green-100 text-green-800', barColor: 'bg-green-500' };
  };

  const handleUpdateStock = (id: number, change: number) => {
    toast({
      title: change > 0 ? 'تمت الإضافة' : 'تم الخصم',
      description: `تم تحديث المخزون بنجاح`,
    });
  };

  const handleRequestRestock = (productId: string) => {
    toast({
      title: 'تم إرسال طلب التجديد',
      description: 'سيتم مراجعة الطلب من قبل الإدارة',
    });
  };

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.includes(searchTerm) || item.category.includes(searchTerm);
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const totalValue = inventory.reduce((sum, item) => sum + (item.price * item.currentStock), 0);
  const lowStockCount = inventory.filter(i => i.currentStock <= i.minStock).length;
  const warningCount = inventory.filter(i => i.currentStock > i.minStock && i.currentStock <= i.minStock * 1.5).length;

  return (
    <DashboardLayout 
      title="إدارة المخزون المتقدمة" 
      subtitle="متابعة وإدارة مخزون الفرع بشكل شامل"
    >
      <div className="space-y-6">
        {/* إحصائيات المخزون */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-600 font-medium">إجمالي المنتجات</p>
                  <p className="text-3xl font-bold text-blue-800">{inventory.length}</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <Package className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-red-200 bg-gradient-to-br from-red-50 to-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-red-600 font-medium">مخزون منخفض</p>
                  <p className="text-3xl font-bold text-red-800">{lowStockCount}</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-yellow-200 bg-gradient-to-br from-yellow-50 to-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-yellow-600 font-medium">تحتاج تجديد</p>
                  <p className="text-3xl font-bold text-yellow-800">{warningCount}</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
                  <Bell className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-green-200 bg-gradient-to-br from-green-50 to-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-600 font-medium">قيمة المخزون</p>
                  <p className="text-2xl font-bold text-green-800">{totalValue.toLocaleString()} ر.س</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-purple-600 font-medium">معدل الدوران</p>
                  <p className="text-3xl font-bold text-purple-800">4.2x</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* التبويبات */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <div className="flex items-center justify-between mb-4">
            <TabsList className="bg-secondary/50">
              <TabsTrigger value="overview" className="gap-2">
                <Package className="w-4 h-4" />
                نظرة عامة
              </TabsTrigger>
              <TabsTrigger value="alerts" className="gap-2">
                <AlertTriangle className="w-4 h-4" />
                التنبيهات
              </TabsTrigger>
              <TabsTrigger value="history" className="gap-2">
                <History className="w-4 h-4" />
                السجل
              </TabsTrigger>
            </TabsList>
            
            <div className="flex gap-2">
              <StockTransferModal />
              <Button variant="outline" className="gap-2">
                <Download className="w-4 h-4" />
                تصدير
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700 gap-2">
                <RefreshCw className="w-4 h-4" />
                تحديث
              </Button>
            </div>
          </div>

          <TabsContent value="overview" className="space-y-4">
            {/* البحث والفلاتر */}
            <Card>
              <CardContent className="p-4">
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
                      <Filter className="w-4 h-4 me-2" />
                      <SelectValue placeholder="تصنيف المنتج" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">جميع التصنيفات</SelectItem>
                      <SelectItem value="كيك">كيك</SelectItem>
                      <SelectItem value="تارت">تارت</SelectItem>
                      <SelectItem value="شرقي">شرقي</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* قائمة المخزون */}
            <div className="grid gap-4">
              {filteredInventory.map((item) => {
                const stockStatus = getStockStatus(item.currentStock, item.minStock, item.maxStock);
                const stockPercentage = (item.currentStock / item.maxStock) * 100;
                
                return (
                  <Card key={item.id} className="border-border/50 hover:border-primary/30 transition-colors">
                    <CardContent className="p-6">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="flex items-center gap-4 flex-1">
                          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                            <Package className="w-6 h-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold text-lg">{item.name}</h3>
                              <Badge variant="outline">{item.category}</Badge>
                              {item.trend === 'up' && <TrendingUp className="w-4 h-4 text-green-500" />}
                              {item.trend === 'down' && <TrendingDown className="w-4 h-4 text-red-500" />}
                            </div>
                            <p className="text-sm text-muted-foreground">
                              السعر: {item.price} ر.س/{item.unit} • استهلاك أسبوعي: {item.weeklyUsage} {item.unit}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex flex-col sm:flex-row items-center gap-4">
                          {/* Progress Bar */}
                          <div className="w-full sm:w-40">
                            <div className="flex items-center justify-between text-sm mb-1">
                              <span className="text-muted-foreground">المخزون</span>
                              <span className="font-medium">{item.currentStock}/{item.maxStock}</span>
                            </div>
                            <Progress value={stockPercentage} className="h-2" />
                          </div>

                          <Badge className={stockStatus.color}>
                            {stockStatus.label}
                          </Badge>

                          <div className="flex items-center gap-2">
                            <Button 
                              variant="outline" 
                              size="icon"
                              onClick={() => handleUpdateStock(item.id, -1)}
                            >
                              <Minus className="w-4 h-4" />
                            </Button>
                            <span className="font-bold text-xl min-w-16 text-center">
                              {item.currentStock}
                            </span>
                            <Button 
                              variant="outline" 
                              size="icon"
                              onClick={() => handleUpdateStock(item.id, 1)}
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                      
                      {item.currentStock <= item.minStock && (
                        <div className="mt-4 p-3 bg-red-50 rounded-lg flex items-center gap-3">
                          <AlertTriangle className="w-5 h-5 text-red-600" />
                          <span className="text-sm text-red-700 flex-1">
                            تحذير: المخزون أقل من الحد الأدنى ({item.minStock} {item.unit})
                          </span>
                          <Button 
                            size="sm" 
                            className="bg-red-600 hover:bg-red-700"
                            onClick={() => handleRequestRestock(String(item.id))}
                          >
                            <Truck className="w-4 h-4 me-1" />
                            طلب تجديد
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="alerts">
            <InventoryAlerts onRequestRestock={handleRequestRestock} />
          </TabsContent>

          <TabsContent value="history">
            <InventoryHistory />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default InventoryManagement;