
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useAljoudiaStore } from '@/store/aljoudiaStore';
import { initialDepartments } from '@/data/departments';
import { ArrowRight, Save, Upload, Image as ImageIcon } from 'lucide-react';
import { compressImage } from '@/utils/imageUtils';

const UNITS = [
  { value: 'قطعة', label: 'قطعة', labelEn: 'Piece' },
  { value: 'كيلو', label: 'كيلو (يدعم كسور)', labelEn: 'Kilo' },
  { value: 'صينية', label: 'صينية', labelEn: 'Tray' },
];

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const products = useAljoudiaStore(s => s.products);
  const updateProduct = useAljoudiaStore(s => s.updateProduct);
  
  const product = products.find(p => p.id === id);

  const [form, setForm] = useState({
    name: '', nameEn: '', code: '', description: '', descriptionEn: '',
    departmentId: '', unit: 'قطعة', unitEn: 'Piece',
    price: 0, priceInternal: 0, priceWholesale: 0,
    isActive: true, availableForWebsite: true, availableForBranches: true, availableForWholesale: true,
    preparationTime: 0, expiryDays: 0, image: '',
  });

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name || '',
        nameEn: product.nameEn || '',
        code: product.code || '',
        description: product.description || '',
        descriptionEn: product.descriptionEn || '',
        departmentId: product.departmentId || '',
        unit: product.unit || 'قطعة',
        unitEn: product.unitEn || 'Piece',
        price: product.price || 0,
        priceInternal: product.priceInternal || 0,
        priceWholesale: product.priceWholesale || 0,
        isActive: product.isActive ?? true,
        availableForWebsite: product.availableForWebsite ?? true,
        availableForBranches: product.availableForBranches ?? true,
        availableForWholesale: product.availableForWholesale ?? true,
        preparationTime: product.preparationTime || 0,
        expiryDays: product.expiryDays || 0,
        image: product.image || '',
      });
    }
  }, [product]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImage(file);
      setForm(prev => ({ ...prev, image: compressed }));
      toast({ title: 'تم رفع الصورة', description: 'تم ضغط الصورة وتجهيزها' });
    } catch {
      toast({ title: 'خطأ', description: 'فشل في معالجة الصورة', variant: 'destructive' });
    }
  };

  const handleUnitChange = (unit: string) => {
    const unitData = UNITS.find(u => u.value === unit);
    setForm(prev => ({ ...prev, unit, unitEn: unitData?.labelEn || 'Piece' }));
  };

  const handleSave = () => {
    if (!form.name || !form.departmentId) {
      toast({ title: 'خطأ', description: 'الاسم والقسم مطلوبان', variant: 'destructive' });
      return;
    }
    if (!id) return;
    updateProduct(id, {
      ...form,
      category: form.departmentId,
    });
    toast({ title: 'تم التحديث', description: 'تم تحديث بيانات المنتج بنجاح' });
    navigate('/admin/products');
  };

  if (!product) {
    return (
      <DashboardLayout title="تعديل المنتج" subtitle="">
        <Card className="p-8 text-center">
          <p>المنتج غير موجود</p>
          <Link to="/admin/products"><Button className="mt-4"><ArrowRight className="w-4 h-4 ml-1" />العودة</Button></Link>
        </Card>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title={`تعديل: ${product.name}`} subtitle="تعديل بيانات المنتج والأسعار وقنوات العرض">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <Link to="/admin/products"><Button variant="outline"><ArrowRight className="w-4 h-4 ml-1" />العودة للمنتجات</Button></Link>
          <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700"><Save className="w-4 h-4 ml-1" />حفظ التعديلات</Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Image */}
          <Card>
            <CardHeader><CardTitle className="text-sm">صورة المنتج</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                {form.image ? (
                  <img src={form.image} alt={form.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center"><ImageIcon className="w-12 h-12 text-muted-foreground" /></div>
                )}
              </div>
              <label className="flex items-center justify-center gap-2 p-2 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50">
                <Upload className="w-4 h-4" />
                <span className="text-sm">رفع صورة جديدة</span>
                <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              </label>
            </CardContent>
          </Card>

          {/* Basic Info */}
          <Card className="lg:col-span-2">
            <CardHeader><CardTitle className="text-sm">المعلومات الأساسية</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground">الاسم بالعربي *</label>
                  <Input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Name (English)</label>
                  <Input value={form.nameEn} onChange={e => setForm(p => ({ ...p, nameEn: e.target.value }))} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground">الكود</label>
                  <Input value={form.code} onChange={e => setForm(p => ({ ...p, code: e.target.value }))} />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">القسم *</label>
                  <Select value={form.departmentId} onValueChange={v => setForm(p => ({ ...p, departmentId: v }))}>
                    <SelectTrigger><SelectValue placeholder="اختر القسم" /></SelectTrigger>
                    <SelectContent>
                      {initialDepartments.filter(d => d.isActive).map(d => (
                        <SelectItem key={d.id} value={d.id}>{d.name} ({d.code})</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground">الوحدة</label>
                  <Select value={form.unit} onValueChange={handleUnitChange}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {UNITS.map(u => <SelectItem key={u.value} value={u.value}>{u.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">وقت التحضير (دقيقة)</label>
                  <Input type="number" value={form.preparationTime} onChange={e => setForm(p => ({ ...p, preparationTime: parseInt(e.target.value) || 0 }))} />
                </div>
              </div>
              <div>
                <label className="text-xs text-muted-foreground">الوصف</label>
                <Textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} rows={2} />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pricing */}
        <Card>
          <CardHeader><CardTitle className="text-sm">الأسعار (3 مستويات)</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="text-xs text-muted-foreground">سعر التجزئة / الموقع (ر.س)</label>
                <Input type="number" value={form.price} onChange={e => setForm(p => ({ ...p, price: parseFloat(e.target.value) || 0 }))} step="0.5" />
              </div>
              <div>
                <label className="text-xs text-muted-foreground">سعر الفرع الداخلي (ر.س)</label>
                <Input type="number" value={form.priceInternal} onChange={e => setForm(p => ({ ...p, priceInternal: parseFloat(e.target.value) || 0 }))} step="0.5" />
              </div>
              <div>
                <label className="text-xs text-muted-foreground">سعر الجملة (ر.س)</label>
                <Input type="number" value={form.priceWholesale} onChange={e => setForm(p => ({ ...p, priceWholesale: parseFloat(e.target.value) || 0 }))} step="0.5" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Channels & Status */}
        <Card>
          <CardHeader><CardTitle className="text-sm">الحالة وقنوات العرض</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="flex items-center justify-between">
                <label className="text-sm">مفعّل</label>
                <Switch checked={form.isActive} onCheckedChange={v => setForm(p => ({ ...p, isActive: v }))} />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-sm">الموقع</label>
                <Switch checked={form.availableForWebsite} onCheckedChange={v => setForm(p => ({ ...p, availableForWebsite: v }))} />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-sm">الفروع</label>
                <Switch checked={form.availableForBranches} onCheckedChange={v => setForm(p => ({ ...p, availableForBranches: v }))} />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-sm">الجملة</label>
                <Switch checked={form.availableForWholesale} onCheckedChange={v => setForm(p => ({ ...p, availableForWholesale: v }))} />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button onClick={handleSave} size="lg" className="bg-green-600 hover:bg-green-700">
            <Save className="w-5 h-5 ml-2" />حفظ التعديلات
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default EditProduct;
