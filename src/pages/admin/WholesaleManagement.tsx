
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Users, 
  Plus, 
  Edit,
  Search,
  Building2,
  Package,
  Percent,
  Shield,
  Phone,
  Mail,
  CheckCircle,
  XCircle,
  RotateCcw,
  Wallet
} from 'lucide-react';
import { aljoudiaStore, type Product } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

interface WholesaleCustomer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  company?: string;
  canReturn: boolean;
  allowedProducts: string[];
  discount: number;
  creditLimit: number;
  currentBalance: number;
  isActive: boolean;
  createdAt: string;
}

const WholesaleManagement = () => {
  const [customers, setCustomers] = useState<WholesaleCustomer[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<WholesaleCustomer | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    canReturn: true,
    allowedProducts: [] as string[],
    discount: 10,
    creditLimit: 50000,
    isActive: true
  });
  const { toast } = useToast();

  useEffect(() => {
    loadCustomers();
    loadProducts();
  }, []);

  const loadCustomers = () => {
    const savedCustomers = JSON.parse(localStorage.getItem('wholesaleCustomers') || '[]');
    if (savedCustomers.length === 0) {
      // بيانات تجريبية
      const defaultCustomers: WholesaleCustomer[] = [
        {
          id: 'wc-1',
          name: 'شركة الخليج للتجارة',
          phone: '0501234567',
          email: 'info@gulf-trade.com',
          company: 'شركة الخليج للتجارة',
          canReturn: true,
          allowedProducts: [],
          discount: 15,
          creditLimit: 50000,
          currentBalance: 12000,
          isActive: true,
          createdAt: new Date().toISOString()
        },
        {
          id: 'wc-2',
          name: 'مؤسسة النجاح',
          phone: '0559876543',
          email: 'sales@najah.com',
          company: 'مؤسسة النجاح للتموين',
          canReturn: false,
          allowedProducts: ['prod-1', 'prod-2'],
          discount: 10,
          creditLimit: 30000,
          currentBalance: 5000,
          isActive: true,
          createdAt: new Date().toISOString()
        }
      ];
      setCustomers(defaultCustomers);
      localStorage.setItem('wholesaleCustomers', JSON.stringify(defaultCustomers));
    } else {
      setCustomers(savedCustomers);
    }
  };

  const loadProducts = () => {
    setProducts(aljoudiaStore.getProducts().filter(p => p.isActive));
  };

  const saveCustomers = (newCustomers: WholesaleCustomer[]) => {
    setCustomers(newCustomers);
    localStorage.setItem('wholesaleCustomers', JSON.stringify(newCustomers));
  };

  const openDialog = (customer?: WholesaleCustomer) => {
    if (customer) {
      setEditingCustomer(customer);
      setFormData({
        name: customer.name,
        phone: customer.phone,
        email: customer.email || '',
        company: customer.company || '',
        canReturn: customer.canReturn,
        allowedProducts: customer.allowedProducts,
        discount: customer.discount,
        creditLimit: customer.creditLimit,
        isActive: customer.isActive
      });
    } else {
      setEditingCustomer(null);
      setFormData({
        name: '',
        phone: '',
        email: '',
        company: '',
        canReturn: true,
        allowedProducts: [],
        discount: 10,
        creditLimit: 50000,
        isActive: true
      });
    }
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.phone) {
      toast({ title: "خطأ", description: "يجب إدخال الاسم ورقم الهاتف", variant: "destructive" });
      return;
    }

    if (editingCustomer) {
      // تحديث
      const updated = customers.map(c => 
        c.id === editingCustomer.id 
          ? { ...c, ...formData }
          : c
      );
      saveCustomers(updated);
      toast({ title: "تم التحديث", description: "تم تحديث بيانات العميل بنجاح" });
    } else {
      // إضافة جديد
      const newCustomer: WholesaleCustomer = {
        id: `wc-${Date.now()}`,
        ...formData,
        currentBalance: 0,
        createdAt: new Date().toISOString()
      };
      saveCustomers([...customers, newCustomer]);
      toast({ title: "تمت الإضافة", description: "تم إضافة عميل جملة جديد" });
    }

    setIsDialogOpen(false);
  };

  const toggleReturnPermission = (customerId: string) => {
    const updated = customers.map(c => 
      c.id === customerId ? { ...c, canReturn: !c.canReturn } : c
    );
    saveCustomers(updated);
    toast({ 
      title: "تم التحديث", 
      description: `تم ${updated.find(c => c.id === customerId)?.canReturn ? 'تفعيل' : 'إلغاء'} صلاحية المرتجعات` 
    });
  };

  const toggleProductSelection = (productId: string) => {
    setFormData(prev => ({
      ...prev,
      allowedProducts: prev.allowedProducts.includes(productId)
        ? prev.allowedProducts.filter(id => id !== productId)
        : [...prev.allowedProducts, productId]
    }));
  };

  const filteredCustomers = customers.filter(c =>
    c.name.includes(searchTerm) || 
    c.phone.includes(searchTerm) ||
    c.company?.includes(searchTerm)
  );

  return (
    <DashboardLayout 
      title="إدارة عملاء الجملة" 
      subtitle="إدارة العملاء والمنتجات المتاحة وصلاحيات المرتجعات"
    >
      <Tabs defaultValue="customers" className="space-y-6">
        <TabsList>
          <TabsTrigger value="customers" className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            العملاء
          </TabsTrigger>
          <TabsTrigger value="returns" className="flex items-center gap-2">
            <RotateCcw className="w-4 h-4" />
            صلاحيات المرتجعات
          </TabsTrigger>
        </TabsList>

        {/* العملاء */}
        <TabsContent value="customers" className="space-y-6">
          {/* إحصائيات */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="bg-gradient-to-br from-primary/10 to-primary/5">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">إجمالي العملاء</p>
                    <p className="text-2xl font-bold text-primary">{customers.length}</p>
                  </div>
                  <Users className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-green-500/10 to-green-500/5">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">العملاء النشطين</p>
                    <p className="text-2xl font-bold text-green-600">
                      {customers.filter(c => c.isActive).length}
                    </p>
                  </div>
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-amber-500/10 to-amber-500/5">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">مصرح لهم بالمرتجعات</p>
                    <p className="text-2xl font-bold text-amber-600">
                      {customers.filter(c => c.canReturn).length}
                    </p>
                  </div>
                  <RotateCcw className="w-8 h-8 text-amber-600" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-blue-500/10 to-blue-500/5">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">إجمالي الأرصدة</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {customers.reduce((sum, c) => sum + c.currentBalance, 0).toLocaleString()} ر.س
                    </p>
                  </div>
                  <Wallet className="w-8 h-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* أدوات */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="relative flex-1 w-full">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="البحث عن عميل..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pr-10"
                  />
                </div>
                <Button onClick={() => openDialog()}>
                  <Plus className="w-4 h-4 ml-2" />
                  إضافة عميل جملة
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* جدول العملاء */}
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-right">العميل</TableHead>
                    <TableHead className="text-right">الشركة</TableHead>
                    <TableHead className="text-center">الخصم</TableHead>
                    <TableHead className="text-center">المرتجعات</TableHead>
                    <TableHead className="text-center">المنتجات</TableHead>
                    <TableHead className="text-right">الرصيد</TableHead>
                    <TableHead className="text-center">الحالة</TableHead>
                    <TableHead className="text-center">إجراءات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCustomers.map((customer) => (
                    <TableRow key={customer.id}>
                      <TableCell>
                        <div>
                          <p className="font-semibold">{customer.name}</p>
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <Phone className="w-3 h-3" />
                            {customer.phone}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>{customer.company || '-'}</TableCell>
                      <TableCell className="text-center">
                        <Badge variant="secondary">
                          <Percent className="w-3 h-3 ml-1" />
                          {customer.discount}%
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        {customer.canReturn ? (
                          <Badge className="bg-green-100 text-green-800">
                            <CheckCircle className="w-3 h-3 ml-1" />
                            مفعّل
                          </Badge>
                        ) : (
                          <Badge className="bg-red-100 text-red-800">
                            <XCircle className="w-3 h-3 ml-1" />
                            معطّل
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-center">
                        {customer.allowedProducts.length === 0 ? (
                          <Badge variant="outline">جميع المنتجات</Badge>
                        ) : (
                          <Badge variant="outline">
                            {customer.allowedProducts.length} منتج
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="font-medium">
                        {customer.currentBalance.toLocaleString()} ر.س
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge variant={customer.isActive ? 'default' : 'secondary'}>
                          {customer.isActive ? 'نشط' : 'معطّل'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <Button size="sm" variant="outline" onClick={() => openDialog(customer)}>
                          <Edit className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* صلاحيات المرتجعات */}
        <TabsContent value="returns" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                التحكم في صلاحيات المرتجعات
              </CardTitle>
              <CardDescription>
                حدد العملاء المسموح لهم بإنشاء طلبات مرتجعات
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-right">العميل</TableHead>
                    <TableHead className="text-right">الشركة</TableHead>
                    <TableHead className="text-center">صلاحية المرتجعات</TableHead>
                    <TableHead className="text-center">تبديل</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customers.map((customer) => (
                    <TableRow key={customer.id}>
                      <TableCell className="font-semibold">{customer.name}</TableCell>
                      <TableCell>{customer.company || '-'}</TableCell>
                      <TableCell className="text-center">
                        {customer.canReturn ? (
                          <Badge className="bg-green-100 text-green-800">
                            مسموح
                          </Badge>
                        ) : (
                          <Badge className="bg-red-100 text-red-800">
                            غير مسموح
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-center">
                        <Switch
                          checked={customer.canReturn}
                          onCheckedChange={() => toggleReturnPermission(customer.id)}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Dialog: إضافة/تعديل عميل */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingCustomer ? 'تعديل بيانات العميل' : 'إضافة عميل جملة جديد'}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">اسم العميل *</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="اسم العميل أو المسؤول"
                />
              </div>
              <div>
                <label className="text-sm font-medium">رقم الهاتف *</label>
                <Input
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="05xxxxxxxx"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">البريد الإلكتروني</label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="email@example.com"
                />
              </div>
              <div>
                <label className="text-sm font-medium">اسم الشركة</label>
                <Input
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="اسم الشركة أو المؤسسة"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">نسبة الخصم (%)</label>
                <Input
                  type="number"
                  min="0"
                  max="100"
                  value={formData.discount}
                  onChange={(e) => setFormData({ ...formData, discount: parseInt(e.target.value) || 0 })}
                />
              </div>
              <div>
                <label className="text-sm font-medium">الحد الائتماني (ر.س)</label>
                <Input
                  type="number"
                  min="0"
                  value={formData.creditLimit}
                  onChange={(e) => setFormData({ ...formData, creditLimit: parseInt(e.target.value) || 0 })}
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Switch
                  checked={formData.canReturn}
                  onCheckedChange={(checked) => setFormData({ ...formData, canReturn: checked })}
                />
                <label className="text-sm font-medium">السماح بالمرتجعات</label>
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  checked={formData.isActive}
                  onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
                />
                <label className="text-sm font-medium">حساب نشط</label>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">
                المنتجات المتاحة (اتركه فارغاً للسماح بجميع المنتجات)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-48 overflow-y-auto border rounded-lg p-3">
                {products.map(product => (
                  <div key={product.id} className="flex items-center gap-2">
                    <Checkbox
                      checked={formData.allowedProducts.includes(product.id)}
                      onCheckedChange={() => toggleProductSelection(product.id)}
                    />
                    <span className="text-sm">{product.name}</span>
                  </div>
                ))}
              </div>
              {formData.allowedProducts.length > 0 && (
                <p className="text-sm text-muted-foreground mt-2">
                  تم تحديد {formData.allowedProducts.length} منتج
                </p>
              )}
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              إلغاء
            </Button>
            <Button onClick={handleSave}>
              {editingCustomer ? 'حفظ التعديلات' : 'إضافة العميل'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default WholesaleManagement;
