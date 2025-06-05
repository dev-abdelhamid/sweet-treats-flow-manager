
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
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
  Package, 
  Building2, 
  ClipboardList, 
  Users, 
  ChefHat,
  FileText,
  Settings,
  LogOut,
  Plus,
  CheckCircle,
  Clock
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const AppSidebar = () => {
  const location = useLocation();

  const mainMenuItems = [
    {
      title: 'لوحة التحكم',
      url: '/dashboard',
      icon: LayoutDashboard,
    },
    {
      title: 'إدارة المنتجات',
      url: '/admin/products',
      icon: Package,
    },
    {
      title: 'إضافة منتج',
      url: '/admin/add-product',
      icon: Plus,
    },
    {
      title: 'إدارة الفروع',
      url: '/admin/branches',
      icon: Building2,
    },
    {
      title: 'طلبات الفروع',
      url: '/admin/orders',
      icon: ClipboardList,
      badge: '7',
    },
    {
      title: 'مراجعة الطلبات',
      url: '/admin/order-review',
      icon: CheckCircle,
      badge: '3',
    },
    {
      title: 'الشيفات',
      url: '/admin/chefs',
      icon: ChefHat,
    },
    {
      title: 'المستخدمين',
      url: '/admin/users',
      icon: Users,
    },
  ];

  const reportMenuItems = [
    {
      title: 'التقارير اليومية',
      url: '/admin/reports/daily',
      icon: FileText,
    },
    {
      title: 'تقارير المبيعات',
      url: '/admin/reports/sales',
      icon: FileText,
    },
    {
      title: 'تقارير المخزون',
      url: '/admin/reports/inventory',
      icon: FileText,
    },
  ];

  const systemMenuItems = [
    {
      title: 'الإعدادات',
      url: '/admin/settings',
      icon: Settings,
    },
  ];

  return (
    <Sidebar side="right" className="border-r border-emerald-200">
      <SidebarHeader className="border-b border-emerald-100 p-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">حل</span>
          </div>
          <div>
            <h2 className="font-bold text-emerald-800">نظام الحلويات</h2>
            <p className="text-xs text-emerald-600">الإدارة المركزية</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-emerald-700 font-semibold">
            الإدارة الرئيسية
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location.pathname === item.url}
                    className="hover:bg-emerald-50 data-[active=true]:bg-emerald-100 data-[active=true]:text-emerald-800"
                  >
                    <Link to={item.url} className="flex items-center gap-3">
                      <item.icon className="w-4 h-4" />
                      <span className="whitespace-nowrap">{item.title}</span>
                      {item.badge && (
                        <Badge className="bg-orange-500 text-white text-xs">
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
          <SidebarGroupLabel className="text-emerald-700 font-semibold">
            التقارير والإحصائيات
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {reportMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location.pathname === item.url}
                    className="hover:bg-emerald-50 data-[active=true]:bg-emerald-100 data-[active=true]:text-emerald-800"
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
          <SidebarGroupLabel className="text-emerald-700 font-semibold">
            النظام
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {systemMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location.pathname === item.url}
                    className="hover:bg-emerald-50 data-[active=true]:bg-emerald-100 data-[active=true]:text-emerald-800"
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

      <SidebarFooter className="border-t border-emerald-100 p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className="hover:bg-red-50 hover:text-red-700">
              <LogOut className="w-4 h-4" />
              <span className="whitespace-nowrap">تسجيل الخروج</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <div className="mt-2 text-xs text-emerald-600 text-center">
          إصدار 1.0.0
        </div>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
