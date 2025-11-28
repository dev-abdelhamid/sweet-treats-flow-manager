import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Star } from 'lucide-react';
import { Button } from './ui/button';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-background via-secondary/30 to-accent/20 py-20 md:py-32 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center md:text-right space-y-6">
            <div className="inline-block">
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold">
                ✨ مخبوزات طازجة يومياً
              </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
              حلويات وكيك
              <span className="text-primary block mt-2">الجودية</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              نصنع السعادة في كل قطعة حلوى. تجربة لا تُنسى من النكهات الأصيلة والجودة العالية التي تميزنا منذ عقود.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
              <Button asChild size="lg" className="text-lg shadow-lg hover:shadow-xl transition-all">
                <Link to="/products">
                  اكتشف منتجاتنا
                  <ArrowLeft className="mr-2 h-5 w-5" />
                </Link>
              </Button>
              
              <Button asChild variant="outline" size="lg" className="text-lg">
                <Link to="/branches">
                  فروعنا
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div className="text-center md:text-right">
                <div className="text-3xl font-bold text-primary">15+</div>
                <div className="text-sm text-muted-foreground mt-1">فرع</div>
              </div>
              <div className="text-center md:text-right">
                <div className="text-3xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground mt-1">منتج</div>
              </div>
              <div className="text-center md:text-right">
                <div className="text-3xl font-bold text-primary">50K+</div>
                <div className="text-sm text-muted-foreground mt-1">عميل سعيد</div>
              </div>
            </div>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="bg-card rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all border border-border">
                <div className="aspect-square bg-secondary/50 rounded-xl mb-3 flex items-center justify-center text-6xl">
                  🍰
                </div>
                <h3 className="font-semibold text-foreground text-center">كيك الأعراس</h3>
                <div className="flex justify-center items-center gap-1 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
              <div className="bg-card rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all border border-border">
                <div className="aspect-square bg-secondary/50 rounded-xl mb-3 flex items-center justify-center text-6xl">
                  🧁
                </div>
                <h3 className="font-semibold text-foreground text-center">كب كيك</h3>
                <div className="flex justify-center items-center gap-1 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
            </div>
            
            <div className="space-y-4 pt-8">
              <div className="bg-card rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all border border-border">
                <div className="aspect-square bg-secondary/50 rounded-xl mb-3 flex items-center justify-center text-6xl">
                  🥐
                </div>
                <h3 className="font-semibold text-foreground text-center">معجنات</h3>
                <div className="flex justify-center items-center gap-1 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
              <div className="bg-card rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all border border-border">
                <div className="aspect-square bg-secondary/50 rounded-xl mb-3 flex items-center justify-center text-6xl">
                  🍪
                </div>
                <h3 className="font-semibold text-foreground text-center">كوكيز</h3>
                <div className="flex justify-center items-center gap-1 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
