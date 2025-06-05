
import React from 'react';
import Navbar from '@/components/Navbar';

const Branches = () => {
  const branches = [
    {
      id: 1,
      name: 'فرع الرياض الرئيسي',
      address: 'شارع الملك فهد، حي العليا، الرياض',
      phone: '+966 11 234 5678',
      hours: 'يومياً من 8:00 ص إلى 12:00 م',
      manager: 'أحمد السعد',
      status: 'نشط',
      orders: 156,
      revenue: '45,230 ر.س'
    },
    {
      id: 2,
      name: 'فرع جدة التجاري',
      address: 'طريق الأمير سلطان، حي النزهة، جدة',
      phone: '+966 12 345 6789',
      hours: 'يومياً من 9:00 ص إلى 11:00 م',
      manager: 'سارة الأحمد',
      status: 'نشط',
      orders: 98,
      revenue: '28,150 ر.س'
    },
    {
      id: 3,
      name: 'فرع الدمام الشرقي',
      address: 'شارع الملك سعود، حي الفيصلية، الدمام',
      phone: '+966 13 456 7890',
      hours: 'يومياً من 8:30 ص إلى 11:30 م',
      manager: 'محمد العلي',
      status: 'نشط',
      orders: 142,
      revenue: '38,920 ر.س'
    },
    {
      id: 4,
      name: 'فرع مكة المكرمة',
      address: 'شارع إبراهيم الخليل، العزيزية، مكة المكرمة',
      phone: '+966 12 567 8901',
      hours: 'يومياً من 7:00 ص إلى 1:00 ص',
      manager: 'فاطمة الزهراني',
      status: 'نشط',
      orders: 89,
      revenue: '25,680 ر.س'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">فروعنا المنتشرة</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            نخدمكم من خلال فروعنا المنتشرة في أنحاء المملكة لضمان وصول أجود الحلويات إليكم
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-lg p-6 text-center shadow-sm">
            <div className="text-3xl font-bold text-orange-500 mb-2">4</div>
            <div className="text-gray-600">فروع نشطة</div>
          </div>
          <div className="bg-white rounded-lg p-6 text-center shadow-sm">
            <div className="text-3xl font-bold text-teal-500 mb-2">485</div>
            <div className="text-gray-600">طلب هذا الأسبوع</div>
          </div>
          <div className="bg-white rounded-lg p-6 text-center shadow-sm">
            <div className="text-3xl font-bold text-orange-500 mb-2">137,980</div>
            <div className="text-gray-600">إجمالي المبيعات (ر.س)</div>
          </div>
          <div className="bg-white rounded-lg p-6 text-center shadow-sm">
            <div className="text-3xl font-bold text-teal-500 mb-2">98.5%</div>
            <div className="text-gray-600">رضا العملاء</div>
          </div>
        </div>

        {/* Branches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {branches.map((branch) => (
            <div key={branch.id} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">{branch.name}</h3>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  {branch.status}
                </span>
              </div>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-center">
                  <span className="text-gray-400 ml-3">📍</span>
                  <span className="text-gray-600">{branch.address}</span>
                </div>
                <div className="flex items-center">
                  <span className="text-gray-400 ml-3">📞</span>
                  <span className="text-gray-600">{branch.phone}</span>
                </div>
                <div className="flex items-center">
                  <span className="text-gray-400 ml-3">🕐</span>
                  <span className="text-gray-600">{branch.hours}</span>
                </div>
                <div className="flex items-center">
                  <span className="text-gray-400 ml-3">👤</span>
                  <span className="text-gray-600">مدير الفرع: {branch.manager}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-500">{branch.orders}</div>
                  <div className="text-sm text-gray-600">طلب هذا الأسبوع</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-teal-500">{branch.revenue}</div>
                  <div className="text-sm text-gray-600">إجمالي المبيعات</div>
                </div>
              </div>

              <button className="w-full mt-6 bg-gradient-to-r from-orange-500 to-teal-500 text-white py-3 rounded-lg font-medium hover:opacity-90 transition-opacity">
                عرض تفاصيل الفرع
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Branches;
