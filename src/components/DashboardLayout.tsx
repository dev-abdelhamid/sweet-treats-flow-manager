
import React from 'react';
import { SidebarProvider, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import AppSidebar from './AppSidebar';
import TechnicalSidebar from './TechnicalSidebar';
import ChefSidebar from './ChefSidebar';
import BranchSidebar from './BranchSidebar';
import { Badge } from '@/components/ui/badge';
import { Bell, User } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DashboardLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

const DashboardLayout = ({ children, title = "لوحة التحكم", subtitle }: DashboardLayoutProps) => {
  const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
  
  const getSidebarComponent = () => {
    if (!user) return <AppSidebar />;
    
    switch (user.role) {
      case 'admin':
        return <AppSidebar />;
      case 'technical':
        return <TechnicalSidebar />;
      case 'chef':
        return <ChefSidebar />;
      case 'branch':
        return <BranchSidebar />;
      default:
        return <AppSidebar />;
    }
  };

  const getUserDisplayName = () => {
    if (!user) return 'مستخدم';
    
    switch (user.role) {
      case 'admin':
        return 'مدير النظام';
      case 'technical':
        return 'المدير الفني';
      case 'chef':
        return 'شيف الحلويات';
      case 'branch':
        return 'مدير الفرع';
      default:
        return 'مستخدم';
    }
  };

  const getThemeColor = () => {
    if (!user) return 'emerald';
    
    switch (user.role) {
      case 'admin':
        return 'emerald';
      case 'technical':
        return 'blue';
      case 'chef':
        return 'orange';
      case 'branch':
        return 'purple';
      default:
        return 'emerald';
    }
  };

  const themeColor = getThemeColor();

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-stone-50" dir="rtl">
        {getSidebarComponent()}
        <SidebarInset className="flex-1">
          {/* Header */}
          <header className={`bg-white border-b border-${themeColor}-100 px-4 lg:px-6 py-3 sticky top-0 z-40`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <SidebarTrigger className={`text-${themeColor}-700 hover:bg-${themeColor}-50`} />
                <div>
                  <h1 className={`text-xl lg:text-2xl font-bold text-${themeColor}-800 whitespace-nowrap`}>
                    {title}
                  </h1>
                  {subtitle && (
                    <p className={`text-sm text-${themeColor}-600 hidden sm:block`}>
                      {subtitle}
                    </p>
                  )}
                </div>
              </div>
              
              <div className="flex items-center gap-2 lg:gap-4">
                <Button variant="ghost" size="icon" className={`relative text-${themeColor}-700 hover:bg-${themeColor}-50`}>
                  <Bell className="w-5 h-5" />
                  <Badge className="absolute -top-1 -left-1 bg-orange-500 text-white text-xs w-5 h-5 flex items-center justify-center p-0 rounded-full">
                    3
                  </Badge>
                </Button>
                
                <div className={`flex items-center gap-2 bg-${themeColor}-50 rounded-lg px-2 lg:px-3 py-2`}>
                  <User className={`w-4 h-4 text-${themeColor}-600`} />
                  <div className="hidden sm:block">
                    <div className={`text-sm font-medium text-${themeColor}-800 whitespace-nowrap`}>
                      {getUserDisplayName()}
                    </div>
                    <div className={`text-xs text-${themeColor}-600`}>
                      متصل الآن
                    </div>
                  </div>
                  <Badge className="bg-green-500 text-white text-xs whitespace-nowrap">
                    نشط
                  </Badge>
                </div>
              </div>
            </div>
          </header>

          {/* Content */}
          <main className="flex-1 p-4 lg:p-6 overflow-auto">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
};

export default DashboardLayout;
