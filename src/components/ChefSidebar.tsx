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
  ChefHat, 
  ClipboardList, 
  Clock,
  Package,
  CheckCircle,
  LogOut
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const ChefSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  const mainMenuItems = [
    {
      title: 'لوحة التحكم',
      url: '/chef/dashboard',
      icon: LayoutDashboard,
    },
    {
      title: 'الطلبات المعتمدة',
      url: '/chef/approved-orders',
      icon: CheckCircle,
      badge: '5',
    },
    {
      title: 'الطلبات قيد التحضير',
      url: '/chef/orders-in-progress',
      icon: Clock,
      badge: '3',
    },
    {
      title: 'الطلبات المكتملة',
      url: '/chef/completed-orders',
      icon: ClipboardList,
    },
    {
      title: 'إدارة الوصفات',
      url: '/chef/recipes',
      icon: ChefHat,
    },
    {
      title: 'المواد الخام',
      url: '/chef/ingredients',
      icon: Package,
    },
  ];

  return (
    <Sidebar side="right" className="border-l border-orange-200">
      <SidebarHeader className="border-b border-orange-100 p-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
            <ChefHat className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-orange-800">شيف الحلويات</h2>
            <p className="text-xs text-orange-600">تنفيذ الطلبات</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-orange-700 font-semibold">
            إدارة الطلبات
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location.pathname === item.url}
                    className="hover:bg-orange-50 data-[active=true]:bg-orange-100 data-[active=true]:text-orange-800"
                  >
                    <Link to={item.url} className="flex items-center gap-3">
                      <item.icon className="w-4 h-4" />
                      <span className="whitespace-nowrap">{item.title}</span>
                      {item.badge && (
                        <Badge className="bg-red-500 text-white text-xs">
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

      <SidebarFooter className="border-t border-orange-100 p-4">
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

export default ChefSidebar;
