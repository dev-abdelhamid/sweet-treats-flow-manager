import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { MapPin, Phone, ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { branchService } from '@/utils/localStorage';
import { useLanguage } from '@/contexts/LanguageContext';

const BranchesPreview = () => {
  const { t, language } = useLanguage();
  const branches = branchService.getAll().slice(0, 3);
  const Arrow = language === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section className="py-16 md:py-20 bg-secondary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              {t('ourBranches')}
            </h2>
            <p className="text-sm text-muted-foreground">
              {t('branchesDesc')}
            </p>
          </div>
          <Link to="/branches">
            <Button variant="outline" size="sm" className="text-sm">
              {t('viewMore')}
              <Arrow className={`h-4 w-4 ${language === 'ar' ? 'mr-2' : 'ml-2'}`} />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {branches.map((branch, index) => (
            <Card key={branch.id} className="overflow-hidden group hover:shadow-lg transition-all duration-300 border-border/50">
              <div className="aspect-[16/10] overflow-hidden relative bg-secondary/20">
                <img
                  src={`https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=500&h=300&fit=crop&q=${80 + index * 5}`}
                  alt={branch.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <Badge className="absolute top-3 right-3 text-xs bg-green-500/90 border-0">
                  {t('openNow')}
                </Badge>
                <div className="absolute bottom-3 left-3 right-3 flex items-center gap-1 text-white">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span className="text-xs font-medium">4.8</span>
                </div>
              </div>
              
              <CardContent className="p-4">
                <h3 className="font-semibold text-foreground text-sm mb-2">{branch.name}</h3>
                <div className="space-y-1.5 mb-3">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-3 h-3 text-primary flex-shrink-0" />
                    <span className="text-xs line-clamp-1">{branch.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="w-3 h-3 text-primary flex-shrink-0" />
                    <span className="text-xs">{branch.phone}</span>
                  </div>
                </div>
                <Link to={`/branches/${branch.id}`}>
                  <Button size="sm" className="w-full text-xs">
                    {t('visitBranch')}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BranchesPreview;
