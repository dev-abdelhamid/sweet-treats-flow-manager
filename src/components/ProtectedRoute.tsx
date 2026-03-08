import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAljoudiaStore } from '@/store/aljoudiaStore';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: string[];
  requireAuth?: boolean;
}

const ProtectedRoute = ({ children, allowedRoles, requireAuth = true }: ProtectedRouteProps) => {
  const storeUser = useAljoudiaStore(state => state.currentUser);
  // Fallback to localStorage for backward compatibility
  const localUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
  const user = storeUser || localUser;
  
  if (requireAuth && !user) {
    return <Navigate to="/login" replace />;
  }
  
  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    switch (user.role) {
      case 'admin':
        return <Navigate to="/dashboard" replace />;
      case 'technical':
        return <Navigate to="/technical/dashboard" replace />;
      case 'chef':
        return <Navigate to="/chef/dashboard" replace />;
      case 'sales':
        return <Navigate to="/sales/portal" replace />;
      case 'accountant':
        return <Navigate to="/accountant/dashboard" replace />;
      case 'branch_manager':
      case 'cashier':
      case 'inventory_staff':
        return <Navigate to="/branch/dashboard" replace />;
      default:
        return <Navigate to="/dashboard" replace />;
    }
  }
  
  return <>{children}</>;
};

export default ProtectedRoute;
