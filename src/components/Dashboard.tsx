
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp, 
  TrendingDown, 
  Package, 
  Building2, 
  ClipboardList,
  Users,
  DollarSign,
  AlertCircle,
  CheckCircle,
  Clock,
  FileText
} from 'lucide-react';
import DashboardLayout from './DashboardLayout';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { 
      title: 'إجمالي الطلبات اليوم', 
      value: '45', 
      change: '+12%', 
      changeType: 'increase',
      icon: ClipboardList,
      color: 'emerald'
    },
    { 
      title: 'إجمالي المبيعات', 
      value: '15,240 ر.س', 
      change: '+18%', 
      changeType: 'increase',
      icon: DollarSign,
      color: 'green'
    },
    { 
      title: 'الفروع النشطة', 
      value: '8', 
      change: '100%', 
      changeType: 'stable',
      icon: Building2,
      color: 'blue'
    },
    { 
      title: 'المنتجات المتاحة', 
      value: '24', 
      change: '+3', 
      changeType: 'increase',
      icon: Package,
      color: 'orange'
    }
  ];

  const recentOrders = [
    { 
      id: '001', 
      branch: 'فرع الرياض الرئيسي', 
      product: 'كيك الشوكولاتة', 
      quantity: '25 قطعة', 
      status: 'معتمد', 
      time: '09:30 ص',
      value: '1,125 ر.س'
    },
    { 
      id: '002', 
      branch: 'فرع جدة التجاري', 
      product: 'تارت الفراولة', 
      quantity: '15 قطعة', 
      status: 'قيد المراجعة', 
      time: '10:15 ص',
      value: '525 ر.س'
    },
    { 
      id: '003', 
      branch: 'فرع الدمام الشرقي', 
      product: 'ماكرون ملون', 
      quantity: '40 قطعة', 
      status: 'معتمد', 
      time: '11:00 ص',
      value: '2,200 ر.س'
    },
    { 
      id: '004', 
      branch: 'فرع الرياض الشمالي', 
      product: 'كيك الفانيليا', 
      quantity: '20 قطعة', 
      status: 'مرفوض', 
      time: '11:30 ص',
      value: '900 ر.س'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'معتمد': return 'bg-green-100 text-green-800';
      case 'قيد المراجعة': return 'bg-yellow-100 text-yellow-800';
      case 'مرفوض': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'معتمد': return <CheckCircle className="w-4 h-4" />;
      case 'قيد المراجعة': return <Clock className="w-4 h-4" />;
      case 'مرفوض': return <AlertCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <DashboardLayout 
      title="لوحة التحكم الرئيسية" 
      subtitle="مرحباً بك في نظام إدارة فروع الحلويات"
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6 lg:mb-8">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4 lg:p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-xs lg:text-sm font-medium text-gray-600 mb-1 truncate">
                    {stat.title}
                  </p>
                  <p className="text-lg lg:text-2xl font-bold text-gray-900 mb-1">
                    {stat.value}
                  </p>
                  <div className="flex items-center gap-1">
                    {stat.changeType === 'increase' ? (
                      <TrendingUp className="w-3 h-3 text-green-500" />
                    ) : stat.changeType === 'decrease' ? (
                      <TrendingDown className="w-3 h-3 text-red-500" />
                    ) : null}
                    <span className={`text-xs font-medium ${
                      stat.changeType === 'increase' ? 'text-green-600' : 
                      stat.changeType === 'decrease' ? 'text-red-600' : 'text-gray-600'
                    }`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
                <div className={`p-2 lg:p-3 rounded-lg bg-${stat.color}-100`}>
                  <stat.icon className={`w-5 h-5 lg:w-6 lg:h-6 text-${stat.color}-600`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg lg:text-xl text-emerald-800">
                  الطلبات الحديثة
                </CardTitle>
                <Button variant="outline" size="sm" className="text-emerald-700 border-emerald-200">
                  <FileText className="w-4 h-4 ml-2" />
                  عرض الكل
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="space-y-0">
                {recentOrders.map((order, index) => (
                  <div 
                    key={order.id} 
                    className={`p-4 hover:bg-gray-50 transition-colors ${
                      index !== recentOrders.length - 1 ? 'border-b border-gray-100' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 lg:gap-3 mb-2">
                          <span className="text-sm font-medium text-gray-900 whitespace-nowrap">
                            #{order.id}
                          </span>
                          <span className="text-sm text-gray-600 truncate">
                            {order.branch}
                          </span>
                          <Badge className={`${getStatusColor(order.status)} flex items-center gap-1 whitespace-nowrap`}>
                            {getStatusIcon(order.status)}
                            {order.status}
                          </Badge>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                          <span className="text-sm text-gray-600">
                            {order.product} - {order.quantity}
                          </span>
                          <span className="text-sm font-medium text-emerald-600">
                            {order.value}
                          </span>
                        </div>
                      </div>
                      <div className="text-xs lg:text-sm text-gray-500 whitespace-nowrap ml-2">
                        {order.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions & Summary */}
        <div className="space-y-4 lg:space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-emerald-800">إجراءات سريعة</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700 justify-start">
                <Package className="w-4 h-4 ml-2" />
                إضافة منتج جديد
              </Button>
              <Button variant="outline" className="w-full border-emerald-200 text-emerald-700 justify-start">
                <Building2 className="w-4 h-4 ml-2" />
                إضافة فرع جديد
              </Button>
              <Button variant="outline" className="w-full border-emerald-200 text-emerald-700 justify-start">
                <Users className="w-4 h-4 ml-2" />
                إدارة المستخدمين
              </Button>
              <Button variant="outline" className="w-full border-emerald-200 text-emerald-700 justify-start">
                <FileText className="w-4 h-4 ml-2" />
                تصدير التقارير
              </Button>
            </CardContent>
          </Card>

          {/* Summary */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-emerald-800">ملخص اليوم</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">طلبات معتمدة</span>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-green-600">38</span>
                  <CheckCircle className="w-4 h-4 text-green-500" />
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">قيد المراجعة</span>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-yellow-600">7</span>
                  <Clock className="w-4 h-4 text-yellow-500" />
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">مرفوضة</span>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-red-600">2</span>
                  <AlertCircle className="w-4 h-4 text-red-500" />
                </div>
              </div>
              <div className="pt-3 border-t border-gray-100">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-900">إجمالي القيمة</span>
                  <span className="font-bold text-emerald-600">15,240 ر.س</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
