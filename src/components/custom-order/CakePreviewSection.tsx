import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';

interface CakePreviewProps {
  selectedCake: string | null;
  selectedSize: string;
  selectedFlavor: string;
  selectedDecorations: string[];
  cakeText: string;
  uploadedImage: string | null;
}

const cakeImages: Record<string, Record<string, string>> = {
  birthday: {
    small: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=400',
    medium: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=400',
    large: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
    xlarge: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=400',
  },
  wedding: {
    small: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=400',
    medium: 'https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?w=400',
    large: 'https://images.unsplash.com/photo-1560180474-e8563fd75bab?w=400',
    xlarge: 'https://images.unsplash.com/photo-1522767131822-6b8b1e26867a?w=400',
  },
  graduation: {
    small: 'https://images.unsplash.com/photo-1562777717-dc6984f65a63?w=400',
    medium: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=400',
    large: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400',
    xlarge: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=400',
  },
  baby: {
    small: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=400',
    medium: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=400',
    large: 'https://images.unsplash.com/photo-1627834377411-8da5f4f09de8?w=400',
    xlarge: 'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=400',
  },
  anniversary: {
    small: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
    medium: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=400',
    large: 'https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?w=400',
    xlarge: 'https://images.unsplash.com/photo-1522767131822-6b8b1e26867a?w=400',
  },
  custom: {
    small: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400',
    medium: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=400',
    large: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=400',
    xlarge: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
  },
};

const flavorColors: Record<string, string> = {
  vanilla: 'bg-yellow-100 border-yellow-300',
  chocolate: 'bg-amber-800 border-amber-900',
  redvelvet: 'bg-red-500 border-red-600',
  strawberry: 'bg-pink-400 border-pink-500',
  lemon: 'bg-yellow-300 border-yellow-400',
  caramel: 'bg-amber-500 border-amber-600',
};

