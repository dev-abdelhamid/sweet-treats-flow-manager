
import React from 'react';
import Navbar from '@/components/Navbar';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, Users, MapPin, Clock } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-stone-50" dir="rtl">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-l from-emerald-600 to-emerald-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">من نحن</h1>
          <p className="text-xl text-emerald-100 max-w-3xl mx-auto">
            نحن فريق متخصص في صناعة أجود أنواع الحلويات والكيك منذ أكثر من 15 عاماً
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* قصتنا */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">قصتنا</h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              بدأت رحلتنا في عام 2008 من مطبخ صغير بحلم كبير - أن نقدم للناس أجود أنواع الحلويات 
              التي تجمع بين الطعم الأصيل والجودة العالية. اليوم، نفتخر بخدمة آلاف العملاء في جميع أنحاء المملكة.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              نؤمن بأن كل مناسبة تستحق حلوى مميزة، ولهذا نعمل بشغف لتقديم منتجات تضيف البهجة والسعادة لحياتكم.
            </p>
          </div>
        </div>

        {/* الإحصائيات */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          <Card className="text-center p-6">
            <div className="text-3xl font-bold text-emerald-600 mb-2">15+</div>
            <div className="text-gray-600">سنة من الخبرة</div>
          </Card>
          <Card className="text-center p-6">
            <div className="text-3xl font-bold text-emerald-600 mb-2">50+</div>
            <div className="text-gray-600">نوع من المنتجات</div>
          </Card>
          <Card className="text-center p-6">
            <div className="text-3xl font-bold text-emerald-600 mb-2">12</div>
            <div className="text-gray-600">فرع في المملكة</div>
          </Card>
          <Card className="text-center p-6">
            <div className="text-3xl font-bold text-emerald-600 mb-2">10K+</div>
            <div className="text-gray-600">عميل سعيد</div>
          </Card>
        </div>

        {/* قيمنا */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">قيمنا ومبادئنا</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <Award className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 mb-3">الجودة العالية</h3>
              <p className="text-gray-600 text-sm">
                نستخدم أجود المواد الخام ونتبع أعلى معايير الجودة في التصنيع
              </p>
            </Card>
            
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <Users className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 mb-3">رضا العملاء</h3>
              <p className="text-gray-600 text-sm">
                نضع رضا عملائنا في المقدمة ونسعى لتجاوز توقعاتهم دائماً
              </p>
            </Card>
            
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <Clock className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 mb-3">الالتزام بالمواعيد</h3>
              <p className="text-gray-600 text-sm">
                نحترم أوقاتكم ونلتزم بتسليم طلباتكم في المواعيد المحددة
              </p>
            </Card>
            
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <MapPin className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 mb-3">التوسع المدروس</h3>
              <p className="text-gray-600 text-sm">
                نتوسع في مواقع استراتيجية لنكون أقرب إليكم في كل مكان
              </p>
            </Card>
          </div>
        </div>

        {/* فريق العمل */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">فريق العمل</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6 text-center">
              <div className="w-24 h-24 bg-emerald-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-emerald-600 text-2xl font-bold">أ.م</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">أحمد محمد</h3>
              <Badge className="bg-emerald-100 text-emerald-800 mb-3">المدير التنفيذي</Badge>
              <p className="text-gray-600 text-sm">
                خبرة 20 عاماً في إدارة الأعمال وصناعة الحلويات
              </p>
            </Card>
            
            <Card className="p-6 text-center">
              <div className="w-24 h-24 bg-emerald-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-emerald-600 text-2xl font-bold">س.ع</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">سارة علي</h3>
              <Badge className="bg-emerald-100 text-emerald-800 mb-3">رئيسة الشيفات</Badge>
              <p className="text-gray-600 text-sm">
                متخصصة في فنون الحلويات والكيك الفاخر
              </p>
            </Card>
            
            <Card className="p-6 text-center">
              <div className="w-24 h-24 bg-emerald-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-emerald-600 text-2xl font-bold">م.خ</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">محمد خالد</h3>
              <Badge className="bg-emerald-100 text-emerald-800 mb-3">مدير الجودة</Badge>
              <p className="text-gray-600 text-sm">
                يضمن أعلى معايير الجودة في جميع منتجاتنا
              </p>
            </Card>
          </div>
        </div>

        {/* رؤيتنا ورسالتنا */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">رؤيتنا</h3>
            <p className="text-gray-600 leading-relaxed">
              أن نكون الخيار الأول في المملكة العربية السعودية لأجود أنواع الحلويات والكيك، 
              وأن نوسع انتشارنا ليصل إلى جميع أنحاء الخليج العربي خلال السنوات القادمة.
            </p>
          </Card>
          
          <Card className="p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">رسالتنا</h3>
            <p className="text-gray-600 leading-relaxed">
              نلتزم بتقديم حلويات عالية الجودة تجمع بين الطعم الأصيل والابتكار، 
              مع خدمة عملاء متميزة تضمن رضا وسعادة عملائنا في كل مناسبة.
            </p>
          </Card>
        </div>
      </div>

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
                <li><a href="/about" className="hover:text-white">من نحن</a></li>
                <li><a href="/contact" className="hover:text-white">اتصل بنا</a></li>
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

export default About;
