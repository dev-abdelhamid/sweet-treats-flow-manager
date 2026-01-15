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
  LogOut,
  Cake,
  PlusCircle,
  ClipboardList,
  Truck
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
      title: 'إنشاء طلب للمصنع',
      url: '/branch/create-order',
      icon: PlusCircle,
    },
  ];

  const customOrderItems = [
    {
      title: 'إنشاء طلب مخصص',
      url: '/branch/custom-order-create',
      icon: Cake,
    },
    {
      title: 'الطلبات المخصصة',
      url: '/branch/custom-orders',
      icon: ClipboardList,
      badge: '5',
    },
    {
      title: 'تتبع الطلبات المخصصة',
      url: '/branch/custom-orders-tracking',
      icon: Eye,
    },
  ];

  const managementItems = [
    {
      title: 'متابعة الطلبات',
      url: '/branch/order-tracking',
      icon: Truck,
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
    <Sidebar side="right" className="border-l border-primary/20">
      <SidebarHeader className="border-b border-primary/10 p-4 bg-gradient-to-r from-primary/5 to-transparent">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Building2 className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h2 className="font-bold text-foreground">فرع الرياض</h2>
            <p className="text-xs text-muted-foreground">إدارة الفرع</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {/* Main Menu */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-primary font-semibold">
            القائمة الرئيسية
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location.pathname === item.url}
                    className="hover:bg-primary/10 data-[active=true]:bg-primary/15 data-[active=true]:text-primary"
                  >
                    <Link to={item.url} className="flex items-center gap-3">
                      <item.icon className="w-4 h-4" />
                      <span className="whitespace-nowrap">{item.title}</span>
                      {item.badge && (
                        <Badge className="bg-primary text-primary-foreground text-xs ms-auto">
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

        {/* Custom Orders */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-primary font-semibold">
            الطلبات المخصصة
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {customOrderItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location.pathname === item.url}
                    className="hover:bg-primary/10 data-[active=true]:bg-primary/15 data-[active=true]:text-primary"
                  >
                    <Link to={item.url} className="flex items-center gap-3">
                      <item.icon className="w-4 h-4" />
                      <span className="whitespace-nowrap">{item.title}</span>
                      {item.badge && (
                        <Badge className="bg-accent text-accent-foreground text-xs ms-auto">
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

        {/* Management */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-primary font-semibold">
            الإدارة
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {managementItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location.pathname === item.url}
                    className="hover:bg-primary/10 data-[active=true]:bg-primary/15 data-[active=true]:text-primary"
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

      <SidebarFooter className="border-t border-primary/10 p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton 
              className="hover:bg-destructive/10 hover:text-destructive"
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