const CakePreviewSection: React.FC<CakePreviewProps> = ({
  selectedCake,
  selectedSize,
  selectedFlavor,
  selectedDecorations,
  cakeText,
  uploadedImage,
}) => {
  const { language } = useLanguage();

  const sizeLabels: Record<string, string> = {
    small: language === 'ar' ? 'صغير (6 أشخاص)' : 'Small (6 people)',
    medium: language === 'ar' ? 'متوسط (12 شخص)' : 'Medium (12 people)',
    large: language === 'ar' ? 'كبير (20 شخص)' : 'Large (20 people)',
    xlarge: language === 'ar' ? 'كبير جداً (30 شخص)' : 'X-Large (30 people)',
  };

  const flavorLabels: Record<string, string> = {
    vanilla: language === 'ar' ? 'فانيليا' : 'Vanilla',
    chocolate: language === 'ar' ? 'شوكولاتة' : 'Chocolate',
    redvelvet: language === 'ar' ? 'ريد فيلفيت' : 'Red Velvet',
    strawberry: language === 'ar' ? 'فراولة' : 'Strawberry',
    lemon: language === 'ar' ? 'ليمون' : 'Lemon',
    caramel: language === 'ar' ? 'كراميل' : 'Caramel',
  };

  const decorationLabels: Record<string, { name: string; icon: string }> = {
    flowers: { name: language === 'ar' ? 'ورود' : 'Flowers', icon: '🌸' },
    sprinkles: { name: language === 'ar' ? 'رشات' : 'Sprinkles', icon: '✨' },
    fruits: { name: language === 'ar' ? 'فواكه طازجة' : 'Fresh Fruits', icon: '🍓' },
    chocolate_drip: { name: language === 'ar' ? 'شوكولاتة سائلة' : 'Chocolate Drip', icon: '🍫' },
    gold_leaf: { name: language === 'ar' ? 'ورق ذهبي' : 'Gold Leaf', icon: '✨' },
    macarons: { name: language === 'ar' ? 'ماكرون' : 'Macarons', icon: '🍪' },
  };

  const cakeTypeLabels: Record<string, string> = {
    birthday: language === 'ar' ? 'كيك عيد ميلاد' : 'Birthday Cake',
    wedding: language === 'ar' ? 'كيك زفاف' : 'Wedding Cake',
    graduation: language === 'ar' ? 'كيك تخرج' : 'Graduation Cake',
    baby: language === 'ar' ? 'كيك مولود' : 'Baby Shower Cake',
    anniversary: language === 'ar' ? 'كيك ذكرى سنوية' : 'Anniversary Cake',
    custom: language === 'ar' ? 'تصميم خاص' : 'Custom Design',
  };

  const getCakeImage = () => {
    if (!selectedCake) return null;
    return cakeImages[selectedCake]?.[selectedSize] || cakeImages[selectedCake]?.medium;
  };

  const sizeScales: Record<string, string> = {
    small: 'w-48 h-48',
    medium: 'w-56 h-56',
    large: 'w-64 h-64',
    xlarge: 'w-72 h-72',
  };

  if (!selectedCake) {
    return (
      <Card className="border-border/50 h-full">
        <CardHeader>
          <CardTitle className="text-lg">
            {language === 'ar' ? 'معاينة الكيك' : 'Cake Preview'}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-center h-64">
          <div className="text-center text-muted-foreground">
            <span className="text-6xl mb-4 block">🎂</span>
            <p>{language === 'ar' ? 'اختر نوع الكيك لعرض المعاينة' : 'Select a cake type to see preview'}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border/50 h-full sticky top-4">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center justify-between">
          {language === 'ar' ? 'معاينة الكيك' : 'Cake Preview'}
          <Badge variant="secondary" className="text-xs">
            {language === 'ar' ? 'معاينة مباشرة' : 'Live Preview'}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Cake Image Preview */}
        <div className="relative flex justify-center items-center bg-gradient-to-b from-secondary/20 to-secondary/40 rounded-xl p-6 min-h-[280px]">
          <div className={`relative ${sizeScales[selectedSize]} transition-all duration-300`}>
            <img
              src={getCakeImage() || ''}
              alt="Cake Preview"
              className="w-full h-full object-cover rounded-full shadow-2xl border-4 border-white"
            />
            
            {/* Uploaded Image Overlay */}
            {uploadedImage && (
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-lg">
                <img src={uploadedImage} alt="Custom" className="w-full h-full object-cover" />
              </div>
            )}

            {/* Cake Text */}
            {cakeText && (
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/90 px-3 py-1 rounded-lg shadow-md">
                <p className="text-sm font-bold text-primary text-center whitespace-nowrap">{cakeText}</p>
              </div>
            )}

            {/* Flavor indicator */}
            <div className={`absolute -bottom-2 -right-2 w-8 h-8 rounded-full border-2 ${flavorColors[selectedFlavor]} shadow-md`}></div>
          </div>
        </div>

        {/* Preview Details */}
        <div className="space-y-3 pt-2 border-t border-border">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">{language === 'ar' ? 'النوع:' : 'Type:'}</span>
            <Badge variant="outline" className="text-xs">{cakeTypeLabels[selectedCake]}</Badge>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">{language === 'ar' ? 'الحجم:' : 'Size:'}</span>
            <Badge variant="outline" className="text-xs">{sizeLabels[selectedSize]}</Badge>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">{language === 'ar' ? 'النكهة:' : 'Flavor:'}</span>
            <div className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded-full ${flavorColors[selectedFlavor]}`}></div>
              <Badge variant="outline" className="text-xs">{flavorLabels[selectedFlavor]}</Badge>
            </div>
          </div>

          {selectedDecorations.length > 0 && (
            <div>
              <span className="text-sm text-muted-foreground block mb-2">
                {language === 'ar' ? 'الزينة:' : 'Decorations:'}
              </span>
              <div className="flex flex-wrap gap-1">
                {selectedDecorations.map((dec) => (
                  <Badge key={dec} variant="secondary" className="text-xs">
                    {decorationLabels[dec]?.icon} {decorationLabels[dec]?.name}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {cakeText && (
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">{language === 'ar' ? 'النص:' : 'Text:'}</span>
              <span className="text-sm font-medium text-foreground truncate max-w-[150px]">"{cakeText}"</span>
            </div>
          )}

          {uploadedImage && (
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">{language === 'ar' ? 'صورة مخصصة:' : 'Custom Photo:'}</span>
              <Badge variant="default" className="text-xs bg-green-500">✓ {language === 'ar' ? 'تم الإضافة' : 'Added'}</Badge>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default CakePreviewSection;
