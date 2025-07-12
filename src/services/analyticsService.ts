
import { apiService } from './api';

export interface AnalyticsFilters {
  startDate?: string;
  endDate?: string;
  branchId?: string;
  departmentId?: string;
  productId?: string;
  period: 'daily' | 'weekly' | 'monthly' | 'yearly';
}

export interface RevenueAnalytics {
  totalRevenue: number;
  previousPeriodRevenue: number;
  growthRate: number;
  revenueByProduct: { productId: string; productName: string; revenue: number }[];
  revenueByBranch: { branchId: string; branchName: string; revenue: number }[];
  dailyRevenue: { date: string; revenue: number }[];
}

export interface OrderAnalytics {
  totalOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  averageOrderValue: number;
  ordersByStatus: { status: string; count: number }[];
  ordersByPriority: { priority: string; count: number }[];
  peakOrderTimes: { hour: number; count: number }[];
}

export interface ReturnAnalytics {
  totalReturns: number;
  returnRate: number;
  returnsByReason: { reason: string; count: number; percentage: number }[];
  returnsByProduct: { productId: string; productName: string; returnCount: number; returnRate: number }[];
  returnsByBranch: { branchId: string; branchName: string; returnCount: number; returnRate: number }[];
}

export interface ProductAnalytics {
  topSellingProducts: { productId: string; productName: string; totalSold: number; revenue: number }[];
  leastSellingProducts: { productId: string; productName: string; totalSold: number; revenue: number }[];
  mostReturnedProducts: { productId: string; productName: string; returnCount: number; returnRate: number }[];
  productProfitability: { productId: string; productName: string; profit: number; margin: number }[];
}

export interface BranchAnalytics {
  branchRankings: {
    byOrders: { branchId: string; branchName: string; orderCount: number; rank: number }[];
    byRevenue: { branchId: string; branchName: string; revenue: number; rank: number }[];
    byReturns: { branchId: string; branchName: string; returnCount: number; rank: number }[];
    byEfficiency: { branchId: string; branchName: string; efficiency: number; rank: number }[];
  };
  branchComparison: {
    averageOrderValue: { branchId: string; branchName: string; avgValue: number }[];
    customerSatisfaction: { branchId: string; branchName: string; satisfaction: number }[];
  };
}

export interface ChefAnalytics {
  chefRankings: {
    byProductivity: { chefId: string; chefName: string; tasksCompleted: number; rank: number }[];
    byEfficiency: { chefId: string; chefName: string; efficiency: number; rank: number }[];
    byQuality: { chefId: string; chefName: string; qualityScore: number; rank: number }[];
  };
  departmentPerformance: {
    departmentId: string;
    departmentName: string;
    totalTasks: number;
    completedTasks: number;
    averageTime: number;
    qualityScore: number;
  }[];
}

export interface PredictiveAnalytics {
  demandForecast: {
    productId: string;
    productName: string;
    predictedDemand: number;
    confidence: number;
    recommendedStock: number;
  }[];
  trendAnalysis: {
    growingProducts: string[];
    decliningProducts: string[];
    seasonalPatterns: { period: string; pattern: string }[];
  };
  riskAssessment: {
    highRiskBranches: string[];
    stockoutRisk: { productId: string; riskLevel: 'low' | 'medium' | 'high' }[];
  };
}

export class AnalyticsService {
  // تحليلات الإيرادات
  async getRevenueAnalytics(filters: AnalyticsFilters): Promise<RevenueAnalytics> {
    const queryParams = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });
    
    return apiService.get<RevenueAnalytics>(`/analytics/revenue?${queryParams.toString()}`);
  }

  // تحليلات الطلبات
  async getOrderAnalytics(filters: AnalyticsFilters): Promise<OrderAnalytics> {
    const queryParams = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });
    
    return apiService.get<OrderAnalytics>(`/analytics/orders?${queryParams.toString()}`);
  }

  // تحليلات المرتجعات
  async getReturnAnalytics(filters: AnalyticsFilters): Promise<ReturnAnalytics> {
    const queryParams = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });
    
    return apiService.get<ReturnAnalytics>(`/analytics/returns?${queryParams.toString()}`);
  }

  // تحليلات المنتجات
  async getProductAnalytics(filters: AnalyticsFilters): Promise<ProductAnalytics> {
    const queryParams = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });
    
    return apiService.get<ProductAnalytics>(`/analytics/products?${queryParams.toString()}`);
  }

  // تحليلات الفروع
  async getBranchAnalytics(filters: AnalyticsFilters): Promise<BranchAnalytics> {
    const queryParams = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });
    
    return apiService.get<BranchAnalytics>(`/analytics/branches?${queryParams.toString()}`);
  }

  // تحليلات الشيفات
  async getChefAnalytics(filters: AnalyticsFilters): Promise<ChefAnalytics> {
    const queryParams = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });
    
    return apiService.get<ChefAnalytics>(`/analytics/chefs?${queryParams.toString()}`);
  }

  // التحليلات التنبؤية
  async getPredictiveAnalytics(filters: Omit<AnalyticsFilters, 'period'>): Promise<PredictiveAnalytics> {
    const queryParams = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });
    
    return apiService.get<PredictiveAnalytics>(`/analytics/predictive?${queryParams.toString()}`);
  }

  // تقرير شامل مخصص
  async generateCustomReport(reportConfig: {
    title: string;
    sections: ('revenue' | 'orders' | 'returns' | 'products' | 'branches' | 'chefs')[];
    filters: AnalyticsFilters;
    format: 'json' | 'pdf' | 'excel';
  }): Promise<{ reportId: string; downloadUrl?: string; data?: any }> {
    return apiService.post('/analytics/custom-report', reportConfig);
  }

  // جدولة التقارير التلقائية
  async scheduleReport(scheduleConfig: {
    reportType: 'daily' | 'weekly' | 'monthly' | 'yearly';
    recipients: string[];
    sections: string[];
    filters: AnalyticsFilters;
    deliveryTime: string; // HH:MM format
  }): Promise<{ scheduleId: string }> {
    return apiService.post('/analytics/schedule-report', scheduleConfig);
  }
}

export const analyticsService = new AnalyticsService();
