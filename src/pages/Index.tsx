
import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Stats from '@/components/Stats';

const Index = () => {
  return (
    <div className="min-h-screen bg-white" dir="rtl">
      <Navbar />
      <Hero />
      <Features />
      <Stats />
      
      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-4 text-foreground">مخبز الجودية</h3>
              <p className="text-muted-foreground">
                نقدم أفضل أنواع الحلويات والكيك بجودة عالية وطعم استثنائي
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-4 text-foreground">روابط سريعة</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="/products" className="hover:text-primary transition-colors">منتجاتنا</a></li>
                <li><a href="/branches" className="hover:text-primary transition-colors">فروعنا</a></li>
                <li><a href="/about" className="hover:text-primary transition-colors">من نحن</a></li>
                <li><a href="/contact" className="hover:text-primary transition-colors">اتصل بنا</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4 text-foreground">خدماتنا</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>كيك الأعراس</li>
                <li>حلويات المناسبات</li>
                <li>خدمة التوصيل</li>
                <li>طلبات مخصصة</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4 text-foreground">تواصل معنا</h4>
              <div className="space-y-2 text-muted-foreground">
                <div>📞 +966 11 234 5678</div>
                <div>✉️ info@aljodia.com</div>
                <div>📍 الرياض، المملكة العربية السعودية</div>
              </div>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 مخبز الجودية. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
