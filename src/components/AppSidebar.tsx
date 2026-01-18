
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { 
  LayoutDashboard, 
  Building2, 
  ShoppingCart, 
  Users,
  Package,
  TrendingUp,
  Settings,
  FileText,
  ShieldCheck,
  ClipboardList,
  Factory,
  LogOut,
  Cake,
  BarChart3
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const AppSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  const mainMenuItems = [
    { title: 'لوحة التحكم', url: '/dashboard', icon: LayoutDashboard },
    { title: 'إدارة الإنتاج', url: '/admin/production', icon: Factory },
    { title: 'مخزون المصنع', url: '/admin/factory-inventory', icon: Package, badge: 'جديد' },
    { title: 'مراجعة طلبات الإنتاج', url: '/admin/production-review', icon: ClipboardList },
    { title: 'إدارة المنتجات', url: '/admin/products', icon: Package },
    { title: 'طلبات الفروع', url: '/admin/orders', icon: ShoppingCart },
    { title: 'تعديل الطلبات', url: '/admin/orders-edit', icon: ClipboardList },
    { title: 'الطلبات المخصصة', url: '/admin/custom-orders', icon: Cake, badge: 'جديد' },
    { title: 'إدارة المرتجعات', url: '/admin/returns-management', icon: Package },
  ];

  const managementItems = [
    { title: 'إدارة الفروع', url: '/admin/branches', icon: Building2 },
    { title: 'إدارة الشيفات', url: '/admin/chefs', icon: Users },
    { title: 'إدارة الأقسام', url: '/admin/departments', icon: Building2 },
    { title: 'إدارة عملاء الجملة', url: '/admin/wholesale', icon: Users },
    { title: 'المنتجات المتاحة', url: '/admin/available-products', icon: Package },
    { title: 'إدارة المستخدمين', url: '/admin/users', icon: Users },
  ];

  const reportsItems = [
    {
      title: 'التقارير اليومية',
      url: '/admin/reports/daily',
      icon: FileText,
    },
    {
      title: 'تقارير المبيعات',
      url: '/admin/reports/sales',
      icon: TrendingUp,
    },
    {
      title: 'تقارير المخزون',
      url: '/admin/reports/inventory',
      icon: Package,
    },
    {
      title: 'تقارير المرتجعات',
      url: '/admin/reports/returns',
      icon: Package,
    },
    {
      title: 'تقارير الطلبات المخصصة',
      url: '/admin/reports/custom-orders',
      icon: BarChart3,
    },
  ];

  const settingsItems = [
    {
      title: 'إعدادات النظام',
      url: '/admin/settings',
      icon: Settings,
    },
    {
      title: 'إدارة الصلاحيات',
      url: '/admin/permissions',
      icon: ShieldCheck,
    },
    {
      title: 'إعدادات الفروع',
      url: '/admin/branch-settings',
      icon: Building2,
    },
  ];

  return (
    <Sidebar side="right" className="border-l border-slate-200">
      <SidebarHeader className="border-b border-slate-100 p-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <Building2 className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-slate-800">الإدارة العامة</h2>
            <p className="text-xs text-slate-600">نظام إدارة الحلويات</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-slate-700 font-semibold">
            العمليات الرئيسية
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location.pathname === item.url}
                    className="hover:bg-slate-50 data-[active=true]:bg-slate-100 data-[active=true]:text-slate-800"
                  >
                    <Link to={item.url} className="flex items-center gap-3">
                      <item.icon className="w-4 h-4" />
                      <span className="whitespace-nowrap flex-1">{item.title}</span>
                      {item.badge && (
                        <Badge className="bg-primary text-primary-foreground text-xs">
                          {item.badge}
                        </Badge>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-slate-700 font-semibold">
            إدارة الموارد
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {managementItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location.pathname === item.url}
                    className="hover:bg-slate-50 data-[active=true]:bg-slate-100 data-[active=true]:text-slate-800"
                  >
                    <Link to={item.url} className="flex items-center gap-3">
                      <item.icon className="w-4 h-4" />
                      <span className="whitespace-nowrap">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-slate-700 font-semibold">
            التقارير والإحصائيات
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {reportsItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location.pathname === item.url}
                    className="hover:bg-slate-50 data-[active=true]:bg-slate-100 data-[active=true]:text-slate-800"
                  >
                    <Link to={item.url} className="flex items-center gap-3">
                      <item.icon className="w-4 h-4" />
                      <span className="whitespace-nowrap">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-slate-700 font-semibold">
            الإعدادات
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {settingsItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location.pathname === item.url}
                    className="hover:bg-slate-50 data-[active=true]:bg-slate-100 data-[active=true]:text-slate-800"
                  >
                    <Link to={item.url} className="flex items-center gap-3">
                      <item.icon className="w-4 h-4" />
                      <span className="whitespace-nowrap">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-slate-100 p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton 
              className="hover:bg-red-50 hover:text-red-700"
              onClick={handleLogout}
            >
              <LogOut className="w-4 h-4" />
              <span className="whitespace-nowrap">تسجيل الخروج</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
