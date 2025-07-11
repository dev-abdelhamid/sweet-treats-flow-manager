
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Package, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';
import { aljoudiaStore, type Inventory, type Product } from '@/store/aljoudiaStore';

const ProductionInventory = () => {
  const [inventory, setInventory] = useState<Inventory[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setInventory(aljoudiaStore.getInventory());
    setProducts(aljoudiaStore.getProducts());
  };

  const getProductName = (productId: string) => {
    const product = products.find(p => p.id === productId);
    return product?.name || 'غير محدد';
  };

  const getProductCategory = (productId: string) => {
    const product = products.find(p => p.id === productId);
    return product?.category || 'غير محدد';
  };

  const filteredInventory = inventory.filter(item =>
    getProductName(item.productId).toLowerCase().includes(searchTerm.toLowerCase()) ||
    getProductCategory(item.productId).toLowerCase().includes(searchTerm.toLowerCase())
  );

  const lowStockItems = inventory.filter(item => item.currentStock < 10);
  const totalItems = inventory.reduce((sum, item) => sum + item.currentStock, 0);
  const averageStock = inventory.length > 0 ? Math.round(totalItems / inventory.length) : 0;

  const getStockStatus = (quantity: number) => {
    if (quantity < 10) {
      return { label: 'مخزون قليل', className: 'bg-red-100 text-red-800', icon: AlertTriangle };
    } else if (quantity < 50) {
      return { label: 'مخزون متوسط', className: 'bg-yellow-100 text-yellow-800', icon: Package };
    } else {
      return { label: 'مخزون جيد', className: 'bg-green-100 text-green-800', icon: TrendingUp };
    }
  };

  return (
    <DashboardLayout title="مخزون الإنتاج" subtitle="مراقبة مخزون المواد الخام والمنتجات">
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي المنتجات</p>
                  <p className="text-2xl font-bold text-blue-600">{totalItems}</p>
                </div>
                <Package className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">منتجات قليلة المخزون</p>
                  <p className="text-2xl font-bold text-red-600">{lowStockItems.length}</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">أنواع المنتجات</p>
                  <p className="text-2xl font-bold text-green-600">{products.length}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">متوسط المخزون</p>
                  <p className="text-2xl font-bold text-purple-600">{averageStock}</p>
                </div>
                <TrendingDown className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>سجل المخزون</CardTitle>
              <div className="relative">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="البحث في المخزون..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pr-10"
                />
              </div>
            </div>
          </CardHeader>
          
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right">المنتج</TableHead>
                  <TableHead className="text-right">الفئة</TableHead>
                  <TableHead className="text-right">الكمية المتوفرة</TableHead>
                  <TableHead className="text-right">آخر تحديث</TableHead>
                  <TableHead className="text-right">حالة المخزون</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInventory.map((item) => {
                  const stockStatus = getStockStatus(item.currentStock);
                  const StatusIcon = stockStatus.icon;
                  
                  return (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">
                        {getProductName(item.productId)}
                      </TableCell>
                      <TableCell>
                        {getProductCategory(item.productId)}
                      </TableCell>
                      <TableCell>
                        <span className={`font-bold ${
                          item.currentStock < 10 ? 'text-red-600' : 
                          item.currentStock < 50 ? 'text-yellow-600' : 'text-green-600'
                        }`}>
                          {item.currentStock}
                        </span>
                      </TableCell>
                      <TableCell>
                        {new Date(item.updatedAt).toLocaleDateString('ar-SA')}
                      </TableCell>
                      <TableCell>
                        <Badge className={stockStatus.className}>
                          <StatusIcon className="w-3 h-3 ml-1" />
                          {stockStatus.label}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>

            {filteredInventory.length === 0 && (
              <div className="text-center py-12">
                <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد عناصر في المخزون</h3>
                <p className="text-gray-600">لم يتم العثور على عناصر تطابق البحث المحدد</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ProductionInventory;
