import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  Download, FileText, DollarSign, TrendingUp, Building2, 
  Users, BarChart3, ArrowUpRight, ArrowDownRight, Wallet,
  Receipt, Calculator, Printer
} from 'lucide-react';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line, PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { useAljoudiaStore } from '@/store/aljoudiaStore';
import { initialWholesaleCustomers, initialWholesaleInvoices, initialWholesaleOrders, initialWholesalePayments } from '@/data/wholesaleCustomers';

const FinancialReports = () => {
  const [period, setPeriod] = useState('monthly');
  const [selectedBranch, setSelectedBranch] = useState('all');
  const branches = useAljoudiaStore(s => s.branches);
  const orders = useAljoudiaStore(s => s.orders);
  const products = useAljoudiaStore(s => s.products);

  // Revenue data per month
  const monthlyRevenue = [
    { month: 'يناير', branchSales: 85000, wholesale: 45000, online: 12000, expenses: 35000 },
    { month: 'فبراير', branchSales: 92000, wholesale: 52000, online: 15000, expenses: 38000 },
    { month: 'مارس', branchSales: 78000, wholesale: 48000, online: 11000, expenses: 32000 },
    { month: 'أبريل', branchSales: 105000, wholesale: 61000, online: 18000, expenses: 42000 },
    { month: 'مايو', branchSales: 98000, wholesale: 55000, online: 14000, expenses: 40000 },
    { month: 'يونيو', branchSales: 115000, wholesale: 68000, online: 22000, expenses: 45000 },
  ];

  const branchRevenue = branches.map((b, i) => ({
    branch: b.name,
    revenue: [95400, 82300, 67200, 78600][i] || 50000,
    orders: b.totalOrders,
    returns: b.totalReturns,
    netRevenue: [93100, 80500, 66000, 76200][i] || 48000,
  }));

  const expenseCategories = [
    { name: 'رواتب', value: 45, color: 'hsl(var(--primary))' },
    { name: 'مواد خام', value: 25, color: 'hsl(210, 70%, 50%)' },
    { name: 'إيجارات', value: 15, color: 'hsl(45, 90%, 50%)' },
    { name: 'مصاريف تشغيل', value: 10, color: 'hsl(280, 60%, 50%)' },
    { name: 'أخرى', value: 5, color: 'hsl(0, 70%, 50%)' },
  ];

  const totalBranchRevenue = branchRevenue.reduce((s, b) => s + b.revenue, 0);
  const totalWholesaleRevenue = initialWholesaleInvoices.reduce((s, inv) => s + inv.total, 0);
  const totalReceivables = initialWholesaleCustomers.reduce((s, c) => s + c.currentBalance, 0);
  const totalExpenses = monthlyRevenue.reduce((s, m) => s + m.expenses, 0);

  const chartConfig = {
    branchSales: { label: "مبيعات الفروع", color: "hsl(142, 76%, 36%)" },
    wholesale: { label: "مبيعات الجملة", color: "hsl(210, 70%, 50%)" },
    online: { label: "مبيعات الموقع", color: "hsl(280, 60%, 50%)" },
    expenses: { label: "المصروفات", color: "hsl(0, 70%, 50%)" },
    revenue: { label: "الإيرادات", color: "hsl(142, 76%, 36%)" },
  };

  return (
    <DashboardLayout title="التقارير المالية" subtitle="تحليل شامل للإيرادات والمصروفات">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { title: 'إجمالي الإيرادات', value: `${(totalBranchRevenue + totalWholesaleRevenue).toLocaleString()} ر.س`, icon: DollarSign, change: '+18%', color: 'bg-green-100 text-green-600' },
          { title: 'إجمالي المصروفات', value: `${totalExpenses.toLocaleString()} ر.س`, icon: TrendingUp, change: '+5%', color: 'bg-red-100 text-red-600' },
          { title: 'صافي الربح', value: `${(totalBranchRevenue + totalWholesaleRevenue - totalExpenses).toLocaleString()} ر.س`, icon: Calculator, change: '+22%', color: 'bg-blue-100 text-blue-600' },
          { title: 'الذمم المدينة', value: `${totalReceivables.toLocaleString()} ر.س`, icon: Wallet, change: `${initialWholesaleCustomers.length} عملاء`, color: 'bg-amber-100 text-amber-600' },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <Card key={i}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-xl font-bold mt-1">{stat.value}</p>
                    <span className="text-xs text-muted-foreground">{stat.change}</span>
                  </div>
                  <div className={`p-3 rounded-lg ${stat.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-4 items-end">
            <div>
              <label className="text-sm font-medium mb-1 block">الفترة:</label>
              <Select value={period} onValueChange={setPeriod}>
                <SelectTrigger className="w-[140px]"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">يومي</SelectItem>
                  <SelectItem value="weekly">أسبوعي</SelectItem>
                  <SelectItem value="monthly">شهري</SelectItem>
                  <SelectItem value="yearly">سنوي</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">الفرع:</label>
              <Select value={selectedBranch} onValueChange={setSelectedBranch}>
                <SelectTrigger className="w-[160px]"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">جميع الفروع</SelectItem>
                  {branches.map(b => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <Button variant="outline"><Download className="w-4 h-4 ml-2" /> تصدير Excel</Button>
            <Button variant="outline"><Printer className="w-4 h-4 ml-2" /> طباعة</Button>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="revenue" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="revenue">الإيرادات</TabsTrigger>
          <TabsTrigger value="expenses">المصروفات</TabsTrigger>
          <TabsTrigger value="branches">الفروع</TabsTrigger>
          <TabsTrigger value="receivables">الذمم المدينة</TabsTrigger>
        </TabsList>

        {/* Revenue Tab */}
        <TabsContent value="revenue" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader><CardTitle>اتجاه الإيرادات الشهرية</CardTitle></CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px] w-full">
                  <LineChart data={monthlyRevenue}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line type="monotone" dataKey="branchSales" stroke="hsl(142, 76%, 36%)" strokeWidth={2} name="مبيعات الفروع" />
                    <Line type="monotone" dataKey="wholesale" stroke="hsl(210, 70%, 50%)" strokeWidth={2} name="مبيعات الجملة" />
                    <Line type="monotone" dataKey="online" stroke="hsl(280, 60%, 50%)" strokeWidth={2} name="مبيعات الموقع" />
                  </LineChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>مقارنة القنوات</CardTitle></CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px] w-full">
                  <BarChart data={monthlyRevenue}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="branchSales" fill="hsl(142, 76%, 36%)" radius={[4, 4, 0, 0]} name="فروع" />
                    <Bar dataKey="wholesale" fill="hsl(210, 70%, 50%)" radius={[4, 4, 0, 0]} name="جملة" />
                    <Bar dataKey="online" fill="hsl(280, 60%, 50%)" radius={[4, 4, 0, 0]} name="موقع" />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Expenses Tab */}
        <TabsContent value="expenses" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader><CardTitle>توزيع المصروفات</CardTitle></CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px] w-full">
                  <RechartsPieChart>
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Pie data={expenseCategories} cx="50%" cy="50%" outerRadius={100} dataKey="value" nameKey="name">
                      {expenseCategories.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                  </RechartsPieChart>
                </ChartContainer>
                <div className="mt-4 space-y-2">
                  {expenseCategories.map((item, i) => (
                    <div key={i} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded" style={{ backgroundColor: item.color }} />
                        <span>{item.name}</span>
                      </div>
                      <span className="font-medium">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>الإيرادات مقابل المصروفات</CardTitle></CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px] w-full">
                  <BarChart data={monthlyRevenue.map(m => ({
                    month: m.month,
                    revenue: m.branchSales + m.wholesale + m.online,
                    expenses: m.expenses,
                  }))}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="revenue" fill="hsl(142, 76%, 36%)" radius={[4, 4, 0, 0]} name="الإيرادات" />
                    <Bar dataKey="expenses" fill="hsl(0, 70%, 50%)" radius={[4, 4, 0, 0]} name="المصروفات" />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Branches Tab */}
        <TabsContent value="branches" className="space-y-6">
          <Card>
            <CardHeader><CardTitle>أداء الفروع المالي</CardTitle></CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[300px] w-full mb-6">
                <BarChart data={branchRevenue}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="branch" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="revenue" fill="hsl(142, 76%, 36%)" radius={[4, 4, 0, 0]} name="الإيرادات" />
                  <Bar dataKey="netRevenue" fill="hsl(210, 70%, 50%)" radius={[4, 4, 0, 0]} name="صافي الإيراد" />
                </BarChart>
              </ChartContainer>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>الفرع</TableHead>
                    <TableHead>الإيرادات</TableHead>
                    <TableHead>عدد الطلبات</TableHead>
                    <TableHead>المرتجعات</TableHead>
                    <TableHead>صافي الإيراد</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {branchRevenue.map((b, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium">{b.branch}</TableCell>
                      <TableCell>{b.revenue.toLocaleString()} ر.س</TableCell>
                      <TableCell>{b.orders}</TableCell>
                      <TableCell>{b.returns}</TableCell>
                      <TableCell className="font-bold text-green-600">{b.netRevenue.toLocaleString()} ر.س</TableCell>
                    </TableRow>
                  ))}
                  <TableRow className="bg-muted/50 font-bold">
                    <TableCell>الإجمالي</TableCell>
                    <TableCell>{branchRevenue.reduce((s, b) => s + b.revenue, 0).toLocaleString()} ر.س</TableCell>
                    <TableCell>{branchRevenue.reduce((s, b) => s + b.orders, 0)}</TableCell>
                    <TableCell>{branchRevenue.reduce((s, b) => s + b.returns, 0)}</TableCell>
                    <TableCell className="text-green-600">{branchRevenue.reduce((s, b) => s + b.netRevenue, 0).toLocaleString()} ر.س</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Receivables Tab */}
        <TabsContent value="receivables" className="space-y-6">
          <Card>
            <CardHeader><CardTitle>كشف حساب عملاء الجملة</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>كود</TableHead>
                    <TableHead>العميل</TableHead>
                    <TableHead>الشركة</TableHead>
                    <TableHead>المشتريات</TableHead>
                    <TableHead>المدفوع</TableHead>
                    <TableHead>الرصيد</TableHead>
                    <TableHead>حد الائتمان</TableHead>
                    <TableHead>الحالة</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {initialWholesaleCustomers.map((c, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-mono text-xs">{c.code}</TableCell>
                      <TableCell className="font-medium">{c.name}</TableCell>
                      <TableCell>{c.companyName || '-'}</TableCell>
                      <TableCell>{c.totalPurchases.toLocaleString()} ر.س</TableCell>
                      <TableCell>{c.totalPaid.toLocaleString()} ر.س</TableCell>
                      <TableCell className="font-bold text-red-600">{c.currentBalance.toLocaleString()} ر.س</TableCell>
                      <TableCell>{c.creditLimit.toLocaleString()} ر.س</TableCell>
                      <TableCell>
                        <Badge variant={c.currentBalance > c.creditLimit * 0.8 ? 'destructive' : 'default'}>
                          {c.currentBalance > c.creditLimit * 0.8 ? 'قريب من الحد' : 'طبيعي'}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                  <TableRow className="bg-muted/50 font-bold">
                    <TableCell colSpan={3}>الإجمالي</TableCell>
                    <TableCell>{initialWholesaleCustomers.reduce((s, c) => s + c.totalPurchases, 0).toLocaleString()} ر.س</TableCell>
                    <TableCell>{initialWholesaleCustomers.reduce((s, c) => s + c.totalPaid, 0).toLocaleString()} ر.س</TableCell>
                    <TableCell className="text-red-600">{totalReceivables.toLocaleString()} ر.س</TableCell>
                    <TableCell>{initialWholesaleCustomers.reduce((s, c) => s + c.creditLimit, 0).toLocaleString()} ر.س</TableCell>
                    <TableCell />
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Invoices */}
          <Card>
            <CardHeader><CardTitle>الفواتير المعلقة</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>رقم الفاتورة</TableHead>
                    <TableHead>العميل</TableHead>
                    <TableHead>المبلغ</TableHead>
                    <TableHead>المدفوع</TableHead>
                    <TableHead>المتبقي</TableHead>
                    <TableHead>تاريخ الاستحقاق</TableHead>
                    <TableHead>الحالة</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {initialWholesaleInvoices.map((inv, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-mono">{inv.invoiceNumber}</TableCell>
                      <TableCell>{inv.customerName}</TableCell>
                      <TableCell>{inv.total.toLocaleString()} ر.س</TableCell>
                      <TableCell>{inv.paidAmount.toLocaleString()} ر.س</TableCell>
                      <TableCell className="font-bold text-red-600">{inv.remainingAmount.toLocaleString()} ر.س</TableCell>
                      <TableCell>{new Date(inv.dueDate).toLocaleDateString('ar-SA')}</TableCell>
                      <TableCell>
                        <Badge variant={inv.status === 'paid' ? 'default' : inv.status === 'overdue' ? 'destructive' : 'secondary'}>
                          {inv.status === 'paid' ? 'مدفوعة' : inv.status === 'partial' ? 'جزئية' : inv.status === 'overdue' ? 'متأخرة' : inv.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
};

export default FinancialReports;
