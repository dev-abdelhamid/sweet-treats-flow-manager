
import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { ArrowRight, Save, Upload, X, ImageIcon } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { useAljoudiaStore } from '@/store/aljoudiaStore';
import { productCategories } from '@/data/products';
import { initialDepartments } from '@/data/departments';
import { useToast } from '@/hooks/use-toast';
import { compressImage, getFileSizeKB } from '@/utils/imageUtils';

const AddProduct = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const addProduct = useAljoudiaStore(s => s.addProduct);
  const updateFactoryInventory = useAljoudiaStore(s => s.updateFactoryInventory);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    nameEn: '',
    code: '',
    description: '',
    descriptionEn: '',
    priceRetail: '',
    priceInternal: '',
    priceWholesale: '',
    category: '',
    departmentId: '',
    unit: 'piece',
    unitEn: 'Piece',
    initialStock: '',
    preparationTime: '',
    expiryDays: '',
    availableForWebsite: true,
    availableForBranches: true,
    availableForWholesale: false,
  });

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageSize, setImageSize] = useState<number>(0);
  const [uploading, setUploading] = useState(false);

  const units = [
    { value: 'piece', label: 'قطعة', labelEn: 'Piece' },
    { value: 'kg', label: 'كيلو', labelEn: 'Kilo' },
    { value: 'gram', label: 'جرام', labelEn: 'Gram' },
    { value: 'box', label: 'صندوق', labelEn: 'Box' },
    { value: 'dozen', label: 'درزن', labelEn: 'Dozen' },
  ];

  const handleUnitChange = (v: string) => {
    const u = units.find(u => u.value === v);
    setFormData(prev => ({ ...prev, unit: v, unitEn: u?.labelEn || 'Piece' }));
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Auto-select department when category changes
  const handleCategoryChange = (catId: string) => {
    setFormData(prev => ({ ...prev, category: catId }));
    const cat = productCategories.find(c => c.id === catId);
    if (cat) {
      const dept = initialDepartments.find(d => d.code === cat.departmentCode);
      if (dept) {
        setFormData(prev => ({ ...prev, category: catId, departmentId: dept.id }));
      }
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast({ title: 'خطأ', description: 'يرجى اختيار ملف صورة صالح', variant: 'destructive' });
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast({ title: 'خطأ', description: 'حجم الصورة يجب ألا يتجاوز 10 ميجابايت', variant: 'destructive' });
      return;
    }

    setUploading(true);
    try {
      const compressed = await compressImage(file, 800, 800, 0.7);
      setImagePreview(compressed);
      setImageSize(getFileSizeKB(compressed));
      toast({ title: 'تم', description: `تم ضغط الصورة إلى ${getFileSizeKB(compressed)} KB` });
    } catch {
      toast({ title: 'خطأ', description: 'فشل في معالجة الصورة', variant: 'destructive' });
    }
    setUploading(false);
  };

  const removeImage = () => {
    setImagePreview(null);
    setImageSize(0);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.priceRetail || !formData.category) {
      toast({ title: 'خطأ', description: 'يرجى ملء جميع الحقول المطلوبة', variant: 'destructive' });
      return;
    }

    const unitLabel = units.find(u => u.value === formData.unit)?.label || 'قطعة';

    addProduct({
      code: formData.code || undefined,
      name: formData.name,
      nameEn: formData.nameEn || undefined,
      category: formData.category,
      price: parseFloat(formData.priceRetail),
      priceInternal: formData.priceInternal ? parseFloat(formData.priceInternal) : undefined,
      priceWholesale: formData.priceWholesale ? parseFloat(formData.priceWholesale) : undefined,
      description: formData.description,
      descriptionEn: formData.descriptionEn || undefined,
      image: imagePreview || '/placeholder.svg',
      departmentId: formData.departmentId || undefined,
      unit: unitLabel,
      unitEn: formData.unitEn,
      isActive: true,
      availableForWebsite: formData.availableForWebsite,
      availableForBranches: formData.availableForBranches,
      availableForWholesale: formData.availableForWholesale,
      preparationTime: formData.preparationTime ? parseInt(formData.preparationTime) : undefined,
      expiryDays: formData.expiryDays ? parseInt(formData.expiryDays) : undefined,
    });

    const stock = parseInt(formData.initialStock) || 0;
    if (stock > 0) {
      // Use the latest product id from store
      const products = useAljoudiaStore.getState().products;
      const lastProduct = products[products.length - 1];
      if (lastProduct) {
        updateFactoryInventory(lastProduct.id, stock);
      }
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
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="name">اسم المنتج (عربي) *</Label>
                      <Input id="name" value={formData.name} onChange={(e) => handleInputChange('name', e.target.value)} placeholder="مثال: كيك الشوكولاتة" required />
                    </div>
                    <div>
                      <Label htmlFor="nameEn">اسم المنتج (إنجليزي)</Label>
                      <Input id="nameEn" value={formData.nameEn} onChange={(e) => handleInputChange('nameEn', e.target.value)} placeholder="e.g. Chocolate Cake" />
                    </div>
                    <div>
                      <Label htmlFor="code">كود المنتج</Label>
                      <Input id="code" value={formData.code} onChange={(e) => handleInputChange('code', e.target.value)} placeholder="مثال: B2-11" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="category">الفئة *</Label>
                      <Select value={formData.category} onValueChange={handleCategoryChange}>
                        <SelectTrigger><SelectValue placeholder="اختر الفئة" /></SelectTrigger>
                        <SelectContent>
                          {productCategories.map(cat => (
                            <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="department">القسم</Label>
                      <Select value={formData.departmentId} onValueChange={(v) => handleInputChange('departmentId', v)}>
                        <SelectTrigger><SelectValue placeholder="القسم المسؤول" /></SelectTrigger>
                        <SelectContent>
                          {initialDepartments.map(d => (
                            <SelectItem key={d.id} value={d.id}>{d.name} ({d.code})</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="description">الوصف (عربي)</Label>
                      <Textarea id="description" value={formData.description} onChange={(e) => handleInputChange('description', e.target.value)} placeholder="وصف مفصل للمنتج..." rows={2} />
                    </div>
                    <div>
                      <Label htmlFor="descriptionEn">الوصف (إنجليزي)</Label>
                      <Textarea id="descriptionEn" value={formData.descriptionEn} onChange={(e) => handleInputChange('descriptionEn', e.target.value)} placeholder="Product description..." rows={2} />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle>التسعير والوحدات</CardTitle></CardHeader>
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
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <Label>وحدة القياس</Label>
                      <Select value={formData.unit} onValueChange={handleUnitChange}>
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
                    <div>
                      <Label>وقت التحضير (دقيقة)</Label>
                      <Input type="number" value={formData.preparationTime} onChange={(e) => handleInputChange('preparationTime', e.target.value)} placeholder="60" />
                    </div>
                    <div>
                      <Label>مدة الصلاحية (يوم)</Label>
                      <Input type="number" value={formData.expiryDays} onChange={(e) => handleInputChange('expiryDays', e.target.value)} placeholder="7" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader><CardTitle>صورة المنتج</CardTitle></CardHeader>
                <CardContent>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />

                  {imagePreview ? (
                    <div className="relative mb-4">
                      <img src={imagePreview} alt="معاينة" className="w-full h-48 object-cover rounded-lg border" />
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 left-2 h-7 w-7"
                        onClick={removeImage}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                      <p className="text-xs text-muted-foreground mt-2 text-center">
                        الحجم بعد الضغط: {imageSize} KB
                      </p>
                    </div>
                  ) : (
                    <div
                      className="border-2 border-dashed border-muted rounded-lg p-6 text-center mb-4 cursor-pointer hover:border-primary/50 transition-colors"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      {uploading ? (
                        <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-2" />
                      ) : (
                        <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                      )}
                      <p className="text-sm text-muted-foreground">اضغط لرفع صورة المنتج</p>
                      <p className="text-xs text-muted-foreground mt-1">PNG, JPG, WebP - حد أقصى 10MB</p>
                    </div>
                  )}

                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="w-4 h-4 ml-2" />
                    {imagePreview ? 'تغيير الصورة' : 'رفع صورة'}
                  </Button>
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
