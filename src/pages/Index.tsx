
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
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-4">حلويات الأمل</h3>
              <p className="text-gray-400">
                نقدم أفضل أنواع الحلويات والكيك بجودة عالية وطعم استثنائي
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/products" className="hover:text-white">منتجاتنا</a></li>
                <li><a href="/branches" className="hover:text-white">فروعنا</a></li>
                <li><a href="#" className="hover:text-white">من نحن</a></li>
                <li><a href="#" className="hover:text-white">اتصل بنا</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">خدماتنا</h4>
              <ul className="space-y-2 text-gray-400">
                <li>كيك الأعراس</li>
                <li>حلويات المناسبات</li>
                <li>خدمة التوصيل</li>
                <li>طلبات مخصصة</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">تواصل معنا</h4>
              <div className="space-y-2 text-gray-400">
                <div>📞 +966 11 234 5678</div>
                <div>✉️ info@amal-sweets.com</div>
                <div>📍 الرياض، المملكة العربية السعودية</div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 حلويات الأمل. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
