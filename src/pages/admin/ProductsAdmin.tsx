
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Package, Plus, Search, Edit, Trash2, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAljoudiaStore } from '@/store/aljoudiaStore';
import { initialProducts, productCategories } from '@/data/products';
import { useToast } from '@/hooks/use-toast';

const ProductsAdmin = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const { toast } = useToast();
  
  const storeProducts = useAljoudiaStore(s => s.products);
  const factoryInventory = useAljoudiaStore(s => s.factoryInventory);
  const deleteProduct = useAljoudiaStore(s => s.deleteProduct);

  // Merge: initialProducts (data/products.ts) + store products (user-added)
  const allProducts = [
    ...initialProducts.map(p => ({
      id: p.id,
      name: p.name,
      category: productCategories.find(c => c.id === p.category)?.name || p.category,
      categoryId: p.category,
      price: p.pricing.retail,
      priceInternal: p.pricing.internal,
      priceWholesale: p.pricing.wholesale,
      stock: factoryInventory.find(fi => fi.productId === p.id)?.quantity ?? 0,
      status: p.status === 'active' ? 'active' : 'inactive',
      image: p.image || '/placeholder.svg',
      isFactory: true,
      availableForWebsite: p.availableForWebsite,
      availableForBranches: p.availableForBranches,
      availableForWholesale: p.availableForWholesale,
    })),
    ...storeProducts
      .filter(sp => !initialProducts.some(ip => ip.id === sp.id))
      .map(sp => ({
        id: sp.id,
        name: sp.name,
        category: sp.category,
        categoryId: sp.category,
        price: sp.price,
        priceInternal: sp.price,
        priceWholesale: sp.price,
        stock: factoryInventory.find(fi => fi.productId === sp.id)?.quantity ?? 0,
        status: sp.isActive ? 'active' : 'inactive',
        image: sp.image || '/placeholder.svg',
        isFactory: false,
        availableForWebsite: true,
        availableForBranches: true,
        availableForWholesale: false,
      })),
  ];

  const categories = ['all', ...productCategories.map(c => c.name)];

  const filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || product.category === filter;
    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { label: string; className: string }> = {
      active: { label: 'متوفر', className: 'bg-green-100 text-green-800' },
      inactive: { label: 'متوقف', className: 'bg-gray-100 text-gray-800' },
    };
    return statusMap[status] || statusMap.active;
  };

  const handleDelete = (id: string, isFactory: boolean) => {
    if (isFactory) {
      toast({ title: 'تنبيه', description: 'لا يمكن حذف منتجات المصنع من هنا', variant: 'destructive' });
      return;
    }
    deleteProduct(id);
    toast({ title: 'تم الحذف', description: 'تم حذف المنتج بنجاح' });
  };

  const activeCount = allProducts.filter(p => p.status === 'active').length;
  const outOfStockCount = allProducts.filter(p => p.stock === 0).length;

  return (
    <DashboardLayout title="إدارة المنتجات" subtitle="عرض وإدارة جميع المنتجات في النظام">
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">إجمالي المنتجات</p>
                  <p className="text-2xl font-bold text-primary">{allProducts.length}</p>
                </div>
                <Package className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">المنتجات النشطة</p>
                  <p className="text-2xl font-bold text-green-600">{activeCount}</p>
                </div>
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">نفذ المخزون</p>
                  <p className="text-2xl font-bold text-red-600">{outOfStockCount}</p>
                </div>
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">منتجات المصنع</p>
                  <p className="text-2xl font-bold text-blue-600">{initialProducts.length}</p>
                </div>
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="البحث عن منتج..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pr-10"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>
                      {cat === 'all' ? 'جميع الفئات' : cat}
                    </option>
                  ))}
                </select>
                <Link to="/admin/add-product">
                  <Button className="bg-primary hover:bg-primary/90">
                    <Plus className="w-4 h-4 ml-2" />
                    إضافة منتج
                  </Button>
                </Link>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredProducts.map((product) => (
                <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-square bg-muted relative">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    <div className="absolute top-2 right-2 flex gap-1">
                      <Badge className={getStatusBadge(product.status).className}>
                        {getStatusBadge(product.status).label}
                      </Badge>
                      {product.isFactory && (
                        <Badge className="bg-blue-100 text-blue-800">مصنع</Badge>
                      )}
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-medium mb-1">{product.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{product.category}</p>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-lg font-bold text-primary">{product.price} ر.س</span>
                      <span className="text-sm text-muted-foreground">المخزون: {product.stock}</span>
                    </div>
                    <div className="flex gap-1 text-xs mb-3">
                      {product.availableForWebsite && <Badge variant="outline" className="text-xs">موقع</Badge>}
                      {product.availableForBranches && <Badge variant="outline" className="text-xs">فروع</Badge>}
                      {product.availableForWholesale && <Badge variant="outline" className="text-xs">جملة</Badge>}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="w-4 h-4 ml-1" />
                        عرض
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Edit className="w-4 h-4 ml-1" />
                        تعديل
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-600 hover:text-red-700"
                        onClick={() => handleDelete(product.id, product.isFactory)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            {filteredProducts.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>لا توجد منتجات مطابقة للبحث</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ProductsAdmin;
