
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Package, Plus, Search, Edit, Trash2, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAljoudiaStore } from '@/store/aljoudiaStore';
import { initialDepartments } from '@/data/departments';
import { useToast } from '@/hooks/use-toast';
import { getProductImage } from '@/utils/productImages';

const ProductsAdmin = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');
  const { toast } = useToast();

  const products = useAljoudiaStore(s => s.products);
  const factoryInventory = useAljoudiaStore(s => s.factoryInventory);
  const deleteProduct = useAljoudiaStore(s => s.deleteProduct);
  const updateProduct = useAljoudiaStore(s => s.updateProduct);

  const getDeptName = (deptId?: string) => {
    const dept = initialDepartments.find(d => d.id === deptId);
    return dept?.name || deptId || '-';
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (product.code || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = deptFilter === 'all' || product.departmentId === deptFilter;
    return matchesSearch && matchesDept;
  });

  const handleToggleActive = (id: string, currentActive: boolean) => {
    updateProduct(id, { isActive: !currentActive });
    toast({
      title: !currentActive ? 'تم التفعيل' : 'تم الإيقاف',
      description: !currentActive ? 'تم تفعيل المنتج' : 'تم إيقاف المنتج',
    });
  };

  const handleDelete = (id: string) => {
    deleteProduct(id);
    toast({ title: 'تم الحذف', description: 'تم حذف المنتج بنجاح' });
  };

  const activeCount = products.filter(p => p.isActive).length;
  const inactiveCount = products.filter(p => !p.isActive).length;

  return (
    <DashboardLayout title="إدارة المنتجات" subtitle="عرض وإدارة جميع المنتجات في النظام">
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">إجمالي المنتجات</p>
                  <p className="text-2xl font-bold text-primary">{products.length}</p>
                </div>
                <Package className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">مفعّلة</p>
              <p className="text-2xl font-bold text-green-600">{activeCount}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">متوقفة</p>
              <p className="text-2xl font-bold text-red-600">{inactiveCount}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">الأقسام</p>
              <p className="text-2xl font-bold text-blue-600">{initialDepartments.length}</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input placeholder="البحث بالاسم أو الكود..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pr-10" />
                </div>
              </div>
              <div className="flex gap-2">
                <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)}
                  className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-sm">
                  <option value="all">جميع الأقسام</option>
                  {initialDepartments.map(d => (
                    <option key={d.id} value={d.id}>{d.name}</option>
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
              {filteredProducts.map((product) => {
                const stock = factoryInventory.find(fi => fi.productId === product.id)?.quantity ?? 0;
                return (
                  <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-square bg-muted relative">
                      <img src={getProductImage(product.id, product.image)} alt={product.name} className="w-full h-full object-cover" />
                      <div className="absolute top-2 right-2 flex gap-1">
                        <Badge className={product.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                          {product.isActive ? 'مفعّل' : 'متوقف'}
                        </Badge>
                      </div>
                      {product.code && (
                        <Badge className="absolute bottom-2 left-2 bg-black/60 text-white text-xs">{product.code}</Badge>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-medium mb-1 line-clamp-1">{product.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{getDeptName(product.departmentId)}</p>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-lg font-bold text-primary">{product.price} ر.س</span>
                        <span className="text-sm text-muted-foreground">المخزون: {stock}</span>
                      </div>
                      <div className="flex gap-1 text-xs mb-3 flex-wrap">
                        {product.availableForWebsite && <Badge variant="outline" className="text-xs">موقع</Badge>}
                        {product.availableForBranches && <Badge variant="outline" className="text-xs">فروع</Badge>}
                        {product.availableForWholesale && <Badge variant="outline" className="text-xs">جملة</Badge>}
                        <Badge variant="outline" className="text-xs">{product.unit || 'قطعة'}</Badge>
                      </div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs text-muted-foreground">تفعيل/إيقاف</span>
                        <Switch
                          checked={product.isActive}
                          onCheckedChange={() => handleToggleActive(product.id, product.isActive)}
                        />
                      </div>
                      <div className="flex gap-2">
                        <Link to={`/products/${product.id}`} className="flex-1">
                          <Button variant="outline" size="sm" className="w-full">
                            <Eye className="w-4 h-4 ml-1" />عرض
                          </Button>
                        </Link>
                        <Link to={`/admin/edit-product/${product.id}`}>
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                        </Link>
                        <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700" onClick={() => handleDelete(product.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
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
