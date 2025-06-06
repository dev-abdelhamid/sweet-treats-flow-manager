
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('تم إرسال الرسالة:', formData);
    // هنا يمكن إضافة منطق إرسال الرسالة
    alert('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-stone-50" dir="rtl">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-l from-emerald-600 to-emerald-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">تواصل معنا</h1>
          <p className="text-xl text-emerald-100 max-w-3xl mx-auto">
            نحن هنا للإجابة على استفساراتكم وتقديم أفضل الخدمات
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* نموذج التواصل */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900">أرسل لنا رسالة</CardTitle>
                <p className="text-gray-600">سنرد عليك في أسرع وقت ممكن</p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        الاسم الكامل *
                      </label>
                      <Input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="border-emerald-200 focus:border-emerald-400"
                        placeholder="أدخل اسمك الكامل"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        رقم الهاتف *
                      </label>
                      <Input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="border-emerald-200 focus:border-emerald-400"
                        placeholder="+966 5X XXX XXXX"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      البريد الإلكتروني *
                    </label>
                    <Input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="border-emerald-200 focus:border-emerald-400"
                      placeholder="your@email.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      موضوع الرسالة *
                    </label>
                    <Input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="border-emerald-200 focus:border-emerald-400"
                      placeholder="موضوع رسالتك"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      نص الرسالة *
                    </label>
                    <Textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="border-emerald-200 focus:border-emerald-400"
                      placeholder="اكتب رسالتك هنا..."
                    />
                  </div>
                  
                  <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700">
                    <Send className="w-4 h-4 ml-2" />
                    إرسال الرسالة
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* معلومات التواصل */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <Phone className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">هواتف التواصل</h3>
                    <p className="text-gray-600">للطلبات والاستفسارات</p>
                  </div>
                </div>
                <div className="space-y-2 text-gray-700">
                  <div>📞 الخط الساخن: 920000123</div>
                  <div>📱 جوال: +966 55 123 4567</div>
                  <div>📞 فاكس: +966 11 234 5679</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <Mail className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">البريد الإلكتروني</h3>
                    <p className="text-gray-600">راسلنا عبر البريد</p>
                  </div>
                </div>
                <div className="space-y-2 text-gray-700">
                  <div>✉️ العام: info@amal-sweets.com</div>
                  <div>✉️ الطلبات: orders@amal-sweets.com</div>
                  <div>✉️ الدعم: support@amal-sweets.com</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">المقر الرئيسي</h3>
                    <p className="text-gray-600">زورونا في مقرنا</p>
                  </div>
                </div>
                <div className="text-gray-700">
                  📍 شارع الملك فهد، حي العليا<br />
                  الرياض 12211، المملكة العربية السعودية
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">ساعات العمل</h3>
                    <p className="text-gray-600">نحن في خدمتكم</p>
                  </div>
                </div>
                <div className="space-y-2 text-gray-700">
                  <div>🕐 السبت - الخميس: 8:00 ص - 12:00 م</div>
                  <div>🕐 الجمعة: 2:00 م - 12:00 م</div>
                  <div>📞 خدمة العملاء 24/7</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* خريطة الفروع */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">مواقع فروعنا</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'فرع الرياض الرئيسي', address: 'شارع الملك فهد، حي العليا', phone: '+966 11 234 5678' },
              { name: 'فرع جدة', address: 'شارع التحلية، حي الروضة', phone: '+966 12 345 6789' },
              { name: 'فرع الدمام', address: 'شارع الملك سعود، حي الفيصلية', phone: '+966 13 456 7890' },
              { name: 'فرع مكة المكرمة', address: 'شارع إبراهيم الخليل، حي العوالي', phone: '+966 12 567 8901' },
              { name: 'فرع المدينة المنورة', address: 'شارع قباء، حي العريض', phone: '+966 14 678 9012' },
              { name: 'فرع الخبر', address: 'شارع الأمير فيصل، حي الثقبة', phone: '+966 13 789 0123' },
            ].map((branch, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 mb-3">{branch.name}</h3>
                  <div className="space-y-2 text-gray-600 text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-emerald-600" />
                      {branch.address}
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-emerald-600" />
                      {branch.phone}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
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

export default Contact;
