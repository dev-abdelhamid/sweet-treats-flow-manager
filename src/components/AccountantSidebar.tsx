import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarHeader, SidebarFooter
} from '@/components/ui/sidebar';
import { 
  LayoutDashboard, BarChart3, FileText, Users, Receipt, 
  LogOut, Building2, Calculator, Wallet
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAljoudiaStore } from '@/store/aljoudiaStore';

const AccountantSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const logout = useAljoudiaStore(s => s.logout);

  const handleLogout = () => {
    logout();
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  const menuItems = [
    { title: 'لوحة التحكم', icon: LayoutDashboard, path: '/accountant/dashboard' },
    { title: 'التقارير المالية', icon: BarChart3, path: '/accountant/financial-reports' },
  ];

  return (
    <Sidebar side="right" className="border-l">
      <SidebarHeader className="p-4 border-b">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Calculator className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h2 className="font-bold text-sm">نظام المحاسبة</h2>
            <p className="text-xs text-muted-foreground">الجودية للحلويات</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>القائمة الرئيسية</SidebarGroupLabel>
          <SidebarMenu>
            {menuItems.map(item => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <SidebarMenuItem key={item.path}>
                  <SidebarMenuButton onClick={() => navigate(item.path)} isActive={isActive}>
                    <Icon className="w-4 h-4" />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t">
        <Button variant="ghost" className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50" onClick={handleLogout}>
          <LogOut className="w-4 h-4 ml-2" />
          تسجيل الخروج
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AccountantSidebar;
