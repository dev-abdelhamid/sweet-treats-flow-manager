
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Filter, 
  CheckCircle, 
  XCircle,
  Clock,
  Eye,
  Building2,
  Package,
  Calendar
} from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { orderService, branchService, productService } from '@/utils/localStorage';

const OrderReviewAdmin = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('pending');
  
  const orders = orderService.getAll();
  const branches = branchService.getAll();
  const products = productService.getAll();
  
  const filteredOrders = orders.filter(order => {
    const branch = branches.find(b => b.id === order.branchId);
    const matchesSearch = branch?.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleApprove = (orderId: string) => {
    orderService.update(orderId, { 
      status: 'approved', 
      reviewedBy: 'المدير الفني',
      reviewedAt: new Date().toISOString()
    });
    window.location.reload();
  };

  const handleReject = (orderId: string) => {
    orderService.update(orderId, { 
      status: 'rejected', 
      reviewedBy: 'المدير الفني',
      reviewedAt: new Date().toISOString()
    });
    window.location.reload();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'approved': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return 'في الانتظار';
      case 'approved': return 'معتمد';
      case 'rejected': return 'مرفوض';
      case 'completed': return 'مكتمل';
      default: return status;
    }
  };

  const stats = [
    { title: 'طلبات في الانتظار', value: orders.filter(o => o.status === 'pending').length, color: 'yellow', icon: Clock },
    { title: 'طلبات معتمدة اليوم', value: orders.filter(o => o.status === 'approved').length, color: 'green', icon: CheckCircle },
    { title: 'طلبات مرفوضة', value: orders.filter(o => o.status === 'rejected').length, color: 'red', icon: XCircle },
    { title: 'إجمالي الطلبات', value: orders.length, color: 'blue', icon: Package }
  ];

  return (
    <DashboardLayout 
      title="مراجعة الطلبات" 
      subtitle="مراجعة واعتماد طلبات الفروع"
    >
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-lg bg-${stat.color}-100`}>
                    <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <div className="relative flex-1">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="البحث عن فرع..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pr-10 border-emerald-200 focus:border-emerald-400"
                />
              </div>
              
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-48 border-emerald-200">
                  <Filter className="w-4 h-4 ml-2" />
                  <SelectValue placeholder="حالة الطلب" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">جميع الطلبات</SelectItem>
                  <SelectItem value="pending">في الانتظار</SelectItem>
                  <SelectItem value="approved">معتمد</SelectItem>
                  <SelectItem value="rejected">مرفوض</SelectItem>
                  <SelectItem value="completed">مكتمل</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.map((order) => {
          const branch = branches.find(b => b.id === order.branchId);
          return (
            <Card key={order.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <Building2 className="w-5 h-5 text-emerald-600" />
                      <h3 className="font-bold text-lg text-gray-900">{branch?.name}</h3>
                      <Badge className={getStatusColor(order.status)}>
                        {getStatusText(order.status)}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">
                          تاريخ الطلب: {new Date(order.createdAt).toLocaleDateString('ar-SA')}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Package className="w-4 h-4" />
                        <span className="text-sm">
                          عدد المنتجات: {order.products.length}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-medium text-gray-700">المنتجات المطلوبة:</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {order.products.map((item, index) => {
                          const product = products.find(p => p.id === item.productId);
                          return (
                            <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                              <span className="text-sm font-medium">{product?.name}</span>
                              <span className="text-sm text-gray-600">{item.requestedQuantity} {product?.unit}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 lg:flex-col min-w-max">
                    {order.status === 'pending' && (
                      <>
                        <Button 
                          size="sm" 
                          className="bg-green-600 hover:bg-green-700 text-white"
                          onClick={() => handleApprove(order.id)}
                        >
                          <CheckCircle className="w-4 h-4 ml-2" />
                          اعتماد
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="border-red-200 text-red-700 hover:bg-red-50"
                          onClick={() => handleReject(order.id)}
                        >
                          <XCircle className="w-4 h-4 ml-2" />
                          رفض
                        </Button>
                      </>
                    )}
                    <Button size="sm" variant="outline" className="border-emerald-200 text-emerald-700">
                      <Eye className="w-4 h-4 ml-2" />
                      تفاصيل
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredOrders.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد طلبات</h3>
            <p className="text-gray-600 mb-6">لم يتم العثور على طلبات تطابق البحث الحالي</p>
            <Button 
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('all');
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

export default OrderReviewAdmin;
