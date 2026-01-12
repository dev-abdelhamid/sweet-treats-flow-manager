import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '@/components/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Plus, Search, Cake, Calendar, Phone, User, 
  Clock, Eye, CheckCircle, AlertTriangle, Package
} from 'lucide-react';

interface CustomOrder {
  id: string;
  cakeType: string;
  cakeName: string;
  size: string;
  flavor: string;
  decorations: string[];
  cakeText: string;
  images: string[];
  customerName: string;
  customerPhone: string;
  deliveryDate: string;
  notes: string;
  priority: string;
  total: number;
  status: string;
  source: string;
  createdAt: string;
}

const CustomOrdersManagement = () => {
  const [orders, setOrders] = useState<CustomOrder[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    // Load orders from localStorage
    const savedOrders = JSON.parse(localStorage.getItem('customOrders') || '[]');
    setOrders(savedOrders);
  }, []);

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      approved: 'bg-blue-100 text-blue-800 border-blue-300',
      in_production: 'bg-purple-100 text-purple-800 border-purple-300',
      ready: 'bg-green-100 text-green-800 border-green-300',
      delivered: 'bg-gray-100 text-gray-800 border-gray-300',
      cancelled: 'bg-red-100 text-red-800 border-red-300',
    };
    const labels: Record<string, string> = {
      pending: 'في الانتظار',
      approved: 'تمت الموافقة',
      in_production: 'قيد الإنتاج',
      ready: 'جاهز',
      delivered: 'تم التسليم',
      cancelled: 'ملغي',
    };
    return <Badge className={styles[status] || styles.pending}>{labels[status] || status}</Badge>;
  };

  const getPriorityBadge = (priority: string) => {
    if (priority === 'vip') return <Badge className="bg-yellow-500 text-white">VIP</Badge>;
    if (priority === 'high') return <Badge className="bg-red-500 text-white">مستعجل</Badge>;
    return null;
  };

  const getSourceBadge = (source: string) => {
    return source === 'branch' 
      ? <Badge variant="outline" className="border-primary text-primary">طلب فرع</Badge>
      : <Badge variant="outline" className="border-green-500 text-green-600">طلب موقع</Badge>;
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.customerName.includes(searchQuery) || 
                         order.customerPhone.includes(searchQuery) ||
                         order.id.includes(searchQuery);
    const matchesTab = activeTab === 'all' || 
                      (activeTab === 'pending' && order.status === 'pending') ||
                      (activeTab === 'in_progress' && ['approved', 'in_production'].includes(order.status)) ||
                      (activeTab === 'completed' && ['ready', 'delivered'].includes(order.status));
    return matchesSearch && matchesTab;
  });

  const stats = [
    { label: 'إجمالي الطلبات', value: orders.length, icon: Cake, color: 'text-primary' },
    { label: 'في الانتظار', value: orders.filter(o => o.status === 'pending').length, icon: Clock, color: 'text-yellow-600' },
    { label: 'قيد الإنتاج', value: orders.filter(o => ['approved', 'in_production'].includes(o.status)).length, icon: Package, color: 'text-purple-600' },
    { label: 'مكتمل', value: orders.filter(o => ['ready', 'delivered'].includes(o.status)).length, icon: CheckCircle, color: 'text-green-600' },
  ];

  return (
    <DashboardLayout 
      title="إدارة الطلبات المخصصة" 
      subtitle="متابعة وإدارة طلبات الكيك المخصص"
    >
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-4 flex items-center gap-4">
                <div className={`w-12 h-12 rounded-lg bg-muted flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-col md:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="بحث بالاسم أو رقم الطلب..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="ps-10"
            />
          </div>
          <Link to="/branch/custom-order-create">
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              طلب جديد
            </Button>
          </Link>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="all">الكل ({orders.length})</TabsTrigger>
            <TabsTrigger value="pending">في الانتظار</TabsTrigger>
            <TabsTrigger value="in_progress">قيد التنفيذ</TabsTrigger>
            <TabsTrigger value="completed">مكتمل</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-6">
            {filteredOrders.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <Cake className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-medium mb-2">لا توجد طلبات</h3>
                  <p className="text-muted-foreground mb-4">ابدأ بإنشاء طلب مخصص جديد</p>
                  <Link to="/branch/custom-order-create">
                    <Button className="gap-2">
                      <Plus className="w-4 h-4" />
                      إنشاء طلب
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {filteredOrders.map((order) => (
                  <Card key={order.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row gap-4">
                        {/* Image */}
                        {order.images && order.images.length > 0 ? (
                          <img 
                            src={order.images[0]} 
                            alt={order.cakeName}
                            className="w-24 h-24 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="w-24 h-24 rounded-lg bg-muted flex items-center justify-center">
                            <Cake className="w-10 h-10 text-muted-foreground" />
                          </div>
                        )}

                        {/* Details */}
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className="font-bold text-lg">{order.id}</span>
                            {getStatusBadge(order.status)}
                            {getPriorityBadge(order.priority)}
                            {getSourceBadge(order.source)}
                          </div>

                          <h3 className="font-semibold mb-2">{order.cakeName} - {order.size}</h3>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                              <User className="w-4 h-4" />
                              {order.customerName}
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className="w-4 h-4" />
                              {order.customerPhone}
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              {new Date(order.deliveryDate).toLocaleDateString('ar-SA')}
                            </div>
                            <div className="font-bold text-primary text-base">
                              {order.total} ريال
                            </div>
                          </div>

                          {order.cakeText && (
                            <p className="mt-2 text-sm bg-muted px-3 py-1 rounded-lg inline-block">
                              "{order.cakeText}"
                            </p>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="flex md:flex-col gap-2">
                          <Button variant="outline" size="sm" className="gap-1">
                            <Eye className="w-4 h-4" />
                            عرض
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default CustomOrdersManagement;
