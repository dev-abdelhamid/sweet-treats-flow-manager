import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Factory, ShoppingCart, Users, Package, TrendingUp, Search,
  FileText, Calendar, DollarSign, Gift, Cake, Truck, Eye
} from 'lucide-react';
import { useAljoudiaStore, type Order } from '@/store/aljoudiaStore';

const channelLabels: Record<string, { ar: string; en: string; color: string }> = {
  branch_pos: { ar: 'نقطة بيع', en: 'POS', color: 'bg-blue-500/10 text-blue-600 border-blue-200' },
  branch_online: { ar: 'أونلاين فرع', en: 'Branch Online', color: 'bg-green-500/10 text-green-600 border-green-200' },
  factory_retail: { ar: 'تجزئة مصنع', en: 'Factory Retail', color: 'bg-purple-500/10 text-purple-600 border-purple-200' },
  factory_wholesale: { ar: 'جملة', en: 'Wholesale', color: 'bg-orange-500/10 text-orange-600 border-orange-200' },
  custom_order: { ar: 'طلب مخصص', en: 'Custom Order', color: 'bg-pink-500/10 text-pink-600 border-pink-200' },
  branch_restock: { ar: 'تجديد مخزون', en: 'Restock', color: 'bg-muted text-muted-foreground border-border' },
};

const statusLabels: Record<string, { ar: string; en: string }> = {
  pending: { ar: 'قيد الانتظار', en: 'Pending' },
  approved: { ar: 'معتمد', en: 'Approved' },
  in_progress: { ar: 'قيد التنفيذ', en: 'In Progress' },
  completed: { ar: 'مكتمل', en: 'Completed' },
  delivered: { ar: 'تم التسليم', en: 'Delivered' },
  cancelled: { ar: 'ملغي', en: 'Cancelled' },
};

