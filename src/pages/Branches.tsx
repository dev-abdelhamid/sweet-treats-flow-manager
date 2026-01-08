import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Phone, Clock, Star, Eye, Navigation, Package } from 'lucide-react';
import { branchService, productService } from '@/utils/localStorage';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import NearbyBranchesSection from '@/components/branches/NearbyBranchesSection';
import BranchOffersSection from '@/components/branches/BranchOffersSection';
import RegionsMapSection from '@/components/branches/RegionsMapSection';
import BranchFeaturesSection from '@/components/branches/BranchFeaturesSection';
import DeliveryZonesSection from '@/components/branches/DeliveryZonesSection';
import BranchesMap from '@/components/branches/BranchesMap';

// 15 branches data
const branchesData = [
  { id: 'b1', name: 'الفرع الرئيسي - الرياض', nameEn: 'Main Branch - Riyadh', location: 'شارع الملك فهد، حي النخيل', locationEn: 'King Fahd Road, Al Nakheel', phone: '011-234-5678', lat: 24.7136, lng: 46.6753, isMain: true },
  { id: 'b2', name: 'فرع جدة - الحمراء', nameEn: 'Jeddah - Al Hamra', location: 'حي الحمراء، شارع التحلية', locationEn: 'Al Hamra District, Tahlia St', phone: '012-345-6789', lat: 21.5433, lng: 39.1728 },
  { id: 'b3', name: 'فرع الدمام', nameEn: 'Dammam Branch', location: 'حي الشاطئ، شارع الخليج', locationEn: 'Al Shatea, Gulf Road', phone: '013-456-7890', lat: 26.4207, lng: 50.0888 },
  { id: 'b4', name: 'فرع مكة المكرمة', nameEn: 'Makkah Branch', location: 'حي العزيزية، شارع المسجد الحرام', locationEn: 'Al Aziziyah, Haram Road', phone: '012-567-8901', lat: 21.3891, lng: 39.8579 },
  { id: 'b5', name: 'فرع المدينة المنورة', nameEn: 'Madinah Branch', location: 'حي العنبرية، شارع السلام', locationEn: 'Al Anbariyah, Salam Road', phone: '014-678-9012', lat: 24.4672, lng: 39.6024 },
  { id: 'b6', name: 'فرع الخبر', nameEn: 'Khobar Branch', location: 'حي الراكة، شارع الأمير تركي', locationEn: 'Al Rakah, Prince Turki St', phone: '013-789-0123', lat: 26.2172, lng: 50.1971 },
  { id: 'b7', name: 'فرع الطائف', nameEn: 'Taif Branch', location: 'حي الشهداء، شارع الملك خالد', locationEn: 'Al Shuhada, King Khalid St', phone: '012-890-1234', lat: 21.2854, lng: 40.4150 },
  { id: 'b8', name: 'فرع أبها', nameEn: 'Abha Branch', location: 'حي المفتاحة، شارع الملك عبدالعزيز', locationEn: 'Al Miftaha, King Abdulaziz St', phone: '017-901-2345', lat: 18.2164, lng: 42.5053 },
  { id: 'b9', name: 'فرع تبوك', nameEn: 'Tabuk Branch', location: 'حي المروج، شارع الأمير فهد', locationEn: 'Al Muruj, Prince Fahd St', phone: '014-012-3456', lat: 28.3838, lng: 36.5550 },
  { id: 'b10', name: 'فرع بريدة', nameEn: 'Buraidah Branch', location: 'حي الفايزية، شارع الملك عبدالله', locationEn: 'Al Faiziyah, King Abdullah St', phone: '016-123-4567', lat: 26.3260, lng: 43.9750 },
  { id: 'b11', name: 'فرع حائل', nameEn: 'Hail Branch', location: 'حي الخزامى، شارع الملك سلمان', locationEn: 'Al Khuzama, King Salman St', phone: '016-234-5678', lat: 27.5114, lng: 41.7208 },
  { id: 'b12', name: 'فرع نجران', nameEn: 'Najran Branch', location: 'حي الفهد، شارع الأمير سلطان', locationEn: 'Al Fahd, Prince Sultan St', phone: '017-345-6789', lat: 17.4933, lng: 44.1277 },
  { id: 'b13', name: 'فرع جازان', nameEn: 'Jazan Branch', location: 'حي الشاطئ، شارع الكورنيش', locationEn: 'Al Shatea, Corniche Road', phone: '017-456-7890', lat: 16.8892, lng: 42.5511 },
  { id: 'b14', name: 'فرع الأحساء', nameEn: 'Al Ahsa Branch', location: 'حي المبرز، شارع الملك فيصل', locationEn: 'Al Mubarraz, King Faisal St', phone: '013-567-8901', lat: 25.3830, lng: 49.5866 },
  { id: 'b15', name: 'فرع ينبع', nameEn: 'Yanbu Branch', location: 'حي الميناء، شارع الأمير عبدالمجيد', locationEn: 'Al Mina, Prince Abdulmajid St', phone: '014-678-9012', lat: 24.0895, lng: 38.0618 },
];

