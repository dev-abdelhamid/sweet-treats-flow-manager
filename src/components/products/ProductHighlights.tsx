import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Award, Shield, Clock, Truck, Leaf, Heart,
  Star, Users, CheckCircle, Sparkles
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface ProductHighlightsProps {
  category?: string;
}

const ProductHighlights: React.FC<ProductHighlightsProps> = ({ category }) => {
  const { language } = useLanguage();

  const highlights = language === 'ar' ? [
    { icon: Leaf, label: 'مكونات طبيعية 100%', color: 'text-green-500' },
    { icon: Shield, label: 'جودة مضمونة', color: 'text-blue-500' },
    { icon: Clock, label: 'تحضير طازج يومياً', color: 'text-orange-500' },
    { icon: Heart, label: 'صنع بحب واهتمام', color: 'text-red-500' },
  ] : [
    { icon: Leaf, label: '100% Natural Ingredients', color: 'text-green-500' },
    { icon: Shield, label: 'Guaranteed Quality', color: 'text-blue-500' },
    { icon: Clock, label: 'Fresh Daily', color: 'text-orange-500' },
    { icon: Heart, label: 'Made with Love', color: 'text-red-500' },
  ];

  const stats = language === 'ar' ? [
    { value: '50+', label: 'سنة خبرة' },
    { value: '1M+', label: 'عميل سعيد' },
    { value: '500+', label: 'منتج مميز' },
    { value: '15+', label: 'فرع بالمملكة' },
  ] : [
    { value: '50+', label: 'Years Experience' },
    { value: '1M+', label: 'Happy Customers' },
    { value: '500+', label: 'Unique Products' },
    { value: '15+', label: 'Branches in KSA' },
  ];

  return (
    <div className="space-y-6">
      {/* Highlights */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {highlights.map((item, index) => (
          <Card key={index} className="border-border/50 hover:border-primary/30 transition-colors">
            <CardContent className="p-4 flex items-center gap-3">
              <div className={`p-2 rounded-lg bg-secondary/50 ${item.color}`}>
                <item.icon className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium text-foreground">{item.label}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Stats */}
      <Card className="border-primary/20 bg-gradient-to-r from-primary/5 to-accent/5">
        <CardContent className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Trust Badges */}
      <div className="flex flex-wrap justify-center gap-3">
        <Badge variant="outline" className="gap-1 py-2 px-4">
          <Award className="w-4 h-4 text-yellow-500" />
          {language === 'ar' ? 'الأفضل في السعودية' : 'Best in Saudi Arabia'}
        </Badge>
        <Badge variant="outline" className="gap-1 py-2 px-4">
          <CheckCircle className="w-4 h-4 text-green-500" />
          {language === 'ar' ? 'شهادة HACCP' : 'HACCP Certified'}
        </Badge>
        <Badge variant="outline" className="gap-1 py-2 px-4">
          <Star className="w-4 h-4 text-yellow-500" />
          {language === 'ar' ? 'تقييم 4.9/5' : '4.9/5 Rating'}
        </Badge>
        <Badge variant="outline" className="gap-1 py-2 px-4">
          <Users className="w-4 h-4 text-blue-500" />
          {language === 'ar' ? '+1 مليون عميل' : '1M+ Customers'}
        </Badge>
      </div>
    </div>
  );
};

export default ProductHighlights;
