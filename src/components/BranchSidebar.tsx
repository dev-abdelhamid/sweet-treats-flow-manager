import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAljoudiaStore } from '@/store/aljoudiaStore';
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
  Truck,
  CreditCard
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const ROLE_PERMISSIONS: Record<string, string[]> = {
  branch_manager: [
    '/branch/dashboard', '/branch/pos', '/branch/new-orders', '/branch/create-order',
    '/branch/custom-order-create', '/branch/custom-orders', '/branch/custom-orders-tracking',
    '/branch/order-tracking', '/branch/customers', '/branch/inventory',
    '/branch/daily-sales', '/branch/schedule',
  ],
  cashier: [
    '/branch/dashboard', '/branch/pos', '/branch/new-orders',
    '/branch/order-tracking', '/branch/customers', '/branch/daily-sales',
  ],
  sales: [
    '/branch/dashboard', '/branch/new-orders', '/branch/create-order',
    '/branch/custom-order-create', '/branch/custom-orders', '/branch/custom-orders-tracking',
    '/branch/order-tracking', '/branch/customers', '/branch/daily-sales',
  ],
  inventory_staff: [
    '/branch/dashboard', '/branch/inventory', '/branch/order-tracking',
  ],
};

const BranchSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const storeUser = useAljoudiaStore(state => state.currentUser);
  const storeLogout = useAljoudiaStore(state => state.logout);
  const localUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
  const user = storeUser || localUser;
  const userRole = user?.role || 'branch_manager';
  const allowed = ROLE_PERMISSIONS[userRole] || ROLE_PERMISSIONS.branch_manager;

  const handleLogout = () => {
    storeLogout();
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  const roleLabels: Record<string, string> = {
    branch_manager: 'مدير الفرع',
    cashier: 'كاشير',
    sales: 'موظف مبيعات',
    inventory_staff: 'أمين مخزون',
  };

  const allMainItems = [
    { title: 'لوحة التحكم', url: '/branch/dashboard', icon: LayoutDashboard },
    { title: 'نقطة البيع (POS)', url: '/branch/pos', icon: CreditCard, badge: 'جديد' },
    { title: 'طلبات جديدة', url: '/branch/new-orders', icon: ShoppingCart, badge: '12' },
    { title: 'إنشاء طلب للمصنع', url: '/branch/create-order', icon: PlusCircle },
  ];

  const allCustomOrderItems = [
    { title: 'إنشاء طلب مخصص', url: '/branch/custom-order-create', icon: Cake },
    { title: 'الطلبات المخصصة', url: '/branch/custom-orders', icon: ClipboardList, badge: '5' },
    { title: 'تتبع الطلبات المخصصة', url: '/branch/custom-orders-tracking', icon: Eye },
  ];

  const allManagementItems = [
    { title: 'متابعة الطلبات', url: '/branch/order-tracking', icon: Truck },
    { title: 'إدارة العملاء', url: '/branch/customers', icon: Users },
    { title: 'المخزون المحلي', url: '/branch/inventory', icon: Package },
    { title: 'المبيعات اليومية', url: '/branch/daily-sales', icon: TrendingUp },
    { title: 'الجدول الزمني', url: '/branch/schedule', icon: Calendar },
  ];

  const filterByPermission = (items: typeof allMainItems) =>
    items.filter(item => allowed.includes(item.url));

  const mainMenuItems = filterByPermission(allMainItems);
  const customOrderItems = filterByPermission(allCustomOrderItems);
  const managementItems = filterByPermission(allManagementItems);

  const renderMenuGroup = (label: string, items: typeof allMainItems) => {
    if (items.length === 0) return null;
    return (
      <SidebarGroup>
        <SidebarGroupLabel className="text-primary font-semibold">{label}</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            {items.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  asChild
                  isActive={location.pathname === item.url}
                  className="hover:bg-primary/10 data-[active=true]:bg-primary/15 data-[active=true]:text-primary"
                >
                  <Link to={item.url} className="flex items-center gap-3">
                    <item.icon className="w-4 h-4" />
                    <span className="whitespace-nowrap">{item.title}</span>
                    {'badge' in item && item.badge && (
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
    );
  };

  return (
    <Sidebar side="right" className="border-l border-primary/20">
      <SidebarHeader className="border-b border-primary/10 p-4 bg-gradient-to-r from-primary/5 to-transparent">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Building2 className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h2 className="font-bold text-foreground">فرع الرياض</h2>
            <p className="text-xs text-muted-foreground">{roleLabels[userRole] || 'إدارة الفرع'}</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {renderMenuGroup('القائمة الرئيسية', mainMenuItems)}
        {renderMenuGroup('الطلبات المخصصة', customOrderItems)}
        {renderMenuGroup('الإدارة', managementItems)}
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
