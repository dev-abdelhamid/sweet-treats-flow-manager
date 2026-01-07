import React, { useState, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  Upload, Image as ImageIcon, Type, Palette, Cake, 
  ChevronRight, Sparkles, Heart, Star, Check, Plus,
  ArrowRight, ArrowLeft, Trash2, ShoppingCart, Gift
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import CakePreview3D from '@/components/custom-order/CakePreview3D';
import WhyCustomOrderSection from '@/components/custom-order/WhyCustomOrderSection';
import CustomerReviewsSection from '@/components/custom-order/CustomerReviewsSection';

const CustomCakeOrder = () => {
  const { t, language, dir } = useLanguage();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [selectedCake, setSelectedCake] = useState<string | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [cakeText, setCakeText] = useState('');
  const [selectedSize, setSelectedSize] = useState('medium');
  const [selectedFlavor, setSelectedFlavor] = useState('vanilla');
  const [selectedDecoration, setSelectedDecoration] = useState<string[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [notes, setNotes] = useState('');

  const ArrowIcon = language === 'ar' ? ArrowRight : ArrowLeft;

  const cakeTemplates = [
    { id: 'birthday', name: language === 'ar' ? 'كيك عيد ميلاد' : 'Birthday Cake', image: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=400', price: 250 },
    { id: 'wedding', name: language === 'ar' ? 'كيك زفاف' : 'Wedding Cake', image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=400', price: 500 },
    { id: 'graduation', name: language === 'ar' ? 'كيك تخرج' : 'Graduation Cake', image: 'https://images.unsplash.com/photo-1562777717-dc6984f65a63?w=400', price: 300 },
    { id: 'baby', name: language === 'ar' ? 'كيك مولود' : 'Baby Shower Cake', image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=400', price: 280 },
    { id: 'anniversary', name: language === 'ar' ? 'كيك ذكرى سنوية' : 'Anniversary Cake', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400', price: 350 },
    { id: 'custom', name: language === 'ar' ? 'تصميم خاص' : 'Custom Design', image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400', price: 400 },
  ];

  const sizes = [
    { id: 'small', name: language === 'ar' ? 'صغير (6 أشخاص)' : 'Small (6 people)', price: 0 },
    { id: 'medium', name: language === 'ar' ? 'متوسط (12 شخص)' : 'Medium (12 people)', price: 50 },
    { id: 'large', name: language === 'ar' ? 'كبير (20 شخص)' : 'Large (20 people)', price: 100 },
    { id: 'xlarge', name: language === 'ar' ? 'كبير جداً (30 شخص)' : 'X-Large (30 people)', price: 150 },
  ];

  const flavors = [
    { id: 'vanilla', name: language === 'ar' ? 'فانيليا' : 'Vanilla', color: 'bg-yellow-100' },
    { id: 'chocolate', name: language === 'ar' ? 'شوكولاتة' : 'Chocolate', color: 'bg-amber-700' },
    { id: 'redvelvet', name: language === 'ar' ? 'ريد فيلفيت' : 'Red Velvet', color: 'bg-red-500' },
    { id: 'strawberry', name: language === 'ar' ? 'فراولة' : 'Strawberry', color: 'bg-pink-400' },
    { id: 'lemon', name: language === 'ar' ? 'ليمون' : 'Lemon', color: 'bg-yellow-300' },
    { id: 'caramel', name: language === 'ar' ? 'كراميل' : 'Caramel', color: 'bg-amber-500' },
  ];

  const decorations = [
    { id: 'flowers', name: language === 'ar' ? 'ورود' : 'Flowers', price: 30, icon: '🌸' },
    { id: 'sprinkles', name: language === 'ar' ? 'رشات' : 'Sprinkles', price: 15, icon: '✨' },
    { id: 'fruits', name: language === 'ar' ? 'فواكه طازجة' : 'Fresh Fruits', price: 40, icon: '🍓' },
    { id: 'chocolate_drip', name: language === 'ar' ? 'شوكولاتة سائلة' : 'Chocolate Drip', price: 25, icon: '🍫' },
    { id: 'gold_leaf', name: language === 'ar' ? 'ورق ذهبي' : 'Gold Leaf', price: 50, icon: '✨' },
    { id: 'macarons', name: language === 'ar' ? 'ماكرون' : 'Macarons', price: 35, icon: '🍪' },
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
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
    
    if (uploadedImage) total += 50;
    if (cakeText) total += 20;
    
    return total;
  };

  const handleSubmitOrder = () => {
    if (!selectedCake) {
      toast({
        title: language === 'ar' ? 'اختر نوع الكيك' : 'Select cake type',
        variant: 'destructive'
      });
      return;
    }
    if (!customerName || !customerPhone || !deliveryDate) {
      toast({
        title: language === 'ar' ? 'أكمل بيانات التواصل' : 'Complete contact details',
        variant: 'destructive'
      });
      return;
    }
    
    toast({
      title: language === 'ar' ? 'تم إرسال طلبك!' : 'Order submitted!',
      description: language === 'ar' ? 'سنتواصل معك قريباً لتأكيد الطلب' : 'We will contact you soon to confirm',
    });
  };

  return (
    <>
      <Helmet>
        <title>{language === 'ar' ? 'طلب كيك مخصص | الجودية للحلويات' : 'Custom Cake Order | Al-Joudia Sweets'}</title>
        <meta name="description" content={language === 'ar' 
          ? 'صمم كيك أحلامك مع الجودية. اختر التصميم، النكهة، الحجم، وأضف صورتك الخاصة. توصيل لجميع مناطق السعودية.'
          : 'Design your dream cake with Al-Joudia. Choose design, flavor, size, and add your custom photo. Delivery to all Saudi regions.'
        } />
      </Helmet>
    <div className="min-h-screen bg-background" dir={dir}>
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/20 py-16 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 start-10 text-6xl animate-pulse">🎂</div>
          <div className="absolute top-20 end-20 text-5xl animate-bounce" style={{ animationDelay: '0.5s' }}>🍰</div>
          <div className="absolute bottom-10 start-1/4 text-4xl animate-pulse" style={{ animationDelay: '1s' }}>🎉</div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">
            <Sparkles className="w-3 h-3 me-1" />
            {language === 'ar' ? 'اطلب كيكك المخصص' : 'Order Your Custom Cake'}
          </Badge>
          <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'صمم كيكك الخاص' : 'Design Your Own Cake'}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'اختر التصميم، أضف صورتك، واكتب رسالتك الخاصة. نصنع كيكك بحب واهتمام'
              : 'Choose the design, add your photo, and write your personal message. We craft your cake with love'}
          </p>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-secondary/20 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary transition-colors">{t('home')}</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground font-medium">{language === 'ar' ? 'الطلبات الخاصة' : 'Custom Orders'}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Step 1: Choose Cake Template */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">1</span>
                  {language === 'ar' ? 'اختر نوع الكيك' : 'Choose Cake Type'}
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
                          : 'border-border/50 hover:border-primary/50'
                      }`}
                    >
                      <img src={cake.image} alt={cake.name} className="w-full aspect-square object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      <div className="absolute bottom-0 start-0 end-0 p-3 text-white">
                        <h3 className="font-medium text-sm">{cake.name}</h3>
                        <p className="text-xs opacity-80">{cake.price} {t('sar')}</p>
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

            {/* Step 2: Upload Image */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</span>
                  {language === 'ar' ? 'أضف صورتك على الكيك' : 'Add Your Photo on Cake'}
                  <Badge variant="secondary" className="text-xs">{language === 'ar' ? 'اختياري' : 'Optional'}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row gap-6">
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-1 border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-primary/50 transition-colors"
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="font-medium text-foreground mb-2">
                      {language === 'ar' ? 'ارفع صورتك' : 'Upload Your Photo'}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {language === 'ar' ? 'اضغط هنا لاختيار صورة من جهازك' : 'Click here to select a photo from your device'}
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {language === 'ar' ? '+ 50 ريال للصورة المخصصة' : '+50 SAR for custom photo'}
                    </p>
                  </div>
                  
                  {uploadedImage && (
                    <div className="relative w-40 h-40">
                      <img 
                        src={uploadedImage} 
                        alt="Preview" 
                        className="w-full h-full object-cover rounded-xl border-2 border-primary"
                      />
                      <Button
                        size="icon"
                        variant="destructive"
                        className="absolute -top-2 -end-2 w-7 h-7"
                        onClick={() => setUploadedImage(null)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                      <Badge className="absolute bottom-2 start-2 bg-green-500">{language === 'ar' ? 'تم الرفع' : 'Uploaded'}</Badge>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Step 3: Add Text */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">3</span>
                  {language === 'ar' ? 'أضف نص على الكيك' : 'Add Text on Cake'}
                  <Badge variant="secondary" className="text-xs">{language === 'ar' ? 'اختياري' : 'Optional'}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="cakeText">{language === 'ar' ? 'النص على الكيك' : 'Text on Cake'}</Label>
                    <Input
                      id="cakeText"
                      value={cakeText}
                      onChange={(e) => setCakeText(e.target.value)}
                      placeholder={language === 'ar' ? 'مثال: عيد ميلاد سعيد يا محمد' : 'Example: Happy Birthday Mohamed'}
                      className="mt-2"
                      maxLength={50}
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      {language === 'ar' ? `${50 - cakeText.length} حرف متبقي • + 20 ريال للنص` : `${50 - cakeText.length} characters left • +20 SAR for text`}
                    </p>
                  </div>
                  
                  {cakeText && (
                    <div className="p-4 bg-secondary/20 rounded-xl text-center">
                      <p className="text-sm text-muted-foreground mb-2">{language === 'ar' ? 'معاينة النص:' : 'Text Preview:'}</p>
                      <p className="text-xl font-bold text-primary">{cakeText}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Step 4: Size & Flavor */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">4</span>
                  {language === 'ar' ? 'اختر الحجم والنكهة' : 'Choose Size & Flavor'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Sizes */}
                <div>
                  <Label className="text-base mb-3 block">{language === 'ar' ? 'الحجم' : 'Size'}</Label>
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
                          <span className="text-xs opacity-70">+{size.price} {t('sar')}</span>
                        )}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Flavors */}
                <div>
                  <Label className="text-base mb-3 block">{language === 'ar' ? 'النكهة' : 'Flavor'}</Label>
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                    {flavors.map((flavor) => (
                      <Button
                        key={flavor.id}
                        variant={selectedFlavor === flavor.id ? "default" : "outline"}
                        className="flex-col h-auto py-3 gap-2"
                        onClick={() => setSelectedFlavor(flavor.id)}
                      >
                        <div className={`w-6 h-6 rounded-full ${flavor.color}`} />
                        <span className="text-xs">{flavor.name}</span>
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Step 5: Decorations */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">5</span>
                  {language === 'ar' ? 'اختر الزينة' : 'Choose Decorations'}
                  <Badge variant="secondary" className="text-xs">{language === 'ar' ? 'اختياري' : 'Optional'}</Badge>
                </CardTitle>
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
                        <div className="text-xs opacity-70">+{decor.price} {t('sar')}</div>
                      </div>
                      {selectedDecoration.includes(decor.id) && (
                        <Check className="w-4 h-4 ms-auto" />
                      )}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Step 6: Contact Details */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">6</span>
                  {language === 'ar' ? 'بيانات التواصل' : 'Contact Details'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">{language === 'ar' ? 'الاسم' : 'Name'} *</Label>
                    <Input
                      id="name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={language === 'ar' ? 'أدخل اسمك' : 'Enter your name'}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">{language === 'ar' ? 'رقم الجوال' : 'Phone Number'} *</Label>
                    <Input
                      id="phone"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="05xxxxxxxx"
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="date">{language === 'ar' ? 'تاريخ التسليم المطلوب' : 'Delivery Date'} *</Label>
                    <Input
                      id="date"
                      type="date"
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="notes">{language === 'ar' ? 'ملاحظات إضافية' : 'Additional Notes'}</Label>
                    <Textarea
                      id="notes"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={language === 'ar' ? 'أي تفاصيل إضافية...' : 'Any additional details...'}
                      className="mt-2"
                      rows={3}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary Sidebar with 3D Preview */}
          <div className="lg:col-span-1 space-y-6">
            <div className="sticky top-24 space-y-6">
              {/* 3D Cake Preview */}
              <CakePreview3D
                cakeType={selectedCake}
                size={selectedSize}
                flavor={selectedFlavor}
                decorations={selectedDecoration}
                text={cakeText}
                uploadedImage={uploadedImage}
              />

              {/* Order Summary Card */}
              <Card className="border-border/50 bg-gradient-to-br from-primary/5 to-accent/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ShoppingCart className="w-5 h-5 text-primary" />
                    {language === 'ar' ? 'ملخص الطلب' : 'Order Summary'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Selected Items */}
                  <div className="space-y-3 text-sm">
                    {selectedCake && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          {cakeTemplates.find(c => c.id === selectedCake)?.name}
                        </span>
                        <span className="font-medium">{cakeTemplates.find(c => c.id === selectedCake)?.price} {t('sar')}</span>
                      </div>
                    )}
                    
                    {sizes.find(s => s.id === selectedSize)?.price > 0 && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          {language === 'ar' ? 'حجم إضافي' : 'Size upgrade'} ({sizes.find(s => s.id === selectedSize)?.name})
                        </span>
                        <span className="font-medium">+{sizes.find(s => s.id === selectedSize)?.price} {t('sar')}</span>
                      </div>
                    )}
                    
                    {uploadedImage && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{language === 'ar' ? 'صورة مخصصة' : 'Custom photo'}</span>
                        <span className="font-medium">+50 {t('sar')}</span>
                      </div>
                    )}
                    
                    {cakeText && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{language === 'ar' ? 'نص مخصص' : 'Custom text'}</span>
                        <span className="font-medium">+20 {t('sar')}</span>
                      </div>
                    )}
                    
                    {selectedDecoration.map(decId => {
                      const dec = decorations.find(d => d.id === decId);
                      return dec && (
                        <div key={decId} className="flex justify-between">
                          <span className="text-muted-foreground">{dec.icon} {dec.name}</span>
                          <span className="font-medium">+{dec.price} {t('sar')}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="border-t border-border pt-4">
                    <div className="flex justify-between text-lg font-bold">
                      <span>{language === 'ar' ? 'المجموع' : 'Total'}</span>
                      <span className="text-primary">{calculateTotal()} {t('sar')}</span>
                    </div>
                  </div>

                  <Button 
                    className="w-full gap-2" 
                    size="lg"
                    onClick={handleSubmitOrder}
                    disabled={!selectedCake}
                  >
                    <Gift className="w-5 h-5" />
                    {language === 'ar' ? 'أرسل الطلب' : 'Submit Order'}
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    {language === 'ar' 
                      ? 'سنتواصل معك خلال 2 ساعة لتأكيد الطلب والتفاصيل'
                      : 'We will contact you within 2 hours to confirm order details'}
                  </p>
                </CardContent>
              </Card>

              {/* Features */}
              <div className="space-y-3">
                {[
                  { icon: Heart, text: language === 'ar' ? 'مصنوعة بحب' : 'Made with Love' },
                  { icon: Star, text: language === 'ar' ? 'مكونات عالية الجودة' : 'Premium Ingredients' },
                  { icon: Cake, text: language === 'ar' ? 'تسليم طازج' : 'Fresh Delivery' },
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <feature.icon className="w-4 h-4 text-primary" />
                    <span>{feature.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Custom Order Section */}
      <WhyCustomOrderSection />
      
      {/* Customer Reviews */}
      <CustomerReviewsSection />

      <Footer />
    </div>
    </>
  );
};

export default CustomCakeOrder;
