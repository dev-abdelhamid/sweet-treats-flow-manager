import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Instagram, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

const GallerySection = () => {
  const { language } = useLanguage();

  const galleryImages = [
    { src: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop', likes: 234 },
    { src: 'https://images.unsplash.com/photo-1562440499-64c9a111f713?w=400&h=400&fit=crop', likes: 189 },
    { src: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=400&h=400&fit=crop', likes: 312 },
    { src: 'https://images.unsplash.com/photo-1535141192574-5d4897c12f8f?w=400&h=400&fit=crop', likes: 156 },
    { src: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop', likes: 278 },
    { src: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&h=400&fit=crop', likes: 198 },
  ];

  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Instagram className="w-6 h-6 text-pink-500" />
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              {language === 'ar' ? 'من إبداعاتنا' : 'From Our Creations'}
            </h2>
          </div>
          <p className="text-muted-foreground">
            {language === 'ar' 
              ? 'شاهد أحدث تصاميمنا وشاركنا لحظاتك السعيدة'
              : 'See our latest designs and share your happy moments'}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {galleryImages.map((image, index) => (
            <div 
              key={index}
              className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer"
            >
              <img 
                src={image.src} 
                alt={`Gallery ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <div className="flex items-center gap-2 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Heart className="w-5 h-5 fill-white" />
                  <span className="font-medium">{image.likes}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 flex gap-3 justify-center">
          <Button variant="outline" className="gap-2 border-pink-500/30 text-pink-500 hover:bg-pink-500 hover:text-white">
            <Instagram className="w-4 h-4" />
            {language === 'ar' ? 'تابعنا على انستغرام' : 'Follow us on Instagram'}
          </Button>
          <Button asChild className="gap-2">
            <a href="/gallery">
              {language === 'ar' ? 'عرض المعرض الكامل' : 'View Full Gallery'}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;