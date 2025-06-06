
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
  ClipboardList, 
  CheckCircle,
  FileText,
  PieChart,
  LogOut
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const TechnicalSidebar = () => {
  const location = useLocation();

  const mainMenuItems = [
    {
      title: 'لوحة التحكم',
      url: '/dashboard',
      icon: LayoutDashboard,
    },
    {
      title: 'مراجعة المنتجات',
      url: '/admin/products',
      icon: Package,
    },
    {
      title: 'طلبات الفروع',
      url: '/admin/orders',
      icon: ClipboardList,
      badge: '7',
    },
    {
      title: 'مراجعة واعتماد الطلبات',
      url: '/admin/order-review',
      icon: CheckCircle,
      badge: '3',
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
      icon: PieChart,
    },
    {
      title: 'تقارير المخزون',
      url: '/admin/reports/inventory',
      icon: Package,
    },
  ];

  return (
    <Sidebar side="right" className="border-l border-emerald-200">
      <SidebarHeader className="border-b border-emerald-100 p-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">ت</span>
          </div>
          <div>
            <h2 className="font-bold text-blue-800">المدير الفني</h2>
            <p className="text-xs text-blue-600">مراجعة واعتماد</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-blue-700 font-semibold">
            المهام الأساسية
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location.pathname === item.url}
                    className="hover:bg-blue-50 data-[active=true]:bg-blue-100 data-[active=true]:text-blue-800"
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
          <SidebarGroupLabel className="text-blue-700 font-semibold">
            التقارير والإحصائيات
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {reportMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location.pathname === item.url}
                    className="hover:bg-blue-50 data-[active=true]:bg-blue-100 data-[active=true]:text-blue-800"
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

      <SidebarFooter className="border-t border-blue-100 p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className="hover:bg-red-50 hover:text-red-700">
              <LogOut className="w-4 h-4" />
              <span className="whitespace-nowrap">تسجيل الخروج</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

export default TechnicalSidebar;
