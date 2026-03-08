import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { 
  DollarSign, TrendingUp, TrendingDown, FileText, Receipt, 
  Building2, Users, BarChart3, ArrowUpRight, ArrowDownRight,
  Wallet, CreditCard, Calculator
} from 'lucide-react';
import { useAljoudiaStore } from '@/store/aljoudiaStore';
import { initialWholesaleCustomers, initialWholesaleInvoices } from '@/data/wholesaleCustomers';

const AccountantDashboard = () => {
  const navigate = useNavigate();
  const branches = useAljoudiaStore(s => s.branches);
  const orders = useAljoudiaStore(s => s.orders);
  const sales = useAljoudiaStore(s => s.sales);
  const returns = useAljoudiaStore(s => s.returns);

  const totalSales = orders.reduce((s, o) => s + o.totalAmount, 0);
  const totalWholesale = initialWholesaleInvoices.reduce((s, inv) => s + inv.total, 0);
  const totalReturns = returns.length;
  const pendingInvoices = initialWholesaleInvoices.filter(i => i.status !== 'paid').length;
  const totalReceivables = initialWholesaleCustomers.reduce((s, c) => s + c.currentBalance, 0);

  const stats = [
    { title: 'إجمالي المبيعات', value: `${totalSales.toLocaleString()} ر.س`, icon: DollarSign, change: '+15%', type: 'up' },
    { title: 'مبيعات الجملة', value: `${totalWholesale.toLocaleString()} ر.س`, icon: Wallet, change: '+12%', type: 'up' },
    { title: 'الذمم المدينة', value: `${totalReceivables.toLocaleString()} ر.س`, icon: CreditCard, change: '-5%', type: 'down' },
    { title: 'فواتير معلقة', value: pendingInvoices.toString(), icon: Receipt, change: `${pendingInvoices}`, type: 'neutral' },
  ];

  const quickLinks = [
    { title: 'التقارير المالية', desc: 'تقارير شاملة للإيرادات والمصروفات', icon: BarChart3, path: '/accountant/financial-reports' },
    { title: 'فواتير الجملة', desc: 'إدارة فواتير عملاء الجملة', icon: FileText, path: '/accountant/financial-reports' },
    { title: 'كشف حساب العملاء', desc: 'أرصدة ومدفوعات العملاء', icon: Users, path: '/accountant/financial-reports' },
    { title: 'تقارير الفروع', desc: 'إيرادات ومصروفات كل فرع', icon: Building2, path: '/accountant/financial-reports' },
  ];

  return (
    <DashboardLayout title="لوحة المحاسب" subtitle="نظرة شاملة على الحسابات والمالية">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <Card key={i} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <div className="flex items-center gap-1 mt-1">
                      {stat.type === 'up' && <ArrowUpRight className="w-3 h-3 text-green-500" />}
                      {stat.type === 'down' && <ArrowDownRight className="w-3 h-3 text-red-500" />}
                      <span className={`text-xs font-medium ${
                        stat.type === 'up' ? 'text-green-600' : stat.type === 'down' ? 'text-red-600' : 'text-muted-foreground'
                      }`}>{stat.change}</span>
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-blue-100">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {quickLinks.map((link, i) => {
          const Icon = link.icon;
          return (
            <Card key={i} className="cursor-pointer hover:shadow-md transition-shadow hover:border-blue-200" onClick={() => navigate(link.path)}>
              <CardContent className="p-4 text-center">
                <div className="mx-auto w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-3">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-sm mb-1">{link.title}</h3>
                <p className="text-xs text-muted-foreground">{link.desc}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">آخر الطلبات</CardTitle>
          </CardHeader>
          <CardContent>
            {orders.slice(0, 5).map((order, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b last:border-0">
                <div>
                  <p className="text-sm font-medium">{order.branchName}</p>
                  <p className="text-xs text-muted-foreground">{new Date(order.createdAt).toLocaleDateString('ar-SA')}</p>
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold">{order.totalAmount.toLocaleString()} ر.س</p>
                  <Badge variant={order.status === 'completed' ? 'default' : 'secondary'} className="text-xs">
                    {order.status === 'pending' ? 'معلق' : order.status === 'approved' ? 'معتمد' : order.status === 'in_progress' ? 'قيد التنفيذ' : order.status}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">أرصدة عملاء الجملة</CardTitle>
          </CardHeader>
          <CardContent>
            {initialWholesaleCustomers.map((customer, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b last:border-0">
                <div>
                  <p className="text-sm font-medium">{customer.name}</p>
                  <p className="text-xs text-muted-foreground">{customer.companyName}</p>
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-red-600">{customer.currentBalance.toLocaleString()} ر.س</p>
                  <p className="text-xs text-muted-foreground">حد: {customer.creditLimit.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default AccountantDashboard;
