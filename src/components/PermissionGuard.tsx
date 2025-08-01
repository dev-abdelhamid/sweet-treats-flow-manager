import { ReactNode } from 'react';
import { usePermissions, Permission } from '@/hooks/usePermissions';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Lock } from 'lucide-react';

interface PermissionGuardProps {
  children: ReactNode;
  permission?: Permission;
  permissions?: Permission[];
  requireAll?: boolean;
  fallback?: ReactNode;
  hideWhenForbidden?: boolean;
}

export const PermissionGuard = ({
  children,
  permission,
  permissions = [],
  requireAll = false,
  fallback,
  hideWhenForbidden = false
}: PermissionGuardProps) => {
  const { hasPermission, hasAnyPermission, hasAllPermissions } = usePermissions();

  let hasAccess = false;

  if (permission) {
    hasAccess = hasPermission(permission);
  } else if (permissions.length > 0) {
    hasAccess = requireAll 
      ? hasAllPermissions(permissions)
      : hasAnyPermission(permissions);
  } else {
    hasAccess = true; // No permissions required
  }

  if (!hasAccess) {
    if (hideWhenForbidden) {
      return null;
    }

    if (fallback) {
      return <>{fallback}</>;
    }

    return (
      <Alert className="border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive">
        <Lock className="h-4 w-4" />
        <AlertDescription>
          ليس لديك الصلاحية للوصول إلى هذا المحتوى
        </AlertDescription>
      </Alert>
    );
  }

  return <>{children}</>;
};

// HOC wrapper للصفحات
export const withPermission = (
  WrappedComponent: React.ComponentType<any>,
  permission?: Permission,
  permissions?: Permission[],
  requireAll?: boolean
) => {
  return (props: any) => (
    <PermissionGuard 
      permission={permission}
      permissions={permissions}
      requireAll={requireAll}
    >
      <WrappedComponent {...props} />
    </PermissionGuard>
  );
};