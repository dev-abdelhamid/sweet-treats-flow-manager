import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Phone, Clock, Star, Eye, Navigation, Package } from 'lucide-react';
import { productService } from '@/utils/localStorage';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import NearbyBranchesSection from '@/components/branches/NearbyBranchesSection';
import BranchOffersSection from '@/components/branches/BranchOffersSection';
import BranchFeaturesSection from '@/components/branches/BranchFeaturesSection';
import DeliveryZonesSection from '@/components/branches/DeliveryZonesSection';
import { realBranches } from '@/data/realBranches';

const Branches = () => {
  const { t, language, dir } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBranch, setSelectedBranch] = useState<string | null>(null);

  const filteredBranches = realBranches.filter(branch => {
    const name = language === 'ar' ? branch.name : branch.nameEn;
    const city = language === 'ar' ? branch.city : branch.cityEn;
    return name.toLowerCase().includes(searchTerm.toLowerCase()) || 
           city.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const products = productService.getAll();

  const openInGoogleMaps = (lat: number, lng: number) => {
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`, '_blank');
  };

  return (
    <>
      <Helmet>
        <title>{language === 'ar' ? 'فروعنا | الجودية للحلويات - 4 فروع في القصيم' : 'Our Branches | Al-Joudia Sweets - 4 Branches in Qassim'}</title>
        <meta name="description" content={language === 'ar' ? 
          'اعثر على أقرب فرع للجودية. 4 فروع في منطقة القصيم. الاسياح، الخبراء، القوارة، بريدة.' :
          'Find the nearest Al-Joudia branch. 4 branches in Qassim region. Alassiyah, Al Khabra, Al Qawara, Buraydah.'
        } />
      </Helmet>
      <div className="min-h-screen bg-background" dir={dir}>
        <Navbar />
        
        {/* Hero */}
        <div className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-2xl md:text-4xl font-bold text-foreground mb-3">{t('branchesTitle')}</h1>
            <p className="text-sm md:text-base text-muted-foreground mb-6 max-w-2xl mx-auto">
              {language === 'ar' 
                ? 'اعثر على أقرب فرع للجودية في منطقة القصيم. 4 فروع تخدمك بأفضل الحلويات'
                : 'Find the nearest Al-Joudia branch in Qassim region. 4 branches serving you with the best sweets'
              }
            </p>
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

        {/* Interactive Map */}
        <section className="py-8 bg-secondary/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold text-foreground text-center mb-6">
              {language === 'ar' ? 'فروعنا على الخريطة' : 'Our Branches on Map'}
            </h2>
            <Card className="overflow-hidden border-border/50">
              <div className="aspect-video relative">
                <iframe
                  src="https://www.google.com/maps?q=26.3260,43.9750&z=8&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                ></iframe>
              </div>
            </Card>
          </div>
        </section>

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
              <div className="text-xl font-bold text-primary">{realBranches.length}</div>
              <div className="text-xs text-muted-foreground">{language === 'ar' ? 'فرع في القصيم' : 'Branches in Qassim'}</div>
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredBranches.map((branch) => (
              <Card key={branch.id} className={`overflow-hidden hover:shadow-lg transition-all border-border/50 ${branch.isMain ? 'ring-2 ring-primary/30' : ''}`}>
                <div className="aspect-video overflow-hidden relative bg-secondary/20">
                  <img
                    src={branch.image}
                    alt={language === 'ar' ? branch.name : branch.nameEn}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  {branch.isMain && (
                    <Badge className="absolute top-2 left-2 text-xs bg-primary border-0">
                      {language === 'ar' ? 'الفرع الرئيسي' : 'Main Branch'}
                    </Badge>
                  )}
                  <Badge className={`absolute top-2 right-2 text-xs ${branch.isActive ? 'bg-green-500/90' : 'bg-red-500/90'} border-0`}>
                    {branch.isActive ? t('openNow') : (language === 'ar' ? 'مغلق' : 'Closed')}
                  </Badge>
                  <div className="absolute bottom-2 left-2 flex items-center gap-1 text-white">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span className="text-xs font-medium">{branch.rating}</span>
                    <span className="text-xs text-white/70">({branch.reviews})</span>
                  </div>
                </div>
                
                <CardContent className="p-4">
                  <h3 className="font-semibold text-foreground text-lg mb-2">
                    {language === 'ar' ? branch.name : branch.nameEn}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {language === 'ar' ? branch.description : branch.descriptionEn}
                  </p>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-sm">{language === 'ar' ? `${branch.city} - ${branch.address}` : `${branch.cityEn} - ${branch.addressEn}`}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-sm" dir="ltr">{branch.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-xs">{language === 'ar' ? branch.workingHours.weekdays : branch.workingHours.weekdaysEn}</span>
                    </div>
                  </div>

                  {/* Facilities */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {(language === 'ar' ? branch.facilities : branch.facilitiesEn).slice(0, 3).map((facility, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {facility}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <Link to={`/branches/${branch.id}`} className="flex-1">
                      <Button size="sm" className="w-full text-xs">
                        <Eye className="w-3 h-3 ml-1" />
                        {t('viewDetails')}
                      </Button>
                    </Link>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="px-3"
                      onClick={() => openInGoogleMaps(branch.lat, branch.lng)}
                    >
                      <Navigation className="w-3 h-3" />
                    </Button>
                    <Button size="sm" variant="outline" className="px-3" asChild>
                      <a href={`tel:${branch.phone}`}>
                        <Phone className="w-3 h-3" />
                      </a>
                    </Button>
                  </div>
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
