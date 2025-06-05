
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { title: 'إجمالي الطلبات اليوم', value: '45', change: '+12%', color: 'text-green-600' },
    { title: 'الطلبات المعتمدة', value: '38', change: '+8%', color: 'text-blue-600' },
    { title: 'الطلبات قيد المراجعة', value: '7', change: '+2', color: 'text-yellow-600' },
    { title: 'إجمالي المبيعات', value: '15,240 ر.س', change: '+18%', color: 'text-green-600' }
  ];

  const recentOrders = [
    { id: '001', branch: 'فرع الرياض الرئيسي', product: 'كيك الشوكولاتة', quantity: '25 قطعة', status: 'معتمد', time: '09:30 ص' },
    { id: '002', branch: 'فرع جدة التجاري', product: 'تارت الفراولة', quantity: '15 قطعة', status: 'قيد المراجعة', time: '10:15 ص' },
    { id: '003', branch: 'فرع الدمام الشرقي', product: 'ماكرون ملون', quantity: '40 قطعة', status: 'معتمد', time: '11:00 ص' },
    { id: '004', branch: 'فرع الرياض الشمالي', product: 'كيك الفانيليا', quantity: '20 قطعة', status: 'مرفوض', time: '11:30 ص' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'معتمد': return 'bg-green-100 text-green-800';
      case 'قيد المراجعة': return 'bg-yellow-100 text-yellow-800';
      case 'مرفوض': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-gray-900">لوحة التحكم الرئيسية</h1>
            <div className="flex items-center space-x-4 space-x-reverse">
              <Badge variant="outline" className="bg-green-50 text-green-700">متصل</Badge>
              <div className="text-sm text-gray-600">مرحباً، الإدارة المركزية</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`text-sm font-medium ${stat.color}`}>
                    {stat.change}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 space-x-reverse px-6">
              {[
                { id: 'overview', label: 'نظرة عامة' },
                { id: 'orders', label: 'إدارة الطلبات' },
                { id: 'products', label: 'إدارة المنتجات' },
                { id: 'branches', label: 'إدارة الفروع' },
                { id: 'reports', label: 'التقارير' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-orange-500 text-orange-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>الطلبات الحديثة</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentOrders.map((order) => (
                        <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div className="flex-1">
                            <div className="flex items-center space-x-4 space-x-reverse">
                              <span className="text-sm font-medium text-gray-900">#{order.id}</span>
                              <span className="text-sm text-gray-600">{order.branch}</span>
                              <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                            </div>
                            <div className="mt-1">
                              <span className="text-sm text-gray-600">{order.product} - {order.quantity}</span>
                            </div>
                          </div>
                          <div className="text-sm text-gray-500">{order.time}</div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'orders' && (
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">إدارة الطلبات</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-yellow-600">طلبات قيد المراجعة</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">7</div>
                      <p className="text-sm text-gray-600">يحتاج موافقة المدير الفني</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-green-600">طلبات معتمدة</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">38</div>
                      <p className="text-sm text-gray-600">جاري التنفيذ</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-blue-600">طلبات مكتملة</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">156</div>
                      <p className="text-sm text-gray-600">هذا الأسبوع</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {activeTab === 'products' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-medium text-gray-900">إدارة المنتجات</h3>
                  <Button className="bg-orange-500 hover:bg-orange-600">إضافة منتج جديد</Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    { name: 'كيك الشوكولاتة الفاخر', price: '45 ر.س', stock: '25 قطعة', status: 'متوفر' },
                    { name: 'تارت الفراولة الطازجة', price: '35 ر.س', stock: '15 قطعة', status: 'قليل' },
                    { name: 'ماكرون ملون متنوع', price: '55 ر.س', stock: '40 قطعة', status: 'متوفر' }
                  ].map((product, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <h4 className="font-medium text-gray-900 mb-2">{product.name}</h4>
                        <div className="space-y-1 text-sm text-gray-600">
                          <div>السعر: {product.price}</div>
                          <div>المخزون: {product.stock}</div>
                          <Badge className={product.status === 'متوفر' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                            {product.status}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'branches' && (
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">إدارة الفروع</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    { name: 'فرع الرياض الرئيسي', orders: 12, revenue: '4,250 ر.س', status: 'نشط' },
                    { name: 'فرع جدة التجاري', orders: 8, revenue: '2,890 ر.س', status: 'نشط' },
                    { name: 'فرع الدمام الشرقي', orders: 15, revenue: '5,120 ر.س', status: 'نشط' }
                  ].map((branch, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <h4 className="font-medium text-gray-900 mb-2">{branch.name}</h4>
                        <div className="space-y-1 text-sm text-gray-600">
                          <div>الطلبات اليوم: {branch.orders}</div>
                          <div>الإيرادات: {branch.revenue}</div>
                          <Badge className="bg-green-100 text-green-800">{branch.status}</Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'reports' && (
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">التقارير والإحصائيات</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>تقرير المبيعات اليومي</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span>إجمالي المبيعات</span>
                          <span className="font-medium">15,240 ر.س</span>
                        </div>
                        <div className="flex justify-between">
                          <span>عدد الطلبات</span>
                          <span className="font-medium">45 طلب</span>
                        </div>
                        <div className="flex justify-between">
                          <span>متوسط قيمة الطلب</span>
                          <span className="font-medium">339 ر.س</span>
                        </div>
                      </div>
                      <Button className="w-full mt-4 bg-teal-600 hover:bg-teal-700">تصدير التقرير PDF</Button>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <CardTitle>تقرير المخزون</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span>منتجات متوفرة</span>
                          <span className="font-medium text-green-600">18</span>
                        </div>
                        <div className="flex justify-between">
                          <span>منتجات قليلة</span>
                          <span className="font-medium text-yellow-600">3</span>
                        </div>
                        <div className="flex justify-between">
                          <span>منتجات نافدة</span>
                          <span className="font-medium text-red-600">0</span>
                        </div>
                      </div>
                      <Button className="w-full mt-4 bg-orange-500 hover:bg-orange-600">تصدير التقرير Excel</Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
