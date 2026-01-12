import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Instagram, Heart, MessageCircle, ExternalLink } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const InstagramFeedSection = () => {
  const { language, dir } = useLanguage();

  const posts = [
    { image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400', likes: 1234, comments: 56 },
    { image: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=400', likes: 987, comments: 34 },
    { image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=400', likes: 2156, comments: 89 },
    { image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=400', likes: 1567, comments: 67 },
    { image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400', likes: 890, comments: 45 },
    { image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400', likes: 1890, comments: 78 },
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-pink-500/5 via-purple-500/5 to-primary/5" dir={dir}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white border-0">
            <Instagram className="w-3 h-3 me-1" />
            @aljodia_sweets
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {language === 'ar' ? 'تابعنا على انستجرام' : 'Follow Us on Instagram'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar' 
              ? 'شاهد أحدث إبداعاتنا وشاركنا لحظاتك الحلوة' 
              : 'See our latest creations and share your sweet moments'}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
          {posts.map((post, index) => (
            <Card key={index} className="group relative aspect-square overflow-hidden border-0 cursor-pointer">
              <img 
                src={post.image} 
                alt={`Instagram post ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                <div className="flex items-center gap-1 text-white">
                  <Heart className="w-4 h-4 fill-white" />
                  <span className="text-sm">{post.likes.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-1 text-white">
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-sm">{post.comments}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button 
            size="lg" 
            className="gap-2 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600"
            onClick={() => window.open('https://instagram.com/aljodia_sweets', '_blank')}
          >
            <Instagram className="w-5 h-5" />
            {language === 'ar' ? 'تابعنا الآن' : 'Follow Us Now'}
            <ExternalLink className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default InstagramFeedSection;