const FactorySalesManagement = () => {
  const orders = useAljoudiaStore(state => state.orders);
  const [searchTerm, setSearchTerm] = useState('');
  const [channelFilter, setChannelFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('overview');

  // Separate orders by channel
  const wholesaleOrders = orders.filter(o => o.channel === 'factory_wholesale');
  const retailOrders = orders.filter(o => o.channel === 'factory_retail');
  const customOrders = orders.filter(o => o.channel === 'custom_order');
  const branchOnlineOrders = orders.filter(o => o.channel === 'branch_online');
  const restockOrders = orders.filter(o => o.channel === 'branch_restock');

  const allSalesOrders = orders.filter(o => o.channel !== 'branch_restock');

  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.branchName.includes(searchTerm) || o.id.includes(searchTerm);
    const matchesChannel = channelFilter === 'all' || o.channel === channelFilter;
    return matchesSearch && matchesChannel;
  });

  const totalRevenue = allSalesOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  const totalProducts = allSalesOrders.reduce((sum, o) => sum + (o.products?.length || 0), 0);

  const stats = [
    { title: 'إجمالي المبيعات', value: `${totalRevenue.toLocaleString()} ر.س`, icon: DollarSign, color: 'text-primary' },
    { title: 'طلبات الجملة', value: wholesaleOrders.length, icon: Users, color: 'text-orange-500' },
    { title: 'طلبات التجزئة', value: retailOrders.length + branchOnlineOrders.length, icon: ShoppingCart, color: 'text-green-500' },
    { title: 'طلبات مخصصة', value: customOrders.length, icon: Cake, color: 'text-pink-500' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Factory className="w-6 h-6 text-primary" />
            إدارة مبيعات المصنع
          </h1>
          <p className="text-muted-foreground mt-1">إدارة جميع قنوات البيع: جملة، تجزئة، مخصص، مناسبات</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <Card key={i}>
              <CardContent className="p-4 flex items-center gap-3">
                <div className="p-2 bg-secondary rounded-lg">
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{stat.title}</p>
                  <p className="text-lg font-bold text-foreground">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-secondary/50">
            <TabsTrigger value="overview" className="gap-1">
              <TrendingUp className="w-4 h-4" />
              نظرة عامة
            </TabsTrigger>
            <TabsTrigger value="wholesale" className="gap-1">
              <Users className="w-4 h-4" />
              الجملة
            </TabsTrigger>
            <TabsTrigger value="retail" className="gap-1">
              <ShoppingCart className="w-4 h-4" />
              التجزئة
            </TabsTrigger>
            <TabsTrigger value="custom" className="gap-1">
              <Cake className="w-4 h-4" />
              المخصص والمناسبات
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="بحث بالاسم أو رقم الطلب..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="ps-10"
                />
              </div>
              <Select value={channelFilter} onValueChange={setChannelFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="جميع القنوات" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">جميع القنوات</SelectItem>
                  <SelectItem value="factory_wholesale">جملة</SelectItem>
                  <SelectItem value="factory_retail">تجزئة مصنع</SelectItem>
                  <SelectItem value="custom_order">مخصص</SelectItem>
                  <SelectItem value="branch_online">أونلاين فرع</SelectItem>
                  <SelectItem value="branch_restock">تجديد مخزون</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>رقم الطلب</TableHead>
                      <TableHead>القناة</TableHead>
                      <TableHead>العميل/الفرع</TableHead>
                      <TableHead>المنتجات</TableHead>
                      <TableHead>المبلغ</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>التاريخ</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredOrders.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                          لا توجد طلبات
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredOrders.map((order) => (
                        <TableRow key={order.id}>
                          <TableCell className="font-mono text-xs">{order.id.slice(0, 10)}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className={channelLabels[order.channel || 'branch_restock']?.color}>
                              {channelLabels[order.channel || 'branch_restock']?.ar}
                            </Badge>
                          </TableCell>
                          <TableCell>{order.branchName}</TableCell>
                          <TableCell>{(order.products || []).length} منتج</TableCell>
                          <TableCell className="font-semibold">{order.totalAmount} ر.س</TableCell>
                          <TableCell>
                            <Badge variant="secondary">
                              {statusLabels[order.status]?.ar || order.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-xs text-muted-foreground">
                            {new Date(order.createdAt).toLocaleDateString('ar-SA')}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Wholesale Tab */}
          <TabsContent value="wholesale" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-orange-500" />
                  طلبات الجملة
                </CardTitle>
                <CardDescription>طلبات من عملاء الجملة - المصنع مباشرة</CardDescription>
              </CardHeader>
              <CardContent>
                {wholesaleOrders.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">لا توجد طلبات جملة حالياً</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>العميل</TableHead>
                        <TableHead>المنتجات</TableHead>
                        <TableHead>المبلغ</TableHead>
                        <TableHead>الحالة</TableHead>
                        <TableHead>التاريخ</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {wholesaleOrders.map((order) => (
                        <TableRow key={order.id}>
                          <TableCell>{order.branchName}</TableCell>
                          <TableCell>{(order.products || []).length} منتج</TableCell>
                          <TableCell className="font-semibold">{order.totalAmount} ر.س</TableCell>
                          <TableCell><Badge variant="secondary">{statusLabels[order.status]?.ar}</Badge></TableCell>
                          <TableCell className="text-xs">{new Date(order.createdAt).toLocaleDateString('ar-SA')}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Retail Tab */}
          <TabsContent value="retail" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-green-500" />
                  طلبات التجزئة والأونلاين
                </CardTitle>
                <CardDescription>طلبات العملاء من الموقع أو من صفحات الفروع</CardDescription>
              </CardHeader>
              <CardContent>
                {[...retailOrders, ...branchOnlineOrders].length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">لا توجد طلبات تجزئة حالياً</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>القناة</TableHead>
                        <TableHead>الفرع/المصدر</TableHead>
                        <TableHead>المنتجات</TableHead>
                        <TableHead>المبلغ</TableHead>
                        <TableHead>طريقة الاستلام</TableHead>
                        <TableHead>الحالة</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[...retailOrders, ...branchOnlineOrders].map((order) => (
                        <TableRow key={order.id}>
                          <TableCell>
                            <Badge variant="outline" className={channelLabels[order.channel || 'factory_retail']?.color}>
                              {channelLabels[order.channel || 'factory_retail']?.ar}
                            </Badge>
                          </TableCell>
                          <TableCell>{order.branchName}</TableCell>
                          <TableCell>{(order.products || []).length} منتج</TableCell>
                          <TableCell className="font-semibold">{order.totalAmount} ر.س</TableCell>
                          <TableCell>
                            <Badge variant="secondary">
                              {order.deliveryMethod === 'pickup' ? 'استلام' : 'توصيل'}
                            </Badge>
                          </TableCell>
                          <TableCell><Badge variant="secondary">{statusLabels[order.status]?.ar}</Badge></TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Custom & Occasions Tab */}
          <TabsContent value="custom" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cake className="w-5 h-5 text-pink-500" />
                  الطلبات المخصصة والمناسبات
                </CardTitle>
                <CardDescription>كيك مخصص، حلويات مناسبات، طلبات خاصة - تحتاج إنتاج</CardDescription>
              </CardHeader>
              <CardContent>
                {customOrders.length === 0 ? (
                  <div className="text-center py-12">
                    <Gift className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                    <p className="text-muted-foreground">لا توجد طلبات مخصصة حالياً</p>
                    <p className="text-xs text-muted-foreground mt-1">الطلبات المخصصة تأتي من صفحة الطلب المخصص أو من الفروع</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>رقم الطلب</TableHead>
                        <TableHead>الوصف</TableHead>
                        <TableHead>المبلغ</TableHead>
                        <TableHead>الحالة</TableHead>
                        <TableHead>موعد التسليم</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {customOrders.map((order) => (
                        <TableRow key={order.id}>
                          <TableCell className="font-mono text-xs">{order.id.slice(0, 10)}</TableCell>
                          <TableCell>{order.notes || order.branchName}</TableCell>
                          <TableCell className="font-semibold">{order.totalAmount} ر.س</TableCell>
                          <TableCell><Badge variant="secondary">{statusLabels[order.status]?.ar}</Badge></TableCell>
                          <TableCell className="text-xs">{new Date(order.requestedDeliveryDate).toLocaleDateString('ar-SA')}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default FactorySalesManagement;
