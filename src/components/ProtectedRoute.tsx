
import React from 'react';
import { Navigate } from 'react-router-dom';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: string[];
  requireAuth?: boolean;
}

const ProtectedRoute = ({ children, allowedRoles, requireAuth = true }: ProtectedRouteProps) => {
  const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
  
  console.log('ProtectedRoute - Current user:', user);
  console.log('ProtectedRoute - Allowed roles:', allowedRoles);
  
  if (requireAuth && !user) {
    console.log('No user found, redirecting to login');
    return <Navigate to="/login" replace />;
  }
  
  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    console.log('User role not allowed, redirecting based on role:', user.role);
    // توجيه المستخدم للوحة التحكم الخاصة به
    switch (user.role) {
      case 'admin':
        return <Navigate to="/dashboard" replace />;
      case 'technical':
        return <Navigate to="/technical/dashboard" replace />;
      case 'chef':
        return <Navigate to="/chef/dashboard" replace />;
      case 'branch_manager':
      case 'cashier':
      case 'sales':
      case 'inventory_staff':
        return <Navigate to="/branch/dashboard" replace />;
      default:
        return <Navigate to="/dashboard" replace />;
    }
  }
  
  console.log('Access granted to route');
  return <>{children}</>;
};

export default ProtectedRoute;
