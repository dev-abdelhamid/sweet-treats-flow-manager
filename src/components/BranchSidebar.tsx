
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
  Calendar,
  Eye,
  LogOut
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const BranchSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  const mainMenuItems = [
    {
      title: 'لوحة التحكم',
      url: '/branch/dashboard',
      icon: LayoutDashboard,
    },
    {
      title: 'طلبات جديدة',
      url: '/branch/new-orders',
      icon: ShoppingCart,
      badge: '12',
    },
    {
      title: 'إنشاء طلب مخصص',
      url: '/branch/custom-order',
      icon: Calendar,
    },
    {
      title: 'الطلبات المخصصة',
      url: '/branch/custom-orders',
      icon: Eye,
      badge: '5',
    },
    {
      title: 'متابعة الطلبات',
      url: '/branch/order-tracking',
      icon: Eye,
    },
    {
      title: 'إدارة العملاء',
      url: '/branch/customers',
      icon: Users,
    },
    {
      title: 'المخزون المحلي',
      url: '/branch/inventory',
      icon: Package,
    },
    {
      title: 'المبيعات اليومية',
      url: '/branch/daily-sales',
      icon: TrendingUp,
    },
    {
      title: 'الجدول الزمني',
      url: '/branch/schedule',
      icon: Calendar,
    },
  ];

  return (
    <Sidebar side="right" className="border-l border-purple-200">
      <SidebarHeader className="border-b border-purple-100 p-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
            <Building2 className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-purple-800">فرع الرياض</h2>
            <p className="text-xs text-purple-600">إدارة الفرع</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-purple-700 font-semibold">
            إدارة الفرع
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location.pathname === item.url}
                    className="hover:bg-purple-50 data-[active=true]:bg-purple-100 data-[active=true]:text-purple-800"
                  >
                    <Link to={item.url} className="flex items-center gap-3">
                      <item.icon className="w-4 h-4" />
                      <span className="whitespace-nowrap">{item.title}</span>
                      {item.badge && (
                        <Badge className="bg-green-500 text-white text-xs">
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
      </SidebarContent>

      <SidebarFooter className="border-t border-purple-100 p-4">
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

export default BranchSidebar;
