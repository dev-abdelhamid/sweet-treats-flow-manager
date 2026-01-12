import React, { useState, useRef } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Upload, Cake, Check, Trash2, ShoppingCart, Gift,
  Phone, X, User, Calendar, FileText
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const CustomOrderCreate = () => {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [selectedCake, setSelectedCake] = useState<string | null>(null);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [cakeText, setCakeText] = useState('');
  const [selectedSize, setSelectedSize] = useState('medium');
  const [selectedFlavor, setSelectedFlavor] = useState('vanilla');
  const [selectedDecoration, setSelectedDecoration] = useState<string[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [notes, setNotes] = useState('');
  const [priority, setPriority] = useState('normal');

  const cakeTemplates = [
    { id: 'birthday', name: 'كيك عيد ميلاد', image: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=400', price: 250 },
    { id: 'wedding', name: 'كيك زفاف', image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=400', price: 500 },
    { id: 'graduation', name: 'كيك تخرج', image: 'https://images.unsplash.com/photo-1562777717-dc6984f65a63?w=400', price: 300 },
    { id: 'baby', name: 'كيك مولود', image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=400', price: 280 },
    { id: 'anniversary', name: 'كيك ذكرى سنوية', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400', price: 350 },
    { id: 'custom', name: 'تصميم خاص', image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400', price: 400 },
  ];

  const sizes = [
    { id: 'small', name: 'صغير (6 أشخاص)', price: 0 },
    { id: 'medium', name: 'متوسط (12 شخص)', price: 50 },
    { id: 'large', name: 'كبير (20 شخص)', price: 100 },
    { id: 'xlarge', name: 'كبير جداً (30 شخص)', price: 150 },
  ];

  const flavors = [
    { id: 'vanilla', name: 'فانيليا', color: 'bg-amber-100' },
    { id: 'chocolate', name: 'شوكولاتة', color: 'bg-amber-700' },
    { id: 'redvelvet', name: 'ريد فيلفيت', color: 'bg-red-500' },
    { id: 'strawberry', name: 'فراولة', color: 'bg-pink-400' },
    { id: 'lemon', name: 'ليمون', color: 'bg-yellow-300' },
    { id: 'caramel', name: 'كراميل', color: 'bg-amber-500' },
  ];

  const decorations = [
    { id: 'flowers', name: 'ورود', price: 30, icon: '🌸' },
    { id: 'sprinkles', name: 'رشات', price: 15, icon: '✨' },
    { id: 'fruits', name: 'فواكه طازجة', price: 40, icon: '🍓' },
    { id: 'chocolate_drip', name: 'شوكولاتة سائلة', price: 25, icon: '🍫' },
    { id: 'gold_leaf', name: 'ورق ذهبي', price: 50, icon: '✨' },
    { id: 'macarons', name: 'ماكرون', price: 35, icon: '🍪' },
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        if (uploadedImages.length < 3) {
          const reader = new FileReader();
          reader.onloadend = () => {
            setUploadedImages(prev => {
              if (prev.length < 3) {
                return [...prev, reader.result as string];
              }
              return prev;
            });
          };
          reader.readAsDataURL(file);
        }
      });
    }
  };

  const removeImage = (index: number) => {
    setUploadedImages(prev => prev.filter((_, i) => i !== index));
  };

  const toggleDecoration = (decorId: string) => {
    setSelectedDecoration(prev => 
      prev.includes(decorId) 
        ? prev.filter(d => d !== decorId)
        : [...prev, decorId]
    );
  };

  const calculateTotal = () => {
    let total = 0;
    const cake = cakeTemplates.find(c => c.id === selectedCake);
    if (cake) total += cake.price;
    
    const size = sizes.find(s => s.id === selectedSize);
    if (size) total += size.price;
    
    selectedDecoration.forEach(decId => {
      const dec = decorations.find(d => d.id === decId);
      if (dec) total += dec.price;
    });
    
    if (uploadedImages.length > 0) total += 50 * uploadedImages.length;
    if (cakeText) total += 20;
    
    return total;
  };

  const handleSubmitOrder = () => {
    if (!selectedCake) {
      toast({ title: 'اختر نوع الكيك', variant: 'destructive' });
      return;
    }
    if (!customerName || !customerPhone || !deliveryDate) {
      toast({ title: 'أكمل بيانات العميل', variant: 'destructive' });
      return;
    }
    
    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('customOrders') || '[]');
    const newOrder = {
      id: `CO-${Date.now()}`,
      cakeType: selectedCake,
      cakeName: cakeTemplates.find(c => c.id === selectedCake)?.name,
      size: sizes.find(s => s.id === selectedSize)?.name,
      flavor: flavors.find(f => f.id === selectedFlavor)?.name,
      decorations: selectedDecoration.map(d => decorations.find(dec => dec.id === d)?.name),
      cakeText,
      images: uploadedImages,
      customerName,
      customerPhone,
      deliveryDate,
      notes,
      priority,
      total: calculateTotal(),
      status: 'pending',
      source: 'branch',
      createdAt: new Date().toISOString(),
    };
    orders.push(newOrder);
    localStorage.setItem('customOrders', JSON.stringify(orders));
    
    toast({
      title: 'تم إنشاء الطلب بنجاح!',
      description: `رقم الطلب: ${newOrder.id}`,
    });

    // Reset form
    setSelectedCake(null);
    setUploadedImages([]);
    setCakeText('');
    setSelectedSize('medium');
    setSelectedFlavor('vanilla');
    setSelectedDecoration([]);
    setCustomerName('');
    setCustomerPhone('');
    setDeliveryDate('');
    setNotes('');
  };

  return (
    <DashboardLayout 
      title="إنشاء طلب مخصص" 
      subtitle="إنشاء طلب كيك مخصص للعميل"
    >
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Customer Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                بيانات العميل
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>اسم العميل *</Label>
                  <Input
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="أدخل اسم العميل"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label>رقم الجوال *</Label>
                  <Input
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="05xxxxxxxx"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label>تاريخ التسليم *</Label>
                  <Input
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label>الأولوية</Label>
                  <Select value={priority} onValueChange={setPriority}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">عادي</SelectItem>
                      <SelectItem value="high">مستعجل</SelectItem>
                      <SelectItem value="vip">VIP</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Cake Type */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Cake className="w-5 h-5 text-primary" />
                نوع الكيك
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {cakeTemplates.map((cake) => (
                  <div
                    key={cake.id}
                    onClick={() => setSelectedCake(cake.id)}
                    className={`relative cursor-pointer rounded-xl overflow-hidden border-2 transition-all ${
                      selectedCake === cake.id 
                        ? 'border-primary ring-2 ring-primary/20' 
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <img src={cake.image} alt={cake.name} className="w-full aspect-square object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-0 start-0 end-0 p-3 text-white">
                      <h3 className="font-medium text-sm">{cake.name}</h3>
                      <p className="text-xs opacity-80">{cake.price} ريال</p>
                    </div>
                    {selectedCake === cake.id && (
                      <div className="absolute top-2 end-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Size & Flavor */}
          <Card>
            <CardHeader>
              <CardTitle>الحجم والنكهة</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-base mb-3 block">الحجم</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {sizes.map((size) => (
                    <Button
                      key={size.id}
                      variant={selectedSize === size.id ? "default" : "outline"}
                      className="flex-col h-auto py-3"
                      onClick={() => setSelectedSize(size.id)}
                    >
                      <span className="text-sm font-medium">{size.name}</span>
                      {size.price > 0 && (
                        <span className="text-xs opacity-70">+{size.price} ريال</span>
                      )}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-base mb-3 block">النكهة</Label>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                  {flavors.map((flavor) => (
                    <Button
                      key={flavor.id}
                      variant={selectedFlavor === flavor.id ? "default" : "outline"}
                      className="flex-col h-auto py-3 gap-2"
                      onClick={() => setSelectedFlavor(flavor.id)}
                    >
                      <div className={`w-6 h-6 rounded-full ${flavor.color} border`} />
                      <span className="text-xs">{flavor.name}</span>
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Images */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="w-5 h-5 text-primary" />
                صور التصميم (اختياري)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4">
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors ${
                    uploadedImages.length >= 3 ? 'border-muted cursor-not-allowed' : 'border-border hover:border-primary/50'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="hidden"
                    disabled={uploadedImages.length >= 3}
                  />
                  <Upload className="w-10 h-10 mx-auto mb-3 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    {uploadedImages.length >= 3 ? 'تم رفع الحد الأقصى' : `ارفع حتى ${3 - uploadedImages.length} صور`}
                  </p>
                </div>
                
                {uploadedImages.length > 0 && (
                  <div className="grid grid-cols-3 gap-4">
                    {uploadedImages.map((image, index) => (
                      <div key={index} className="relative aspect-square">
                        <img src={image} alt={`Preview ${index + 1}`} className="w-full h-full object-cover rounded-xl border-2 border-primary" />
                        <Button
                          size="icon"
                          variant="destructive"
                          className="absolute -top-2 -end-2 w-7 h-7"
                          onClick={() => removeImage(index)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Decorations */}
          <Card>
            <CardHeader>
              <CardTitle>الزينة (اختياري)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {decorations.map((decor) => (
                  <Button
                    key={decor.id}
                    variant={selectedDecoration.includes(decor.id) ? "default" : "outline"}
                    className="flex items-center justify-start gap-3 h-auto py-3"
                    onClick={() => toggleDecoration(decor.id)}
                  >
                    <span className="text-xl">{decor.icon}</span>
                    <div className="text-start">
                      <div className="text-sm font-medium">{decor.name}</div>
                      <div className="text-xs opacity-70">+{decor.price} ريال</div>
                    </div>
                    {selectedDecoration.includes(decor.id) && (
                      <Check className="w-4 h-4 ms-auto" />
                    )}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Text & Notes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                النص والملاحظات
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>النص على الكيك</Label>
                <Input
                  value={cakeText}
                  onChange={(e) => setCakeText(e.target.value)}
                  placeholder="مثال: عيد ميلاد سعيد يا محمد"
                  className="mt-2"
                  maxLength={50}
                />
                <p className="text-xs text-muted-foreground mt-1">{50 - cakeText.length} حرف متبقي</p>
              </div>
              <div>
                <Label>ملاحظات إضافية</Label>
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="أي تفاصيل إضافية..."
                  className="mt-2"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <Card className="bg-gradient-to-br from-primary/5 to-accent/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-primary" />
                  ملخص الطلب
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 text-sm">
                  {selectedCake && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{cakeTemplates.find(c => c.id === selectedCake)?.name}</span>
                      <span className="font-medium">{cakeTemplates.find(c => c.id === selectedCake)?.price} ريال</span>
                    </div>
                  )}
                  
                  {sizes.find(s => s.id === selectedSize)?.price > 0 && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">حجم إضافي</span>
                      <span className="font-medium">+{sizes.find(s => s.id === selectedSize)?.price} ريال</span>
                    </div>
                  )}
                  
                  {uploadedImages.length > 0 && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">صور ({uploadedImages.length})</span>
                      <span className="font-medium">+{50 * uploadedImages.length} ريال</span>
                    </div>
                  )}
                  
                  {cakeText && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">نص مخصص</span>
                      <span className="font-medium">+20 ريال</span>
                    </div>
                  )}
                  
                  {selectedDecoration.map(decId => {
                    const dec = decorations.find(d => d.id === decId);
                    return dec && (
                      <div key={decId} className="flex justify-between">
                        <span className="text-muted-foreground">{dec.icon} {dec.name}</span>
                        <span className="font-medium">+{dec.price} ريال</span>
                      </div>
                    );
                  })}
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>المجموع</span>
                    <span className="text-primary">{calculateTotal()} ريال</span>
                  </div>
                </div>

                {priority !== 'normal' && (
                  <Badge className={priority === 'vip' ? 'bg-yellow-500' : 'bg-red-500'}>
                    {priority === 'vip' ? 'طلب VIP' : 'طلب مستعجل'}
                  </Badge>
                )}

                <Button 
                  className="w-full gap-2" 
                  size="lg"
                  onClick={handleSubmitOrder}
                  disabled={!selectedCake}
                >
                  <Gift className="w-5 h-5" />
                  إنشاء الطلب
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CustomOrderCreate;
