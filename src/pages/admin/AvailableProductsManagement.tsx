
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { 
  Package, 
  Building2,
  Factory,
  Search,
  Eye,
  EyeOff,
  ShoppingBag,
  Users,
  Warehouse,
  TrendingUp
} from 'lucide-react';
import { useAljoudiaStore, type Product, type Branch } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

interface ProductAvailability {
  productId: string;
  availableForBranches: boolean;
  availableForSales: boolean;
  availableForWebsite: boolean;
  factoryStock: number;
  minOrderQuantity: number;
}

const AvailableProductsManagement = () => {
  const storeProducts = useAljoudiaStore(state => state.products);
  const storeBranches = useAljoudiaStore(state => state.branches);
  const [products, setProducts] = useState<Product[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [availability, setAvailability] = useState<ProductAvailability[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const allProducts = storeProducts.filter(p => p.isActive);
    setProducts(allProducts);
    setBranches(storeBranches);

    // تحميل إعدادات التوفر
    const savedAvailability = JSON.parse(localStorage.getItem('productAvailability') || '[]');
    if (savedAvailability.length === 0) {
      // إنشاء إعدادات افتراضية
      const defaultAvailability = allProducts.map(p => ({
        productId: p.id,
        availableForBranches: true,
        availableForSales: true,
        availableForWebsite: true,
        factoryStock: Math.floor(Math.random() * 500) + 100,
        minOrderQuantity: 10
      }));
      setAvailability(defaultAvailability);
      localStorage.setItem('productAvailability', JSON.stringify(defaultAvailability));
    } else {
      // إضافة المنتجات الجديدة
      const updatedAvailability = allProducts.map(p => {
        const existing = savedAvailability.find((a: ProductAvailability) => a.productId === p.id);
        return existing || {
          productId: p.id,
          availableForBranches: true,
          availableForSales: true,
          availableForWebsite: true,
          factoryStock: Math.floor(Math.random() * 500) + 100,
          minOrderQuantity: 10
        };
      });
      setAvailability(updatedAvailability);
    }
  };

  const updateAvailability = (productId: string, field: keyof ProductAvailability, value: any) => {
    const updated = availability.map(a => 
      a.productId === productId ? { ...a, [field]: value } : a
    );
    setAvailability(updated);
    localStorage.setItem('productAvailability', JSON.stringify(updated));
    toast({ title: "تم التحديث", description: "تم تحديث إعدادات المنتج" });
  };

  const getAvailability = (productId: string): ProductAvailability => {
    return availability.find(a => a.productId === productId) || {
      productId,
      availableForBranches: true,
      availableForSales: true,
      availableForWebsite: true,
      factoryStock: 0,
      minOrderQuantity: 10
    };
  };

  const categories = [...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.includes(searchTerm) || p.category.includes(searchTerm);
    const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  // إحصائيات
  const stats = {
    totalProducts: products.length,
    availableForBranches: availability.filter(a => a.availableForBranches).length,
    availableForSales: availability.filter(a => a.availableForSales).length,
    availableForWebsite: availability.filter(a => a.availableForWebsite).length,
    totalStock: availability.reduce((sum, a) => sum + a.factoryStock, 0)
  };

  return (
    <DashboardLayout 
      title="إدارة المنتجات المتاحة" 
      subtitle="التحكم في توفر المنتجات للفروع والمبيعات والموقع"
    >
      <div className="space-y-6">
        {/* إحصائيات */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">إجمالي المنتجات</p>
                  <p className="text-2xl font-bold text-primary">{stats.totalProducts}</p>
                </div>
                <Package className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-blue-500/10 to-blue-500/5">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">متاح للفروع</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.availableForBranches}</p>
                </div>
                <Building2 className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-green-500/10 to-green-500/5">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">متاح للمبيعات</p>
                  <p className="text-2xl font-bold text-green-600">{stats.availableForSales}</p>
                </div>
                <Users className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-purple-500/10 to-purple-500/5">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">متاح للموقع</p>
                  <p className="text-2xl font-bold text-purple-600">{stats.availableForWebsite}</p>
                </div>
                <ShoppingBag className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-amber-500/10 to-amber-500/5">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">المخزون الكلي</p>
                  <p className="text-2xl font-bold text-amber-600">{stats.totalStock.toLocaleString()}</p>
                </div>
                <Warehouse className="w-8 h-8 text-amber-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* أدوات الفلترة */}
        <Card>
          <CardContent className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 relative">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="البحث في المنتجات..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pr-10"
                />
              </div>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="all">جميع الفئات</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>

        {/* جدول المنتجات */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Factory className="w-5 h-5" />
              إعدادات توفر المنتجات
            </CardTitle>
            <CardDescription>
              تحكم في المنتجات المتاحة لكل قناة بيع
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right">المنتج</TableHead>
                  <TableHead className="text-right">الفئة</TableHead>
                  <TableHead className="text-center">مخزون المصنع</TableHead>
                  <TableHead className="text-center">
                    <div className="flex items-center justify-center gap-1">
                      <Building2 className="w-4 h-4" />
                      الفروع
                    </div>
                  </TableHead>
                  <TableHead className="text-center">
                    <div className="flex items-center justify-center gap-1">
                      <Users className="w-4 h-4" />
                      المبيعات
                    </div>
                  </TableHead>
                  <TableHead className="text-center">
                    <div className="flex items-center justify-center gap-1">
                      <ShoppingBag className="w-4 h-4" />
                      الموقع
                    </div>
                  </TableHead>
                  <TableHead className="text-center">الحد الأدنى</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.map((product) => {
                  const avail = getAvailability(product.id);
                  return (
                    <TableRow key={product.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                            <Package className="w-5 h-5 text-muted-foreground" />
                          </div>
                          <div>
                            <p className="font-semibold">{product.name}</p>
                            <p className="text-sm text-muted-foreground">{product.price} ر.س</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{product.category}</Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <Input
                          type="number"
                          value={avail.factoryStock}
                          onChange={(e) => updateAvailability(product.id, 'factoryStock', parseInt(e.target.value) || 0)}
                          className="w-24 mx-auto text-center"
                          min="0"
                        />
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center">
                          <Switch
                            checked={avail.availableForBranches}
                            onCheckedChange={(checked) => updateAvailability(product.id, 'availableForBranches', checked)}
                          />
                          {avail.availableForBranches ? (
                            <Eye className="w-4 h-4 text-green-600 mr-2" />
                          ) : (
                            <EyeOff className="w-4 h-4 text-muted-foreground mr-2" />
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center">
                          <Switch
                            checked={avail.availableForSales}
                            onCheckedChange={(checked) => updateAvailability(product.id, 'availableForSales', checked)}
                          />
                          {avail.availableForSales ? (
                            <Eye className="w-4 h-4 text-green-600 mr-2" />
                          ) : (
                            <EyeOff className="w-4 h-4 text-muted-foreground mr-2" />
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center">
                          <Switch
                            checked={avail.availableForWebsite}
                            onCheckedChange={(checked) => updateAvailability(product.id, 'availableForWebsite', checked)}
                          />
                          {avail.availableForWebsite ? (
                            <Eye className="w-4 h-4 text-green-600 mr-2" />
                          ) : (
                            <EyeOff className="w-4 h-4 text-muted-foreground mr-2" />
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <Input
                          type="number"
                          value={avail.minOrderQuantity}
                          onChange={(e) => updateAvailability(product.id, 'minOrderQuantity', parseInt(e.target.value) || 1)}
                          className="w-20 mx-auto text-center"
                          min="1"
                        />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* ملخص حسب القناة */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-600">
                <Building2 className="w-5 h-5" />
                منتجات الفروع
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {products.filter(p => getAvailability(p.id).availableForBranches).slice(0, 5).map(p => (
                  <li key={p.id} className="flex items-center justify-between text-sm">
                    <span>{p.name}</span>
                    <Badge variant="outline">{getAvailability(p.id).factoryStock}</Badge>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-600">
                <Users className="w-5 h-5" />
                منتجات المبيعات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {products.filter(p => getAvailability(p.id).availableForSales).slice(0, 5).map(p => (
                  <li key={p.id} className="flex items-center justify-between text-sm">
                    <span>{p.name}</span>
                    <Badge variant="outline">{getAvailability(p.id).factoryStock}</Badge>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-purple-600">
                <ShoppingBag className="w-5 h-5" />
                منتجات الموقع
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {products.filter(p => getAvailability(p.id).availableForWebsite).slice(0, 5).map(p => (
                  <li key={p.id} className="flex items-center justify-between text-sm">
                    <span>{p.name}</span>
                    <Badge variant="outline">{getAvailability(p.id).factoryStock}</Badge>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AvailableProductsManagement;
