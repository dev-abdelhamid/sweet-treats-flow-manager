import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Users, ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const FeaturedEventsSection = () => {
  const { language } = useLanguage();

  const events = [
    {
      id: 1,
      title: language === 'ar' ? 'حفل زفاف ملكي - الرياض' : 'Royal Wedding - Riyadh',
      date: language === 'ar' ? '15 ديسمبر 2024' : 'December 15, 2024',
      location: language === 'ar' ? 'فندق الريتز كارلتون' : 'Ritz Carlton Hotel',
      guests: 500,
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop',
      rating: 5,
      products: 12,
    },
    {
      id: 2,
      title: language === 'ar' ? 'حفل تخرج جامعة الملك سعود' : 'King Saud University Graduation',
      date: language === 'ar' ? '20 يونيو 2024' : 'June 20, 2024',
      location: language === 'ar' ? 'جامعة الملك سعود' : 'King Saud University',
      guests: 300,
      image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&h=600&fit=crop',
      rating: 5,
      products: 8,
    },
    {
      id: 3,
      title: language === 'ar' ? 'افتتاح فرع أرامكو' : 'Aramco Branch Opening',
      date: language === 'ar' ? '1 مارس 2024' : 'March 1, 2024',
      location: language === 'ar' ? 'الظهران' : 'Dhahran',
      guests: 200,
      image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&h=600&fit=crop',
      rating: 5,
      products: 15,
    },
  ];

  return (
    <section className="py-16 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">
            <Star className="w-3 h-3 me-1" />
            {language === 'ar' ? 'مناسبات مميزة' : 'Featured Events'}
          </Badge>
          <h2 className="text-3xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'أبرز المناسبات التي خدمناها' : 'Notable Events We Served'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'نفخر بخدمة أرقى المناسبات والعملاء في المملكة'
              : 'We pride ourselves on serving the finest events and clients in the Kingdom'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.map((event) => (
            <Card key={event.id} className="group overflow-hidden border-border/50 hover:border-primary/50 transition-all">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={event.image} 
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <Badge className="absolute top-3 start-3 bg-primary">
                  {event.products} {language === 'ar' ? 'منتج' : 'products'}
                </Badge>
                <div className="absolute bottom-3 start-3 end-3">
                  <h3 className="text-white font-bold text-lg">{event.title}</h3>
                </div>
              </div>
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {event.date}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {event.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {event.guests}+
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(event.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button variant="outline" asChild className="gap-2">
            <Link to="/gallery">
              {language === 'ar' ? 'عرض جميع المناسبات' : 'View All Events'}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedEventsSection;
