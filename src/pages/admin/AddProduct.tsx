
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Save, Plus, ImageIcon } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { productService } from '@/utils/localStorage';

const AddProduct = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    unit: 'قطعة',
    image: '',
    ingredients: '',
    preparationTime: '',
    allergens: []
  });

  const categories = [
    'كيك',
    'تارت',
    'حلويات شرقية',
    'حلويات غربية',
    'ماكرون',
    'كب كيك',
    'دونات',
    'بسكويت'
  ];

  const units = [
    'قطعة',
    'كيلو',
    'جرام',
    'صندوق',
    'علبة'
  ];

  const allergenOptions = [
    'مكسرات',
    'ألبان',
    'بيض',
    'جلوتين',
    'سمسم'
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAllergenToggle = (allergen: string) => {
    setFormData(prev => ({
      ...prev,
      allergens: prev.allergens.includes(allergen)
        ? prev.allergens.filter(a => a !== allergen)
        : [...prev.allergens, allergen]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const newProduct = {
        ...formData,
        price: parseFloat(formData.price),
        preparationTime: parseInt(formData.preparationTime) || 0,
        createdAt: new Date().toISOString(),
        isActive: true
      };

      productService.create(newProduct);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      navigate('/admin/products');
    } catch (error) {
      console.error('Error adding product:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DashboardLayout 
      title="إضافة منتج جديد" 
      subtitle="إضافة منتج جديد لقائمة المنتجات المتاحة"
    >
      <div className="max-w-4xl mx-auto">
        {/* Navigation */}
        <div className="flex items-center gap-2 mb-6">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/admin/products')}
            className="text-emerald-700 hover:bg-emerald-50"
          >
            <ArrowRight className="w-4 h-4 ml-2" />
            العودة للمنتجات
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Product Info */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-emerald-800">معلومات المنتج الأساسية</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name" className="text-emerald-700">اسم المنتج *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="مثال: كيك الشوكولاتة"
                        required
                        className="border-emerald-200 focus:border-emerald-400"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="category" className="text-emerald-700">الفئة *</Label>
                      <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                        <SelectTrigger className="border-emerald-200">
                          <SelectValue placeholder="اختر الفئة" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map(category => (
                            <SelectItem key={category} value={category}>{category}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="description" className="text-emerald-700">الوصف</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder="وصف مفصل للمنتج..."
                      rows={3}
                      className="border-emerald-200 focus:border-emerald-400"
                    />
                  </div>

                  <div>
                    <Label htmlFor="ingredients" className="text-emerald-700">المكونات</Label>
                    <Textarea
                      id="ingredients"
                      value={formData.ingredients}
                      onChange={(e) => handleInputChange('ingredients', e.target.value)}
                      placeholder="دقيق، سكر، زبدة، بيض..."
                      rows={2}
                      className="border-emerald-200 focus:border-emerald-400"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-emerald-800">التسعير والقياس</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="price" className="text-emerald-700">السعر (ر.س) *</Label>
                      <Input
                        id="price"
                        type="number"
                        step="0.01"
                        value={formData.price}
                        onChange={(e) => handleInputChange('price', e.target.value)}
                        placeholder="0.00"
                        required
                        className="border-emerald-200 focus:border-emerald-400"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="unit" className="text-emerald-700">وحدة القياس *</Label>
                      <Select value={formData.unit} onValueChange={(value) => handleInputChange('unit', value)}>
                        <SelectTrigger className="border-emerald-200">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {units.map(unit => (
                            <SelectItem key={unit} value={unit}>{unit}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="preparationTime" className="text-emerald-700">وقت التحضير (دقيقة)</Label>
                      <Input
                        id="preparationTime"
                        type="number"
                        value={formData.preparationTime}
                        onChange={(e) => handleInputChange('preparationTime', e.target.value)}
                        placeholder="30"
                        className="border-emerald-200 focus:border-emerald-400"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-emerald-800">صورة المنتج</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="border-2 border-dashed border-emerald-200 rounded-lg p-6 text-center">
                      <ImageIcon className="w-12 h-12 text-emerald-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">اسحب الصورة هنا أو</p>
                      <Button type="button" variant="outline" className="mt-2 border-emerald-200">
                        اختر صورة
                      </Button>
                    </div>
                    
                    <div>
                      <Label htmlFor="image" className="text-emerald-700">رابط الصورة</Label>
                      <Input
                        id="image"
                        value={formData.image}
                        onChange={(e) => handleInputChange('image', e.target.value)}
                        placeholder="https://example.com/image.jpg"
                        className="border-emerald-200 focus:border-emerald-400"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-emerald-800">مسببات الحساسية</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {allergenOptions.map(allergen => (
                      <div key={allergen} className="flex items-center gap-2">
                        <Button
                          type="button"
                          variant={formData.allergens.includes(allergen) ? "default" : "outline"}
                          size="sm"
                          onClick={() => handleAllergenToggle(allergen)}
                          className={`flex-1 justify-start ${
                            formData.allergens.includes(allergen)
                              ? 'bg-emerald-600 hover:bg-emerald-700'
                              : 'border-emerald-200 text-emerald-700'
                          }`}
                        >
                          {formData.allergens.includes(allergen) && <Plus className="w-4 h-4 ml-1" />}
                          {allergen}
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-emerald-800">الإجراءات</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button 
                    type="submit" 
                    className="w-full bg-emerald-600 hover:bg-emerald-700"
                    disabled={isLoading}
                  >
                    <Save className="w-4 h-4 ml-2" />
                    {isLoading ? 'جاري الحفظ...' : 'حفظ المنتج'}
                  </Button>
                  
                  <Button 
                    type="button" 
                    variant="outline" 
                    className="w-full border-emerald-200 text-emerald-700"
                    onClick={() => navigate('/admin/products')}
                  >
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
