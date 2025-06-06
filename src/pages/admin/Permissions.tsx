
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { UserCheck, Shield, Users, Settings } from 'lucide-react';

const Permissions = () => {
  const [permissions, setPermissions] = useState({
    admin: {
      products: { view: true, add: true, edit: true, delete: true },
      orders: { view: true, add: true, edit: true, delete: true },
      branches: { view: true, add: true, edit: true, delete: true },
      chefs: { view: true, add: true, edit: true, delete: true },
      users: { view: true, add: true, edit: true, delete: true },
      reports: { view: true, export: true },
      settings: { view: true, edit: true }
    },
    technical: {
      products: { view: true, add: false, edit: false, delete: false },
      orders: { view: true, add: false, edit: true, delete: false },
      branches: { view: true, add: false, edit: false, delete: false },
      chefs: { view: true, add: false, edit: false, delete: false },
      users: { view: false, add: false, edit: false, delete: false },
      reports: { view: true, export: false },
      settings: { view: false, edit: false }
    },
    chef: {
      products: { view: true, add: false, edit: false, delete: false },
      orders: { view: true, add: false, edit: false, delete: false },
      branches: { view: false, add: false, edit: false, delete: false },
      chefs: { view: false, add: false, edit: false, delete: false },
      users: { view: false, add: false, edit: false, delete: false },
      reports: { view: false, export: false },
      settings: { view: false, edit: false }
    },
    branch: {
      products: { view: true, add: false, edit: false, delete: false },
      orders: { view: true, add: true, edit: false, delete: false },
      branches: { view: false, add: false, edit: false, delete: false },
      chefs: { view: false, add: false, edit: false, delete: false },
      users: { view: false, add: false, edit: false, delete: false },
      reports: { view: true, export: false },
      settings: { view: false, edit: false }
    }
  });

  const roleNames = {
    admin: 'الإدارة المركزية',
    technical: 'المدير الفني',
    chef: 'الشيف',
    branch: 'الفرع'
  };

  const moduleNames = {
    products: 'المنتجات',
    orders: 'الطلبات',
    branches: 'الفروع',
    chefs: 'الشيفات',
    users: 'المستخدمين',
    reports: 'التقارير',
    settings: 'الإعدادات'
  };

  const actionNames = {
    view: 'عرض',
    add: 'إضافة',
    edit: 'تعديل',
    delete: 'حذف',
    export: 'تصدير'
  };

  const handlePermissionChange = (role: string, module: string, action: string, value: boolean) => {
    setPermissions(prev => ({
      ...prev,
      [role]: {
        ...prev[role as keyof typeof prev],
        [module]: {
          ...prev[role as keyof typeof prev][module as keyof typeof prev.admin],
          [action]: value
        }
      }
    }));
  };

  const savePermissions = () => {
    console.log('تم حفظ الصلاحيات:', permissions);
    alert('تم حفظ الصلاحيات بنجاح!');
  };

  return (
    <DashboardLayout title="صلاحيات المستخدمين" subtitle="إدارة صلاحيات ووصول المستخدمين">
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {Object.entries(roleNames).map(([role, name]) => (
            <Card key={role}>
              <CardContent className="p-4 text-center">
                <Shield className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                <h3 className="font-bold text-gray-900">{name}</h3>
                <Badge className="mt-2 bg-emerald-100 text-emerald-800">
                  {Object.values(permissions[role as keyof typeof permissions]).reduce(
                    (total, module) => total + Object.values(module).filter(Boolean).length, 0
                  )} صلاحية
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="admin" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            {Object.entries(roleNames).map(([role, name]) => (
              <TabsTrigger key={role} value={role} className="text-xs sm:text-sm">
                {name}
              </TabsTrigger>
            ))}
          </TabsList>

          {Object.entries(roleNames).map(([role, roleName]) => (
            <TabsContent key={role} value={role} className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <UserCheck className="w-5 h-5" />
                    صلاحيات {roleName}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {Object.entries(moduleNames).map(([module, moduleName]) => (
                      <div key={module} className="border rounded-lg p-4">
                        <h3 className="font-medium text-gray-900 mb-4 flex items-center gap-2">
                          <Settings className="w-4 h-4" />
                          {moduleName}
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                          {Object.entries(actionNames).map(([action, actionName]) => {
                            const modulePerms = permissions[role as keyof typeof permissions][module as keyof typeof permissions.admin];
                            const hasAction = action in modulePerms;
                            
                            if (!hasAction) return null;
                            
                            return (
                              <div key={action} className="flex items-center justify-between">
                                <label className="text-sm font-medium">{actionName}</label>
                                <Switch
                                  checked={modulePerms[action as keyof typeof modulePerms] as boolean}
                                  onCheckedChange={(value) => 
                                    handlePermissionChange(role, module, action, value)
                                  }
                                  disabled={role === 'admin'} // الإدارة لها صلاحيات كاملة دائماً
                                />
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>

        <div className="flex justify-between items-center">
          <div className="text-sm text-gray-600">
            ملاحظة: الإدارة المركزية لها صلاحيات كاملة ولا يمكن تعديلها
          </div>
          <Button onClick={savePermissions} className="bg-emerald-600 hover:bg-emerald-700">
            حفظ الصلاحيات
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Permissions;
