
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Filter, 
  Eye, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Download,
  ClipboardList
} from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';

const OrdersAdmin = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [branchFilter, setBranchFilter] = useState('all');

  // Mock data - في التطبيق الحقيقي سيأتي من API
  const orders = [
    {
      id: 'ORD-001',
      branchName: 'فرع الرياض الرئيسي',
      branchId: 'BR-001',
      products: [
        { name: 'كيك الشوكولاتة', quantity: 25, unit: 'قطعة', price: 45 },
        { name: 'تارت الفراولة', quantity: 15, unit: 'قطعة', price: 35 }
      ],
      totalAmount: 1650,
      status: 'pending',
      createdAt: '2024-01-15T09:30:00',
      requestedDelivery: '2024-01-16T08:00:00'
    },
    {
      id: 'ORD-002',
      branchName: 'فرع جدة التجاري',
      branchId: 'BR-002',
      products: [
        { name: 'ماكرون ملون', quantity: 40, unit: 'قطعة', price: 55 }
      ],
      totalAmount: 2200,
      status: 'approved',
      createdAt: '2024-01-15T10:15:00',
      requestedDelivery: '2024-01-16T10:00:00',
      approvedAt: '2024-01-15T11:00:00',
      approvedBy: 'محمد أحمد - مدير الإنتاج'
    },
    {
      id: 'ORD-003',
      branchName: 'فرع الدمام الشرقي',
      branchId: 'BR-003',
      products: [
        { name: 'كيك الفانيليا', quantity: 20, unit: 'قطعة', price: 40 }
      ],
      totalAmount: 800,
      status: 'rejected',
      createdAt: '2024-01-15T11:30:00',
      requestedDelivery: '2024-01-16T09:00:00',
      rejectedAt: '2024-01-15T12:00:00',
      rejectedBy: 'محمد أحمد - مدير الإنتاج',
      rejectionReason: 'عدم توفر المواد الخام'
    }
  ];

  const branches = [...new Set(orders.map(o => o.branchName))];
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'rejected': return <AlertCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'approved': return 'معتمد';
      case 'pending': return 'قيد المراجعة';
      case 'rejected': return 'مرفوض';
      default: return 'غير محدد';
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.branchName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    const matchesBranch = branchFilter === 'all' || order.branchName === branchFilter;
    return matchesSearch && matchesStatus && matchesBranch;
  });

  const stats = [
    { title: 'إجمالي الطلبات', value: orders.length, color: 'emerald' },
    { title: 'قيد المراجعة', value: orders.filter(o => o.status === 'pending').length, color: 'yellow' },
    { title: 'معتمدة', value: orders.filter(o => o.status === 'approved').length, color: 'green' },
    { title: 'مرفوضة', value: orders.filter(o => o.status === 'rejected').length, color: 'red' }
  ];

  return (
    <DashboardLayout 
      title="طلبات الفروع" 
      subtitle="عرض ومتابعة جميع طلبات الفروع"
    >
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg bg-${stat.color}-100`}>
                  <ClipboardList className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <div className="relative flex-1">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="البحث برقم الطلب أو اسم الفرع..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pr-10 border-emerald-200 focus:border-emerald-400"
                />
              </div>
              
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-48 border-emerald-200">
                  <Filter className="w-4 h-4 ml-2" />
                  <SelectValue placeholder="الحالة" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">جميع الحالات</SelectItem>
                  <SelectItem value="pending">قيد المراجعة</SelectItem>
                  <SelectItem value="approved">معتمد</SelectItem>
                  <SelectItem value="rejected">مرفوض</SelectItem>
                </SelectContent>
              </Select>

              <Select value={branchFilter} onValueChange={setBranchFilter}>
                <SelectTrigger className="w-48 border-emerald-200">
                  <SelectValue placeholder="الفرع" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">جميع الفروع</SelectItem>
                  {branches.map(branch => (
                    <SelectItem key={branch} value={branch}>{branch}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button variant="outline" className="border-emerald-200 text-emerald-700">
              <Download className="w-4 h-4 ml-2" />
              تصدير
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.map((order) => (
          <Card key={order.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-4">
                    <h3 className="text-lg font-bold text-gray-900">#{order.id}</h3>
                    <Badge className={`${getStatusColor(order.status)} flex items-center gap-1`}>
                      {getStatusIcon(order.status)}
                      {getStatusText(order.status)}
                    </Badge>
                    <span className="text-sm text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString('ar-SA')} - {new Date(order.createdAt).toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">الفرع</p>
                      <p className="font-medium text-gray-900">{order.branchName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">موعد التسليم المطلوب</p>
                      <p className="font-medium text-gray-900">
                        {new Date(order.requestedDelivery).toLocaleDateString('ar-SA')} - {new Date(order.requestedDelivery).toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-2">المنتجات المطلوبة</p>
                    <div className="space-y-1">
                      {order.products.map((product, index) => (
                        <div key={index} className="flex items-center justify-between text-sm">
                          <span>{product.name}</span>
                          <span className="text-gray-600">
                            {product.quantity} {product.unit} × {product.price} ر.س = {product.quantity * product.price} ر.س
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {order.status === 'approved' && order.approvedBy && (
                    <div className="text-sm text-green-700 bg-green-50 p-2 rounded">
                      معتمد بواسطة: {order.approvedBy} في {new Date(order.approvedAt!).toLocaleString('ar-SA')}
                    </div>
                  )}

                  {order.status === 'rejected' && order.rejectedBy && (
                    <div className="text-sm text-red-700 bg-red-50 p-2 rounded">
                      <div>مرفوض بواسطة: {order.rejectedBy} في {new Date(order.rejectedAt!).toLocaleString('ar-SA')}</div>
                      {order.rejectionReason && <div className="mt-1">السبب: {order.rejectionReason}</div>}
                    </div>
                  )}
                </div>

                <div className="lg:w-48 flex flex-col justify-between">
                  <div className="text-center mb-4">
                    <p className="text-sm text-gray-600 mb-1">إجمالي القيمة</p>
                    <p className="text-2xl font-bold text-emerald-600">{order.totalAmount} ر.س</p>
                  </div>

                  <div className="space-y-2">
                    <Button 
                      className="w-full bg-emerald-600 hover:bg-emerald-700"
                      size="sm"
                    >
                      <Eye className="w-4 h-4 ml-2" />
                      عرض التفاصيل
                    </Button>
                    
                    {order.status === 'pending' && (
                      <>
                        <Button 
                          className="w-full bg-green-600 hover:bg-green-700"
                          size="sm"
                        >
                          <CheckCircle className="w-4 h-4 ml-2" />
                          اعتماد
                        </Button>
                        <Button 
                          variant="outline"
                          className="w-full border-red-200 text-red-700 hover:bg-red-50"
                          size="sm"
                        >
                          <AlertCircle className="w-4 h-4 ml-2" />
                          رفض
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredOrders.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <ClipboardList className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد طلبات</h3>
            <p className="text-gray-600 mb-6">لم يتم العثور على طلبات تطابق البحث الحالي</p>
            <Button 
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('all');
                setBranchFilter('all');
              }}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              إعادة تعيين البحث
            </Button>
          </CardContent>
        </Card>
      )}
    </DashboardLayout>
  );
};

export default OrdersAdmin;