const Branches = () => {
  const { t, language, dir } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBranch, setSelectedBranch] = useState<string | null>(null);

  const filteredBranches = branchesData.filter(branch => {
    const name = language === 'ar' ? branch.name : branch.nameEn;
    const location = language === 'ar' ? branch.location : branch.locationEn;
    return name.toLowerCase().includes(searchTerm.toLowerCase()) || 
           location.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const products = productService.getAll();

  return (
    <>
      <Helmet>
        <title>{language === 'ar' ? 'فروعنا | الجودية للحلويات - 15 فرع في المملكة' : 'Our Branches | Al-Joudia Sweets - 15 Branches in KSA'}</title>
        <meta name="description" content={language === 'ar' ? 
          'اعثر على أقرب فرع للجودية. 15 فرعاً في جميع مناطق المملكة. الرياض، جدة، الدمام، مكة، والمزيد.' :
          'Find the nearest Al-Joudia branch. 15 branches across all regions of the Kingdom. Riyadh, Jeddah, Dammam, Makkah, and more.'
        } />
      </Helmet>
      <div className="min-h-screen bg-background" dir={dir}>
        <Navbar />
        
        {/* Hero */}
        <div className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-2xl md:text-4xl font-bold text-foreground mb-3">{t('branchesTitle')}</h1>
            <p className="text-sm md:text-base text-muted-foreground mb-6 max-w-2xl mx-auto">{t('branchesDesc')}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button size="sm" className="text-sm">
                <Navigation className="w-4 h-4 ml-2" />
                {t('nearestBranch')}
              </Button>
              <Button size="sm" variant="outline" className="text-sm">
                <Phone className="w-4 h-4 ml-2" />
                {t('callUs')}
              </Button>
            </div>
          </div>
        </div>

      {/* Interactive Branches Map */}
      <BranchesMap />

      {/* Nearby Branches */}
      <NearbyBranchesSection />

      {/* Branch Offers */}
      <BranchOffersSection />

      {/* Branch Features */}
      <BranchFeaturesSection />

      {/* Delivery Zones */}
      <DeliveryZonesSection />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {/* Search */}
        <Card className="p-4 mb-6 border-border/50">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder={t('searchBranch')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-9 text-sm"
              />
            </div>
            <Button size="sm">{t('search')}</Button>
          </div>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <Card className="p-3 text-center bg-primary/5 border-primary/20">
            <div className="text-xl font-bold text-primary">{branchesData.length}</div>
            <div className="text-xs text-muted-foreground">{t('branchesInKSA')}</div>
          </Card>
          <Card className="p-3 text-center bg-green-500/5 border-green-500/20">
            <div className="text-xl font-bold text-green-600">24/7</div>
            <div className="text-xs text-muted-foreground">{t('customerService')}</div>
          </Card>
          <Card className="p-3 text-center bg-amber-500/5 border-amber-500/20">
            <div className="text-xl font-bold text-amber-600">98%</div>
            <div className="text-xs text-muted-foreground">{t('customerSatisfaction')}</div>
          </Card>
          <Card className="p-3 text-center bg-blue-500/5 border-blue-500/20">
            <div className="text-xl font-bold text-blue-600">500+</div>
            <div className="text-xs text-muted-foreground">{t('sweetTypes')}</div>
          </Card>
        </div>

        {/* Branches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredBranches.map((branch) => (
            <Card key={branch.id} className={`overflow-hidden hover:shadow-lg transition-all border-border/50 ${branch.isMain ? 'ring-2 ring-primary/30' : ''}`}>
              <div className="aspect-[16/9] overflow-hidden relative bg-secondary/20">
                <img
                  src={`https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=500&h=300&fit=crop&q=${80}`}
                  alt={language === 'ar' ? branch.name : branch.nameEn}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                {branch.isMain && (
                  <Badge className="absolute top-2 left-2 text-xs bg-primary border-0">
                    {language === 'ar' ? 'الفرع الرئيسي' : 'Main Branch'}
                  </Badge>
                )}
                <Badge className="absolute top-2 right-2 text-xs bg-green-500/90 border-0">
                  {t('openNow')}
                </Badge>
                <div className="absolute bottom-2 left-2 flex items-center gap-1 text-white">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span className="text-xs">4.8</span>
                </div>
              </div>
              
              <CardContent className="p-4">
                <h3 className="font-semibold text-foreground text-sm mb-2">
                  {language === 'ar' ? branch.name : branch.nameEn}
                </h3>
                <div className="space-y-1.5 mb-3">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-3 h-3 text-primary flex-shrink-0" />
                    <span className="text-xs line-clamp-1">{language === 'ar' ? branch.location : branch.locationEn}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="w-3 h-3 text-primary flex-shrink-0" />
                    <span className="text-xs">{branch.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-3 h-3 text-primary flex-shrink-0" />
                    <span className="text-xs">{language === 'ar' ? 'السبت-الخميس: 9ص-11م' : 'Sat-Thu: 9AM-11PM'}</span>
                  </div>
                </div>

                {/* Available Products Preview */}
                <div className="mb-3">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                    <Package className="w-3 h-3" />
                    <span>{t('branchInventory')}: {Math.floor(Math.random() * 50) + 30}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Link to={`/branches/${branch.id}`} className="flex-1">
                    <Button size="sm" className="w-full text-xs">
                      <Eye className="w-3 h-3 ml-1" />
                      {t('viewDetails')}
                    </Button>
                  </Link>
                  <Button size="sm" variant="outline" className="px-2">
                    <Phone className="w-3 h-3" />
                  </Button>
                </div>

                {/* Inventory Drawer */}
                {selectedBranch === branch.id && (
                  <div className="mt-3 pt-3 border-t border-border">
                    <h4 className="text-xs font-medium mb-2">{t('branchInventory')}</h4>
                    <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto">
                      {products.slice(0, 6).map(product => (
                        <div key={product.id} className="flex items-center gap-1.5 p-1.5 bg-secondary/30 rounded text-xs">
                          <div className="w-6 h-6 bg-secondary rounded overflow-hidden flex-shrink-0">
                            <img src={product.image || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=50'} alt="" className="w-full h-full object-cover" />
                          </div>
                          <div className="min-w-0">
                            <div className="truncate text-foreground">{product.name}</div>
                            <div className="text-muted-foreground">{Math.floor(Math.random() * 50) + 5}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredBranches.length === 0 && (
          <div className="text-center py-12">
            <div className="text-4xl mb-3">🏪</div>
            <h3 className="text-lg font-semibold text-foreground mb-1">{t('noResults')}</h3>
            <p className="text-muted-foreground text-sm mb-4">{t('tryOther')}</p>
            <Button onClick={() => setSearchTerm('')} size="sm">{t('showAll')}</Button>
          </div>
        )}

        {/* CTA */}
        <Card className="p-6 mt-8 text-center bg-primary/5 border-primary/20">
          <h2 className="text-lg font-bold text-foreground mb-2">{t('notFound')}</h2>
          <p className="text-sm text-muted-foreground mb-4">{t('notFoundDesc')}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button size="sm">{t('suggestLocation')}</Button>
            <Button size="sm" variant="outline">{t('deliveryService')}</Button>
          </div>
        </Card>
        </div>
        
        <Footer />
      </div>
    </>
  );
};

export default Branches;
