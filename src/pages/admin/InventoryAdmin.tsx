
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { AlertTriangle, Package, Search, Plus, Minus, RefreshCw } from 'lucide-react';
import { inventoryService } from '@/services';
import { toast } from 'sonner';

interface InventoryItem {
  id: string;
  branchId: string;
  productId: string;
  productName: string;
  currentQuantity: number;
  minThreshold: number;
  maxCapacity: number;
  lastUpdated: string;
  status: 'in_stock' | 'low_stock' | 'out_of_stock';
}

interface StockAlert {
  id: string;
  branchId: string;
  productId: string;
  alertType: 'low_stock' | 'out_of_stock' | 'overstock';
  currentQuantity: number;
  threshold: number;
  isResolved: boolean;
  createdAt: string;
}

const InventoryAdmin = () => {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [alerts, setAlerts] = useState<StockAlert[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInventoryData();
  }, [selectedBranch]);

  const loadInventoryData = async () => {
    try {
      setLoading(true);
      const [inventoryData, alertsData] = await Promise.all([
        selectedBranch === 'all' 
          ? Promise.resolve([]) // يمكن إضافة endpoint للمخزون العام
          : inventoryService.getBranchInventory(selectedBranch),
        inventoryService.getStockAlerts(selectedBranch === 'all' ? undefined : selectedBranch)
      ]);
      
      setInventory(inventoryData || []);
      setAlerts(alertsData);
    } catch (error) {
      toast.error('فشل في تحميل بيانات المخزون');
      console.error('Error loading inventory:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStockUpdate = async (branchId: string, productId: string, quantity: number) => {
    try {
      await inventoryService.updateInventory(branchId, productId, quantity, 'adjustment');
      await loadInventoryData();
      toast.success('تم تحديث المخزون بنجاح');
    } catch (error) {
      toast.error('فشل في تحديث المخزون');
      console.error('Error updating inventory:', error);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusMap = {
      in_stock: { label: 'متوفر', className: 'bg-green-100 text-green-800' },
      low_stock: { label: 'مخزون منخفض', className: 'bg-yellow-100 text-yellow-800' },
      out_of_stock: { label: 'نفد المخزون', className: 'bg-red-100 text-red-800' }
    };
    return statusMap[status as keyof typeof statusMap] || statusMap.in_stock;
  };

  const getAlertBadge = (alertType: string) => {
    const alertMap = {
      low_stock: { label: 'مخزون منخفض', className: 'bg-yellow-500 text-white' },
      out_of_stock: { label: 'نفد المخزون', className: 'bg-red-500 text-white' },
      overstock: { label: 'مخزون زائد', className: 'bg-blue-500 text-white' }
    };
    return alertMap[alertType as keyof typeof alertMap] || alertMap.low_stock;
  };

  const filteredInventory = inventory.filter(item =>
    item.productName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const branches = [
    { id: 'all', name: 'جميع الفروع' },
    { id: 'branch-1', name: 'فرع الرياض الرئيسي' },
    { id: 'branch-2', name: 'فرع جدة' },
    { id: 'branch-3', name: 'فرع الدمام' }
  ];

  return (
    <DashboardLayout title="إدارة المخزون" subtitle="متابعة وإدارة مخزون جميع الفروع">
      <div className="space-y-6">
        {/* إحصائيات المخزون */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي المنتجات</p>
                  <p className="text-2xl font-bold text-blue-600">{inventory.length}</p>
                </div>
                <Package className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">متوفر</p>
                  <p className="text-2xl font-bold text-green-600">
                    {inventory.filter(item => item.status === 'in_stock').length}
                  </p>
                </div>
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">مخزون منخفض</p>
                  <p className="text-2xl font-bold text-yellow-600">
                    {inventory.filter(item => item.status === 'low_stock').length}
                  </p>
                </div>
                <AlertTriangle className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">نفد المخزون</p>
                  <p className="text-2xl font-bold text-red-600">
                    {inventory.filter(item => item.status === 'out_of_stock').length}
                  </p>
                </div>
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* تنبيهات المخزون */}
        {alerts.filter(alert => !alert.isResolved).length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
                تنبيهات المخزون
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {alerts.filter(alert => !alert.isResolved).map((alert) => (
                  <div key={alert.id} className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Badge className={getAlertBadge(alert.alertType).className}>
                        {getAlertBadge(alert.alertType).label}
                      </Badge>
                      <span>المنتج: {alert.productId}</span>
                      <span>الكمية الحالية: {alert.currentQuantity}</span>
                      <span>الحد الأدنى: {alert.threshold}</span>
                    </div>
                    <Button size="sm" variant="outline">
                      حل المشكلة
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* جدول المخزون */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="البحث في المنتجات..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pr-10"
                  />
                </div>
              </div>
              
              <div className="flex gap-2">
                <select
                  value={selectedBranch}
                  onChange={(e) => setSelectedBranch(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {branches.map((branch) => (
                    <option key={branch.id} value={branch.id}>
                      {branch.name}
                    </option>
                  ))}
                </select>
                
                <Button onClick={loadInventoryData} variant="outline">
                  <RefreshCw className="w-4 h-4 ml-1" />
                  تحديث
                </Button>
              </div>
            </div>
          </CardHeader>
          
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>المنتج</TableHead>
                  <TableHead>الكمية الحالية</TableHead>
                  <TableHead>الحد الأدنى</TableHead>
                  <TableHead>السعة القصوى</TableHead>
                  <TableHead>الحالة</TableHead>
                  <TableHead>آخر تحديث</TableHead>
                  <TableHead>الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInventory.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.productName}</TableCell>
                    <TableCell>
                      <span className={`font-bold ${
                        item.currentQuantity <= item.minThreshold ? 'text-red-600' :
                        item.currentQuantity <= item.minThreshold * 1.5 ? 'text-yellow-600' :
                        'text-green-600'
                      }`}>
                        {item.currentQuantity}
                      </span>
                    </TableCell>
                    <TableCell>{item.minThreshold}</TableCell>
                    <TableCell>{item.maxCapacity}</TableCell>
                    <TableCell>
                      <Badge className={getStatusBadge(item.status).className}>
                        {getStatusBadge(item.status).label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {new Date(item.lastUpdated).toLocaleDateString('ar-SA')}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleStockUpdate(item.branchId, item.productId, 1)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleStockUpdate(item.branchId, item.productId, -1)}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            
            {filteredInventory.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <Package className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>لا توجد منتجات في المخزون</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default InventoryAdmin;
