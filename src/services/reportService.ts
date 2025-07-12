
import { apiService } from './api';

export interface DashboardStats {
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
  totalReturns: number;
  totalRevenue: number;
  activeProducts: number;
  activeBranches: number;
  activeChefs: number;
}

export interface BranchPerformance {
  branchId: string;
  branchName: string;
  totalOrders: number;
  totalReturns: number;
  revenue: number;
  returnRate: number;
}

export interface ProductPerformance {
  productId: string;
  productName: string;
  totalOrders: number;
  totalReturns: number;
  revenue: number;
  returnRate: number;
}

export interface ChefPerformance {
  chefId: string;
  chefName: string;
  completedTasks: number;
  averageCompletionTime: number;
  rating: number;
}

export interface ReportFilters {
  startDate?: string;
  endDate?: string;
  branchId?: string;
  departmentId?: string;
  period?: 'daily' | 'weekly' | 'monthly' | 'yearly';
}

export class ReportService {
  // إحصائيات لوحة التحكم
  async getDashboardStats(filters?: ReportFilters): Promise<DashboardStats> {
    const queryParams = new URLSearchParams();
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString());
        }
      });
    }
    
    const endpoint = `/reports/dashboard${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return apiService.get<DashboardStats>(endpoint);
  }

  // تقرير أداء الفروع
  async getBranchPerformance(filters?: ReportFilters): Promise<BranchPerformance[]> {
    const queryParams = new URLSearchParams();
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString());
        }
      });
    }
    
    const endpoint = `/reports/branches${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return apiService.get<BranchPerformance[]>(endpoint);
  }

  // تقرير أداء المنتجات
  async getProductPerformance(filters?: ReportFilters): Promise<ProductPerformance[]> {
    const queryParams = new URLSearchParams();
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString());
        }
      });
    }
    
    const endpoint = `/reports/products${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return apiService.get<ProductPerformance[]>(endpoint);
  }

  // تقرير أداء الشيفات
  async getChefPerformance(filters?: ReportFilters): Promise<ChefPerformance[]> {
    const queryParams = new URLSearchParams();
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString());
        }
      });
    }
    
    const endpoint = `/reports/chefs${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return apiService.get<ChefPerformance[]>(endpoint);
  }

  // تقرير المبيعات اليومية
  async getDailySalesReport(date?: string): Promise<any> {
    const endpoint = `/reports/daily-sales${date ? `?date=${date}` : ''}`;
    return apiService.get(endpoint);
  }

  // تقرير المخزون
  async getInventoryReport(branchId?: string): Promise<any> {
    const endpoint = `/reports/inventory${branchId ? `?branchId=${branchId}` : ''}`;
    return apiService.get(endpoint);
  }

  // تقرير حركة الطلبات والمرتجعات
  async getOrderReturnMovement(filters?: ReportFilters): Promise<any> {
    const queryParams = new URLSearchParams();
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString());
        }
      });
    }
    
    const endpoint = `/reports/order-return-movement${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return apiService.get(endpoint);
  }

  // تصدير التقرير
  async exportReport(reportType: string, format: 'pdf' | 'excel', filters?: ReportFilters): Promise<Blob> {
    const queryParams = new URLSearchParams();
    queryParams.append('format', format);
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString());
        }
      });
    }
    
    const endpoint = `/reports/${reportType}/export?${queryParams.toString()}`;
    
    const response = await fetch(`${apiService['baseURL']}${endpoint}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`,
      },
    });
    
    if (!response.ok) {
      throw new Error('فشل في تصدير التقرير');
    }
    
    return response.blob();
  }
}

export const reportService = new ReportService();
