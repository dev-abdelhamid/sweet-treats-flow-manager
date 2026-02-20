
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
} from '@/components/ui/sidebar';
import { 
  LayoutDashboard, Settings, ClipboardList, CheckCircle, Users, Package,
  TrendingUp, RotateCcw, FileText, LogOut, Factory, Eye, Building2, 
  BarChart3, AlertTriangle, Shield, Truck, CalendarDays, Warehouse
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const TechnicalSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  const mainMenuItems = [
    { title: 'لوحة التحكم', url: '/technical/dashboard', icon: LayoutDashboard },
    { title: 'اعتماد الطلبات', url: '/technical/order-approval', icon: CheckCircle, badge: '8' },
    { title: 'مراجعة الطلبات', url: '/admin/order-review', icon: ClipboardList },
    { title: 'طلبات الفروع', url: '/admin/orders', icon: Building2 },
    { title: 'إدارة المرتجعات', url: '/admin/returns-management', icon: RotateCcw, badge: '3' },
  ];

  const productionItems = [
    { title: 'إدارة الإنتاج', url: '/admin/production', icon: Factory },
    { title: 'جدولة الإنتاج', url: '/admin/production-schedule', icon: CalendarDays },
    { title: 'مخزون المصنع', url: '/admin/factory-inventory', icon: Warehouse },
    { title: 'حركة المخزون', url: '/admin/inventory-movements', icon: Truck },
    { title: 'مراجعة الإنتاج', url: '/admin/production-review', icon: Eye },
    { title: 'إدارة المنتجات', url: '/admin/products', icon: Package },
  ];

  const reportsItems = [
    { title: 'التقارير اليومية', url: '/admin/reports/daily', icon: FileText },
    { title: 'تقارير المبيعات', url: '/admin/reports/sales', icon: TrendingUp },
    { title: 'تقارير المخزون', url: '/admin/reports/inventory', icon: Package },
    { title: 'تقارير المرتجعات', url: '/admin/reports/returns', icon: RotateCcw },
  ];

  const renderGroup = (label: string, items: typeof mainMenuItems) => (
    <SidebarGroup>
      <SidebarGroupLabel className="text-blue-700 font-semibold">{label}</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                isActive={location.pathname === item.url}
                className="hover:bg-blue-50 data-[active=true]:bg-blue-100 data-[active=true]:text-blue-800"
              >
                <Link to={item.url} className="flex items-center gap-3">
                  <item.icon className="w-4 h-4" />
                  <span className="whitespace-nowrap flex-1">{item.title}</span>
                  {'badge' in item && item.badge && (
                    <Badge className="bg-orange-500 text-white text-xs">{item.badge}</Badge>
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
    <Sidebar side="right" className="border-l border-blue-200">
      <SidebarHeader className="border-b border-blue-100 p-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <Shield className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-blue-800">الإدارة الفنية</h2>
            <p className="text-xs text-blue-600">الإشراف والاعتماد</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {renderGroup('العمليات الأساسية', mainMenuItems)}
        {renderGroup('الإنتاج والمخزون', productionItems)}
        {renderGroup('التقارير', reportsItems)}
      </SidebarContent>

      <SidebarFooter className="border-t border-blue-100 p-4">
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

export default TechnicalSidebar;
