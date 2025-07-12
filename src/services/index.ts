
// تجميع جميع الخدمات في ملف واحد للوصول السهل
export { apiService, ApiService } from './api';
export { authService, AuthService } from './authService';
export { orderService, OrderService } from './orderService';
export { productService, ProductService } from './productService';
export { returnService, ReturnService } from './returnService';
export { reportService, ReportService } from './reportService';
export { inventoryService, InventoryService } from './inventoryService';
export { taskService, TaskService } from './taskService';
export { dashboardService, DashboardService } from './dashboardService';
export { workflowService, WorkflowService } from './workflowService';
export { analyticsService, AnalyticsService } from './analyticsService';

// تصدير الأنواع - Auth
export type { LoginRequest, LoginResponse, RegisterRequest } from './authService';

// تصدير الأنواع - Orders
export type { CreateOrderRequest, OrderFilters } from './orderService';

// تصدير الأنواع - Products
export type { CreateProductRequest, ProductFilters } from './productService';

// تصدير الأنواع - Returns
export type { CreateReturnRequest, ReturnFilters } from './returnService';

// تصدير الأنواع - Reports
export type { 
  DashboardStats, 
  BranchPerformance, 
  ProductPerformance, 
  ChefPerformance,
  ReportFilters 
} from './reportService';

// تصدير الأنواع - Inventory
export type { 
  InventoryItem, 
  InventoryTransaction, 
  StockAlert 
} from './inventoryService';

// تصدير الأنواع - Tasks
export type { 
  TaskAssignment, 
  TaskTimer, 
  ProductionMetrics 
} from './taskService';

// تصدير الأنواع - Dashboard
export type { 
  DashboardMetrics,
  TimeSeriesData
} from './dashboardService';

// تصدير الأنواع - Workflow
export type { 
  OrderWorkflow, 
  WorkflowStage, 
  AutoAssignmentRules 
} from './workflowService';

// تصدير الأنواع - Analytics
export type { 
  AnalyticsFilters,
  RevenueAnalytics,
  OrderAnalytics,
  ReturnAnalytics,
  ProductAnalytics,
  BranchAnalytics,
  ChefAnalytics,
  PredictiveAnalytics
} from './analyticsService';
