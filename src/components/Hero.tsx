
import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-orange-50 to-teal-50 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-right">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              <span className="text-orange-500">حلويات الأمل</span>
              <br />
              طعم لا يُنسى
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              نقدم أفضل أنواع الكيك والتارت والحلويات الشرقية والغربية
              بجودة عالية وطعم استثنائي يرضي ذوق عملائنا المميزين
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link 
                to="/products" 
                className="bg-orange-500 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-orange-600 transition-colors"
              >
                تصفح منتجاتنا
              </Link>
              <Link 
                to="/branches" 
                className="border-2 border-teal-500 text-teal-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-teal-50 transition-colors"
              >
                زوروا فروعنا
              </Link>
            </div>
          </div>
          
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    🍰
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">الكيك الفاخر</h3>
                  <p className="text-sm text-gray-600">تقييم ممتاز من العملاء</p>
                  <div className="flex justify-center mt-2">
                    <span className="text-orange-400">⭐⭐⭐⭐⭐</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-2xl shadow-lg mt-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    🧁
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">تارت الفواكه الطازجة</h3>
                  <p className="text-sm text-gray-600">تقييم ممتاز من العملاء</p>
                  <div className="flex justify-center mt-2">
                    <span className="text-orange-400">⭐⭐⭐⭐⭐</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    🍪
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">الماكرون الفرنسي</h3>
                  <p className="text-sm text-gray-600">تقييم ممتاز من العملاء</p>
                  <div className="flex justify-center mt-2">
                    <span className="text-orange-400">⭐⭐⭐⭐⭐</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-2xl shadow-lg mt-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    🍫
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">كيك الشوكولاتة الفاخر</h3>
                  <p className="text-sm text-gray-600">تقييم ممتاز من العملاء</p>
                  <div className="flex justify-center mt-2">
                    <span className="text-orange-400">⭐⭐⭐⭐⭐</span>
                  </div>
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
