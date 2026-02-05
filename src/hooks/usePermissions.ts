import { useMemo } from 'react';
import { useAljoudiaStore } from '@/store/aljoudiaStore';

export type Permission = 
  // نظام الطلبات
  | 'orders.create'
  | 'orders.view'
  | 'orders.edit'
  | 'orders.delete'
  | 'orders.approve'
  | 'orders.assign'
  | 'orders.complete'
  
  // نظام الإنتاج
  | 'production.view'
  | 'production.manage'
  | 'production.assign_tasks'
  | 'production.approve'
  | 'production.review'
  
  // نظام المنتجات
  | 'products.create'
  | 'products.view'
  | 'products.edit'
  | 'products.delete'
  
  // نظام المستخدمين
  | 'users.create'
  | 'users.view'
  | 'users.edit'
  | 'users.delete'
  
  // نظام الفروع
  | 'branches.create'
  | 'branches.view'
  | 'branches.edit'
  | 'branches.delete'
  
  // نظام التقارير
  | 'reports.view'
  | 'reports.export'
  | 'reports.advanced'
  
  // نظام المخزون
  | 'inventory.view'
  | 'inventory.manage'
  | 'inventory.adjust'
  
  // نظام المرتجعات
  | 'returns.create'
  | 'returns.view'
  | 'returns.approve'
  | 'returns.manage'
  
  // صلاحيات النظام
  | 'system.settings'
  | 'system.permissions'
  | 'system.analytics';

const ROLE_PERMISSIONS: Record<string, Permission[]> = {
  admin: [
    // جميع الصلاحيات
    'orders.create', 'orders.view', 'orders.edit', 'orders.delete', 'orders.approve', 'orders.assign', 'orders.complete',
    'production.view', 'production.manage', 'production.assign_tasks', 'production.approve', 'production.review',
    'products.create', 'products.view', 'products.edit', 'products.delete',
    'users.create', 'users.view', 'users.edit', 'users.delete',
    'branches.create', 'branches.view', 'branches.edit', 'branches.delete',
    'reports.view', 'reports.export', 'reports.advanced',
    'inventory.view', 'inventory.manage', 'inventory.adjust',
    'returns.create', 'returns.view', 'returns.approve', 'returns.manage',
    'system.settings', 'system.permissions', 'system.analytics'
  ],
  
  technical: [
    // مدير الإنتاج
    'orders.view', 'orders.approve', 'orders.assign',
    'production.view', 'production.manage', 'production.assign_tasks', 'production.approve', 'production.review',
    'products.view', 'products.edit',
    'users.view',
    'branches.view',
    'reports.view', 'reports.export',
    'inventory.view', 'inventory.manage',
    'returns.view', 'returns.approve'
  ],
  
  chef: [
    // الشيف
    'orders.view', 'orders.complete',
    'production.view',
    'products.view',
    'inventory.view',
    'reports.view'
  ],
  
  branch_manager: [
    // مدير الفرع
    'orders.create', 'orders.view', 'orders.edit',
    'products.view',
    'inventory.view', 'inventory.manage',
    'returns.create', 'returns.view',
    'reports.view'
  ],
  
  cashier: [
    // الكاشير
    'orders.create', 'orders.view',
    'products.view',
    'reports.view'
  ],
  
  sales: [
    // موظف مبيعات
    'orders.create', 'orders.view',
    'products.view',
    'reports.view'
  ],
  
  inventory_staff: [
    // موظف مخزون
    'inventory.view', 'inventory.manage',
    'products.view',
    'reports.view'
  ]
};

export const usePermissions = () => {
  const user = useAljoudiaStore(state => state.currentUser);
  
  const permissions = useMemo(() => {
    if (!user) return [];
    return ROLE_PERMISSIONS[user.role] || [];
  }, [user]);

  const hasPermission = (permission: Permission): boolean => {
    return permissions.includes(permission);
  };

  const hasAnyPermission = (requiredPermissions: Permission[]): boolean => {
    return requiredPermissions.some(permission => hasPermission(permission));
  };

  const hasAllPermissions = (requiredPermissions: Permission[]): boolean => {
    return requiredPermissions.every(permission => hasPermission(permission));
  };

  const canAccess = {
    // الأقسام الرئيسية
    adminPanel: () => hasPermission('system.settings'),
    productionDashboard: () => hasAnyPermission(['production.view', 'production.manage']),
    chefDashboard: () => user?.role === 'chef',
    branchDashboard: () => ['branch_manager', 'cashier', 'sales', 'inventory_staff'].includes(user?.role || ''),
    
    // الميزات المحددة
    createOrder: () => hasPermission('orders.create'),
    approveOrder: () => hasPermission('orders.approve'),
    manageUsers: () => hasPermission('users.create'),
    viewReports: () => hasPermission('reports.view'),
    manageInventory: () => hasPermission('inventory.manage'),
    systemSettings: () => hasPermission('system.settings')
  };

  return {
    permissions,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    canAccess,
    userRole: user?.role
  };
};