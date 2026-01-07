import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Info, Leaf, AlertTriangle, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface NutritionInfoProps {
  productCategory?: string;
}

const NutritionInfo: React.FC<NutritionInfoProps> = ({ productCategory }) => {
  const { language } = useLanguage();

  // معلومات عامة بدون تسريب الوصفة
  const generalInfo = language === 'ar' ? {
    ingredients: [
      'دقيق فاخر',
      'سكر طبيعي',
      'زبدة نقية',
      'بيض طازج',
      'فانيليا طبيعية',
      'مكونات طبيعية أخرى',
    ],
    allergens: ['قد يحتوي على الجلوتين', 'منتجات الألبان', 'البيض'],
    storage: 'يحفظ في الثلاجة بين 2-6 درجات مئوية',
    shelfLife: '3-5 أيام في الثلاجة',
    servingSize: 'قطعة واحدة (حوالي 100 جرام)',
  } : {
    ingredients: [
      'Premium Flour',
      'Natural Sugar',
      'Pure Butter',
      'Fresh Eggs',
      'Natural Vanilla',
      'Other Natural Ingredients',
    ],
    allergens: ['May Contain Gluten', 'Dairy Products', 'Eggs'],
    storage: 'Keep refrigerated between 2-6°C',
    shelfLife: '3-5 days refrigerated',
    servingSize: 'One piece (approximately 100g)',
  };

  const nutritionFacts = [
    { label: language === 'ar' ? 'السعرات الحرارية' : 'Calories', value: '~350', unit: 'kcal' },
    { label: language === 'ar' ? 'الكربوهيدرات' : 'Carbohydrates', value: '~45', unit: 'g' },
    { label: language === 'ar' ? 'البروتين' : 'Protein', value: '~5', unit: 'g' },
    { label: language === 'ar' ? 'الدهون' : 'Fat', value: '~18', unit: 'g' },
  ];

  const certifications = language === 'ar' ? [
    { icon: CheckCircle, label: 'حلال', color: 'text-green-500' },
    { icon: Leaf, label: 'مكونات طبيعية', color: 'text-green-500' },
    { icon: CheckCircle, label: 'HACCP معتمد', color: 'text-blue-500' },
  ] : [
    { icon: CheckCircle, label: 'Halal', color: 'text-green-500' },
    { icon: Leaf, label: 'Natural Ingredients', color: 'text-green-500' },
    { icon: CheckCircle, label: 'HACCP Certified', color: 'text-blue-500' },
  ];

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Info className="w-5 h-5 text-primary" />
          {language === 'ar' ? 'معلومات المنتج' : 'Product Information'}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Certifications */}
        <div className="flex flex-wrap gap-2">
          {certifications.map((cert, index) => (
            <Badge key={index} variant="outline" className="gap-1 py-2 px-3">
              <cert.icon className={`w-4 h-4 ${cert.color}`} />
              {cert.label}
            </Badge>
          ))}
        </div>

        {/* Ingredients */}
        <div>
          <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
            <Leaf className="w-4 h-4 text-primary" />
            {language === 'ar' ? 'المكونات الرئيسية' : 'Main Ingredients'}
          </h4>
          <div className="flex flex-wrap gap-2">
            {generalInfo.ingredients.map((ingredient, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {ingredient}
              </Badge>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-2 italic">
            {language === 'ar' 
              ? '* الوصفة التفصيلية سر من أسرار الجودية'
              : '* Detailed recipe is Al-Joudia\'s secret'}
          </p>
        </div>

        {/* Nutrition Facts */}
        <div>
          <h4 className="font-medium text-foreground mb-3">
            {language === 'ar' ? 'القيمة الغذائية (تقريبية)' : 'Nutrition Facts (Approximate)'}
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {nutritionFacts.map((fact, index) => (
              <div key={index} className="p-3 bg-secondary/20 rounded-lg text-center">
                <div className="text-lg font-bold text-primary">{fact.value}</div>
                <div className="text-xs text-muted-foreground">{fact.unit}</div>
                <div className="text-xs text-foreground mt-1">{fact.label}</div>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            {language === 'ar' ? `* لكل ${generalInfo.servingSize}` : `* Per ${generalInfo.servingSize}`}
          </p>
        </div>

        {/* Allergens Warning */}
        <div className="p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-lg">
          <h4 className="font-medium text-amber-800 dark:text-amber-200 mb-2 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            {language === 'ar' ? 'تنبيه للحساسية' : 'Allergy Warning'}
          </h4>
          <ul className="space-y-1">
            {generalInfo.allergens.map((allergen, index) => (
              <li key={index} className="text-sm text-amber-700 dark:text-amber-300 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                {allergen}
              </li>
            ))}
          </ul>
        </div>

        {/* Storage Info */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 bg-secondary/20 rounded-lg">
            <div className="text-xs text-muted-foreground mb-1">
              {language === 'ar' ? 'طريقة الحفظ' : 'Storage'}
            </div>
            <div className="text-sm text-foreground">{generalInfo.storage}</div>
          </div>
          <div className="p-3 bg-secondary/20 rounded-lg">
            <div className="text-xs text-muted-foreground mb-1">
              {language === 'ar' ? 'مدة الصلاحية' : 'Shelf Life'}
            </div>
            <div className="text-sm text-foreground">{generalInfo.shelfLife}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default NutritionInfo;
