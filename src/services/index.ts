
// تجميع جميع الخدمات في ملف واحد للوصول السهل
export { apiService, ApiService } from './api';
export { authService, AuthService } from './authService';
export { orderService, OrderService } from './orderService';
export { productService, ProductService } from './productService';
export { returnService, ReturnService } from './returnService';
export { reportService, ReportService } from './reportService';

// تصدير الأنواع
export type { LoginRequest, LoginResponse, RegisterRequest } from './authService';
export type { CreateOrderRequest, OrderFilters } from './orderService';
export type { CreateProductRequest, ProductFilters } from './productService';
export type { CreateReturnRequest, ReturnFilters } from './returnService';
export type { 
  DashboardStats, 
  BranchPerformance, 
  ProductPerformance, 
  ChefPerformance,
  ReportFilters 
} from './reportService';
