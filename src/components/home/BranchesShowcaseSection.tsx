import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Star, Clock, Phone, ChevronRight, ChevronLeft, Navigation, Package } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';

const BranchesShowcaseSection = () => {
  const { language } = useLanguage();
  const Arrow = language === 'ar' ? ChevronLeft : ChevronRight;

  const featuredBranches = [
    {
      id: 'b1',
      name: language === 'ar' ? 'الفرع الرئيسي - الرياض' : 'Main Branch - Riyadh',
      address: language === 'ar' ? 'شارع الملك فهد، حي النخيل' : 'King Fahd Road, Al Nakheel',
      image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=600&h=400&fit=crop',
      rating: 4.9,
      reviews: 324,
      isMain: true,
      products: 150,
      phone: '011-234-5678',
      hours: language === 'ar' ? '8ص - 11م' : '8AM - 11PM'
    },
    {
      id: 'b2',
      name: language === 'ar' ? 'فرع جدة - الحمراء' : 'Jeddah - Al Hamra',
      address: language === 'ar' ? 'حي الحمراء، شارع التحلية' : 'Al Hamra, Tahlia Street',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop',
      rating: 4.8,
      reviews: 256,
      isMain: false,
      products: 120,
      phone: '012-345-6789',
      hours: language === 'ar' ? '9ص - 11م' : '9AM - 11PM'
    },
    {
      id: 'b3',
      name: language === 'ar' ? 'فرع الدمام' : 'Dammam Branch',
      address: language === 'ar' ? 'حي الشاطئ، شارع الخليج' : 'Al Shatea, Gulf Road',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop',
      rating: 4.7,
      reviews: 198,
      isMain: false,
      products: 100,
      phone: '013-456-7890',
      hours: language === 'ar' ? '9ص - 10م' : '9AM - 10PM'
    },
  ];

  return (
    <section className="py-16 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <Badge className="mb-3 bg-blue-100 text-blue-700 border-blue-200">
              <MapPin className="w-3 h-3 ml-1" />
              {language === 'ar' ? 'فروعنا المميزة' : 'Featured Branches'}
            </Badge>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              {language === 'ar' ? 'زرنا في أي وقت' : 'Visit Us Anytime'}
            </h2>
            <p className="text-muted-foreground text-sm">
              {language === 'ar' ? 'اختر أقرب فرع واستمتع بتجربة فريدة' : 'Choose the nearest branch and enjoy a unique experience'}
            </p>
          </div>
          <Link to="/branches">
            <Button variant="outline" className="gap-2">
              {language === 'ar' ? 'جميع الفروع' : 'All Branches'}
              <Arrow className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featuredBranches.map((branch) => (
            <Link key={branch.id} to={`/branches/${branch.id}`}>
              <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300 border-border/50 hover:border-primary/30 h-full">
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={branch.image} 
                    alt={branch.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  
                  {/* Badges */}
                  <div className="absolute top-3 start-3 flex flex-wrap gap-2">
                    {branch.isMain && (
                      <Badge className="bg-primary text-primary-foreground text-xs">
                        {language === 'ar' ? 'الرئيسي' : 'Main'}
                      </Badge>
                    )}
                    <Badge className="bg-green-500 text-white text-xs">
                      {language === 'ar' ? 'مفتوح الآن' : 'Open Now'}
                    </Badge>
                  </div>

                  {/* Rating */}
                  <div className="absolute top-3 end-3 flex items-center gap-1 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span className="text-white text-xs font-medium">{branch.rating}</span>
                  </div>

                  {/* Branch Name */}
                  <div className="absolute bottom-3 start-3 end-3">
                    <h3 className="text-white font-bold text-lg mb-1">{branch.name}</h3>
                    <div className="flex items-center gap-1 text-white/80 text-sm">
                      <MapPin className="w-3 h-3" />
                      {branch.address}
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-4">
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    <div className="text-center p-2 bg-secondary/50 rounded-lg">
                      <Package className="w-4 h-4 text-primary mx-auto mb-1" />
                      <div className="text-xs font-medium text-foreground">{branch.products}</div>
                      <div className="text-xs text-muted-foreground">{language === 'ar' ? 'منتج' : 'Products'}</div>
                    </div>
                    <div className="text-center p-2 bg-secondary/50 rounded-lg">
                      <Star className="w-4 h-4 text-amber-500 mx-auto mb-1" />
                      <div className="text-xs font-medium text-foreground">{branch.reviews}</div>
                      <div className="text-xs text-muted-foreground">{language === 'ar' ? 'تقييم' : 'Reviews'}</div>
                    </div>
                    <div className="text-center p-2 bg-secondary/50 rounded-lg">
                      <Clock className="w-4 h-4 text-green-500 mx-auto mb-1" />
                      <div className="text-xs font-medium text-foreground">{branch.hours}</div>
                      <div className="text-xs text-muted-foreground">{language === 'ar' ? 'ساعات' : 'Hours'}</div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button className="flex-1 text-xs gap-1">
                      <Navigation className="w-3 h-3" />
                      {language === 'ar' ? 'الاتجاهات' : 'Directions'}
                    </Button>
                    <Button variant="outline" size="icon" className="flex-shrink-0">
                      <Phone className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BranchesShowcaseSection;