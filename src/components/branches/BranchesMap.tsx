import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Clock, Navigation, ExternalLink } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';

interface Branch {
  id: string;
  name: string;
  nameEn: string;
  address: string;
  city: string;
  phone: string;
  lat: number;
  lng: number;
}

const BranchesMap = () => {
  const { language, t } = useLanguage();
  const [selectedBranch, setSelectedBranch] = useState<string | null>(null);

  const branches: Branch[] = [
    { id: '1', name: 'الاسياح', nameEn: 'Alassiyah', address: 'خصيبة', city: 'الاسياح', phone: '0551173350', lat: 25.5066, lng: 44.3311 },
    { id: '2', name: 'رياض الخبراء', nameEn: 'Alkabra', address: 'النهضة', city: 'الخبراء', phone: '0559798101', lat: 25.7333, lng: 43.6333 },
    { id: '3', name: 'القوارة', nameEn: 'AlQawara', address: 'القوارة مول', city: 'القوارة', phone: '0550495255', lat: 26.1000, lng: 43.7833 },
    { id: '4', name: 'المبيعات', nameEn: 'Sales', address: 'بريدة', city: 'بريدة', phone: '0553810099', lat: 26.3260, lng: 43.9750 },
    { id: '5', name: 'بريدة الرئيسي', nameEn: 'Buraidah Main', address: 'طريق الملك عبدالعزيز', city: 'بريدة', phone: '0163810099', lat: 26.3489, lng: 43.9667 },
    { id: '6', name: 'عنيزة', nameEn: 'Unaizah', address: 'شارع الملك فهد', city: 'عنيزة', phone: '0163640099', lat: 26.0841, lng: 43.9938 },
    { id: '7', name: 'الرس', nameEn: 'Ar Rass', address: 'طريق الملك فيصل', city: 'الرس', phone: '0163330099', lat: 25.8700, lng: 43.5000 },
    { id: '8', name: 'البكيرية', nameEn: 'Al Bukayriyah', address: 'شارع الأمير سلطان', city: 'البكيرية', phone: '0163500099', lat: 26.1333, lng: 43.6500 },
    { id: '9', name: 'الزلفي', nameEn: 'Az Zulfi', address: 'شارع الملك عبدالله', city: 'الزلفي', phone: '0164220099', lat: 26.2667, lng: 44.8333 },
    { id: '10', name: 'المجمعة', nameEn: 'Al Majmaah', address: 'طريق الملك فهد', city: 'المجمعة', phone: '0164320099', lat: 25.9000, lng: 45.3500 },
    { id: '11', name: 'شقراء', nameEn: 'Shaqra', address: 'شارع الملك فيصل', city: 'شقراء', phone: '0164220099', lat: 25.2500, lng: 45.2500 },
    { id: '12', name: 'الدوادمي', nameEn: 'Ad Dawadimi', address: 'شارع الملك عبدالعزيز', city: 'الدوادمي', phone: '0164410099', lat: 24.5000, lng: 44.4000 },
  ];

  const selected = branches.find(b => b.id === selectedBranch);

  const openInGoogleMaps = (branch: Branch) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${branch.lat},${branch.lng}`;
    window.open(url, '_blank');
  };

  return (
    <section className="py-16 bg-gradient-to-b from-secondary/10 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            <MapPin className="w-3 h-3 me-1" />
            {language === 'ar' ? 'فروعنا' : 'Our Branches'}
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {language === 'ar' ? '12 فرع في المملكة العربية السعودية' : '12 Branches in Saudi Arabia'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'نغطي منطقة القصيم وما حولها بشبكة واسعة من الفروع لخدمتكم'
              : 'Covering Qassim region and surrounding areas with a wide network of branches'
            }
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Map Area */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden h-[500px]">
              <div className="relative w-full h-full bg-secondary/10">
                {/* Static Map Background with Saudi Arabia */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-orange-50">
                  <svg viewBox="0 0 800 600" className="w-full h-full">
                    {/* Saudi Arabia simplified outline */}
                    <path
                      d="M200,150 L350,100 L500,120 L650,150 L700,250 L680,350 L600,450 L450,500 L300,480 L200,400 L150,300 Z"
                      fill="hsl(var(--primary) / 0.1)"
                      stroke="hsl(var(--primary) / 0.3)"
                      strokeWidth="2"
                    />
                    
                    {/* Qassim Region Highlight */}
                    <ellipse
                      cx="400"
                      cy="250"
                      rx="120"
                      ry="80"
                      fill="hsl(var(--primary) / 0.2)"
                      stroke="hsl(var(--primary))"
                      strokeWidth="2"
                      strokeDasharray="5,5"
                    />
                    <text x="400" y="250" textAnchor="middle" fill="hsl(var(--primary))" fontSize="14" fontWeight="bold">
                      {language === 'ar' ? 'القصيم' : 'Qassim'}
                    </text>

                    {/* Branch Markers */}
                    {branches.map((branch, index) => {
                      // Calculate position within the map (simplified)
                      const x = 300 + (index % 4) * 60 + (Math.random() * 40 - 20);
                      const y = 200 + Math.floor(index / 4) * 80 + (Math.random() * 30 - 15);
                      
                      return (
                        <g key={branch.id} onClick={() => setSelectedBranch(branch.id)} className="cursor-pointer">
                          <circle
                            cx={x}
                            cy={y}
                            r={selectedBranch === branch.id ? 12 : 8}
                            fill={selectedBranch === branch.id ? 'hsl(var(--primary))' : 'hsl(var(--primary) / 0.7)'}
                            stroke="white"
                            strokeWidth="2"
                            className="transition-all duration-200 hover:r-12"
                          />
                          {selectedBranch === branch.id && (
                            <>
                              <circle cx={x} cy={y} r="18" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" opacity="0.5">
                                <animate attributeName="r" values="12;24;12" dur="1.5s" repeatCount="indefinite" />
                                <animate attributeName="opacity" values="0.5;0;0.5" dur="1.5s" repeatCount="indefinite" />
                              </circle>
                              <text x={x} y={y - 20} textAnchor="middle" fill="hsl(var(--foreground))" fontSize="11" fontWeight="bold">
                                {language === 'ar' ? branch.name : branch.nameEn}
                              </text>
                            </>
                          )}
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Legend */}
                <div className="absolute bottom-4 start-4 bg-background/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-3 h-3 rounded-full bg-primary"></div>
                    <span>{language === 'ar' ? 'موقع فرع' : 'Branch Location'}</span>
                  </div>
                </div>

                {/* Branch Info Popup */}
                {selected && (
                  <div className="absolute top-4 end-4 bg-background/95 backdrop-blur-sm rounded-xl p-4 shadow-xl max-w-xs animate-in slide-in-from-right">
                    <h3 className="font-bold text-lg mb-2">
                      {language === 'ar' ? selected.name : selected.nameEn}
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        <span>{selected.address}، {selected.city}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Phone className="w-4 h-4" />
                        <span dir="ltr">{selected.phone}</span>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button size="sm" className="flex-1 gap-1" onClick={() => openInGoogleMaps(selected)}>
                        <Navigation className="w-4 h-4" />
                        {language === 'ar' ? 'الاتجاهات' : 'Directions'}
                      </Button>
                      <Link to={`/branches/${selected.id}`}>
                        <Button size="sm" variant="outline" className="gap-1">
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Branch List */}
          <div className="space-y-3 max-h-[500px] overflow-y-auto pe-2">
            {branches.map((branch) => (
              <Card
                key={branch.id}
                className={`cursor-pointer transition-all duration-200 ${
                  selectedBranch === branch.id
                    ? 'ring-2 ring-primary shadow-lg bg-primary/5'
                    : 'hover:shadow-md hover:border-primary/30'
                }`}
                onClick={() => setSelectedBranch(branch.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {language === 'ar' ? branch.name : branch.nameEn}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {branch.address}، {branch.city}
                      </p>
                      <p className="text-sm text-primary mt-2 flex items-center gap-1" dir="ltr">
                        <Phone className="w-3 h-3" />
                        {branch.phone}
                      </p>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      <Clock className="w-3 h-3 me-1" />
                      {language === 'ar' ? 'مفتوح' : 'Open'}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BranchesMap;
