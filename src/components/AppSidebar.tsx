
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
} from '@/components/ui/sidebar';
import { 
  LayoutDashboard, Package, Users, ClipboardList, TrendingUp, FileText, Settings,
  Building2, LogOut, ChefHat, RotateCcw, Factory, ShieldCheck, Warehouse,
  DollarSign, Eye, Layers, CalendarDays, Truck, Store, ShoppingCart
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useAljoudiaStore } from '@/store/aljoudiaStore';

const AppSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const logout = useAljoudiaStore(state => state.logout);

  const handleLogout = () => {
    logout();
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  const mainMenuItems = [
    { title: 'لوحة التحكم', url: '/dashboard', icon: LayoutDashboard },
    { title: 'المتابعة المباشرة', url: '/admin/live-operations', icon: Eye },
    { title: 'الطلبات', url: '/admin/orders', icon: ClipboardList, badge: '9+' },
    { title: 'ملخص الطلبات', url: '/admin/order-review', icon: FileText },
    { title: 'تعديل الطلبات', url: '/admin/orders-edit', icon: ClipboardList },
    { title: 'المرتجعات', url: '/admin/returns-management', icon: RotateCcw, badge: '3' },
    { title: 'الطلبات المخصصة', url: '/admin/custom-orders', icon: ClipboardList },
  ];

  const productionItems = [
    { title: 'إدارة الإنتاج', url: '/admin/production', icon: Factory },
    { title: 'إدارة الإنتاج (تفصيلية)', url: '/admin/production-management', icon: CalendarDays },
    { title: 'جدولة الإنتاج', url: '/admin/production-schedule', icon: CalendarDays },
    { title: 'مخزون المصنع', url: '/admin/factory-inventory', icon: Warehouse },
    { title: 'حركة المخزون', url: '/admin/inventory-movements', icon: Truck },
    { title: 'مراجعة الإنتاج', url: '/admin/production-review', icon: Eye },
    { title: 'المنتجات المتاحة', url: '/admin/available-products', icon: Package },
    { title: 'قنوات البيع والأسعار', url: '/admin/product-channels', icon: Store },
    { title: 'التعبئة والشحن', url: '/admin/packing', icon: Truck },
    { title: 'إدارة مبيعات المصنع', url: '/admin/factory-sales', icon: ShoppingCart },
  ];

  const managementItems = [
    { title: 'إدارة المنتجات', url: '/admin/products', icon: Package },
    { title: 'إدارة الفروع', url: '/admin/branches', icon: Building2 },
    { title: 'إدارة الشيفات', url: '/admin/chefs', icon: ChefHat },
    { title: 'الأقسام', url: '/admin/departments', icon: Layers },
    { title: 'المستخدمين', url: '/admin/users', icon: Users },
    { title: 'عملاء الجملة', url: '/admin/wholesale', icon: Truck },
    { title: 'لوحة المبيعات', url: '/sales/portal', icon: ShoppingCart },
  ];

  const reportsItems = [
    { title: 'التقارير اليومية', url: '/admin/reports/daily', icon: FileText },
    { title: 'تقارير المبيعات', url: '/admin/reports/sales', icon: TrendingUp },
    { title: 'تقارير المخزون', url: '/admin/reports/inventory', icon: Package },
    { title: 'تقارير المرتجعات', url: '/admin/reports/returns', icon: RotateCcw },
    { title: 'تقارير الطلبات المخصصة', url: '/admin/reports/custom-orders', icon: DollarSign },
  ];

  const settingsItems = [
    { title: 'إعدادات النظام', url: '/admin/settings', icon: Settings },
    { title: 'إدارة الصلاحيات', url: '/admin/permissions', icon: ShieldCheck },
    { title: 'إعدادات الفروع', url: '/admin/branch-settings', icon: Building2 },
  ];

  const renderGroup = (label: string, items: typeof mainMenuItems) => (
    <SidebarGroup>
      <SidebarGroupLabel className="text-slate-700 font-semibold">{label}</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.url}>
              <SidebarMenuButton
                asChild
                isActive={location.pathname === item.url}
                className="hover:bg-slate-50 data-[active=true]:bg-slate-100 data-[active=true]:text-slate-800"
              >
                <Link to={item.url} className="flex items-center gap-3">
                  <item.icon className="w-4 h-4" />
                  <span className="whitespace-nowrap flex-1">{item.title}</span>
                  {'badge' in item && item.badge && (
                    <Badge className="bg-primary text-primary-foreground text-xs">{item.badge}</Badge>
                  )}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );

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
        {renderGroup('الطلبات والعمليات', mainMenuItems)}
        {renderGroup('الإنتاج والمخزون', productionItems)}
        {renderGroup('الإدارة', managementItems)}
        {renderGroup('التقارير', reportsItems)}
        {renderGroup('الإعدادات', settingsItems)}
      </SidebarContent>

      <SidebarFooter className="border-t border-slate-100 p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className="hover:bg-red-50 hover:text-red-700" onClick={handleLogout}>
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
