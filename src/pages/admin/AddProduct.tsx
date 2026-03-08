
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { ArrowRight, Save, Plus, ImageIcon } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { useAljoudiaStore } from '@/store/aljoudiaStore';
import { productCategories } from '@/data/products';
import { useToast } from '@/hooks/use-toast';

const AddProduct = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const addProduct = useAljoudiaStore(s => s.addProduct);
  const updateFactoryInventory = useAljoudiaStore(s => s.updateFactoryInventory);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    priceRetail: '',
    priceInternal: '',
    priceWholesale: '',
    category: '',
    unit: 'piece',
    image: '',
    initialStock: '',
    availableForWebsite: true,
    availableForBranches: true,
    availableForWholesale: false,
  });

  const units = [
    { value: 'piece', label: 'قطعة' },
    { value: 'kg', label: 'كيلو' },
    { value: 'gram', label: 'جرام' },
    { value: 'box', label: 'صندوق' },
    { value: 'dozen', label: 'درزن' },
  ];

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.priceRetail || !formData.category) {
      toast({ title: 'خطأ', description: 'يرجى ملء جميع الحقول المطلوبة', variant: 'destructive' });
      return;
    }

    const productId = 'prod_' + Date.now().toString(36);
    
    // Add to store products
    addProduct({
      name: formData.name,
      category: formData.category,
      price: parseFloat(formData.priceRetail),
      description: formData.description,
      image: formData.image || '/placeholder.svg',
      isActive: true,
    });

    // Add factory inventory if initial stock provided
    const stock = parseInt(formData.initialStock) || 0;
    if (stock > 0) {
      updateFactoryInventory(productId, stock);
    }

    toast({ title: 'تم الحفظ', description: `تمت إضافة "${formData.name}" بنجاح` });
    navigate('/admin/products');
  };

  return (
    <DashboardLayout title="إضافة منتج جديد" subtitle="إضافة منتج جديد لقائمة المنتجات المتاحة">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-2 mb-6">
          <Button variant="ghost" onClick={() => navigate('/admin/products')} className="text-primary hover:bg-primary/10">
            <ArrowRight className="w-4 h-4 ml-2" />
            العودة للمنتجات
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader><CardTitle>معلومات المنتج الأساسية</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">اسم المنتج *</Label>
                      <Input id="name" value={formData.name} onChange={(e) => handleInputChange('name', e.target.value)} placeholder="مثال: كيك الشوكولاتة" required />
                    </div>
                    <div>
                      <Label htmlFor="category">الفئة *</Label>
                      <Select value={formData.category} onValueChange={(v) => handleInputChange('category', v)}>
                        <SelectTrigger><SelectValue placeholder="اختر الفئة" /></SelectTrigger>
                        <SelectContent>
                          {productCategories.map(cat => (
                            <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="description">الوصف</Label>
                    <Textarea id="description" value={formData.description} onChange={(e) => handleInputChange('description', e.target.value)} placeholder="وصف مفصل للمنتج..." rows={3} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle>التسعير المتعدد</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label>سعر التجزئة (ر.س) *</Label>
                      <Input type="number" step="0.01" value={formData.priceRetail} onChange={(e) => handleInputChange('priceRetail', e.target.value)} placeholder="0.00" required />
                    </div>
                    <div>
                      <Label>سعر الفرع (ر.س)</Label>
                      <Input type="number" step="0.01" value={formData.priceInternal} onChange={(e) => handleInputChange('priceInternal', e.target.value)} placeholder="0.00" />
                    </div>
                    <div>
                      <Label>سعر الجملة (ر.س)</Label>
                      <Input type="number" step="0.01" value={formData.priceWholesale} onChange={(e) => handleInputChange('priceWholesale', e.target.value)} placeholder="0.00" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>وحدة القياس</Label>
                      <Select value={formData.unit} onValueChange={(v) => handleInputChange('unit', v)}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {units.map(u => <SelectItem key={u.value} value={u.value}>{u.label}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>المخزون الأولي</Label>
                      <Input type="number" value={formData.initialStock} onChange={(e) => handleInputChange('initialStock', e.target.value)} placeholder="0" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader><CardTitle>صورة المنتج</CardTitle></CardHeader>
                <CardContent>
                  <div className="border-2 border-dashed border-muted rounded-lg p-6 text-center mb-4">
                    <ImageIcon className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">أدخل رابط الصورة</p>
                  </div>
                  <Label htmlFor="image">رابط الصورة</Label>
                  <Input id="image" value={formData.image} onChange={(e) => handleInputChange('image', e.target.value)} placeholder="https://example.com/image.jpg" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle>قنوات العرض</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>الموقع الإلكتروني</Label>
                    <Switch checked={formData.availableForWebsite} onCheckedChange={(v) => handleInputChange('availableForWebsite', v)} />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>الفروع</Label>
                    <Switch checked={formData.availableForBranches} onCheckedChange={(v) => handleInputChange('availableForBranches', v)} />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>الجملة</Label>
                    <Switch checked={formData.availableForWholesale} onCheckedChange={(v) => handleInputChange('availableForWholesale', v)} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle>الإجراءات</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  <Button type="submit" className="w-full">
                    <Save className="w-4 h-4 ml-2" />
                    حفظ المنتج
                  </Button>
                  <Button type="button" variant="outline" className="w-full" onClick={() => navigate('/admin/products')}>
                    إلغاء
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default AddProduct;
