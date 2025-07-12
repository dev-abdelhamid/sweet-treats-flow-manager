
import { apiService } from './api';

export interface DashboardMetrics {
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
  totalReturns: number;
  pendingReturns: number;
  totalRevenue: number;
  dailyRevenue: number;
  activeChefs: number;
  activeBranches: number;
  lowStockAlerts: number;
}

export interface BranchPerformance {
  branchId: string;
  branchName: string;
  totalOrders: number;
  completedOrders: number;
  totalReturns: number;
  revenue: number;
  orderCompletionRate: number;
  returnRate: number;
  ranking: number;
}

export interface ChefPerformance {
  chefId: string;
  chefName: string;
  departmentName: string;
  completedTasks: number;
  averageTime: number; // بالدقائق
  efficiency: number; // النسبة المئوية
  qualityScore: number;
  ranking: number;
}

export interface ProductPerformance {
  productId: string;
  productName: string;
  category: string;
  totalOrdered: number;
  totalReturned: number;
  revenue: number;
  returnRate: number;
  popularityRank: number;
}

export interface TimeSeriesData {
  date: string;
  orders: number;
  returns: number;
  revenue: number;
}

export class DashboardService {
  // الحصول على المقاييس العامة
  async getDashboardMetrics(dateRange?: { startDate: string; endDate: string }): Promise<DashboardMetrics> {
    const queryParams = new URLSearchParams();
    if (dateRange) {
      queryParams.append('startDate', dateRange.startDate);
      queryParams.append('endDate', dateRange.endDate);
    }
    
    const endpoint = `/dashboard/metrics${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return apiService.get<DashboardMetrics>(endpoint);
  }

  // أداء الفروع
  async getBranchPerformance(period: 'daily' | 'weekly' | 'monthly' | 'yearly' = 'monthly'): Promise<BranchPerformance[]> {
    return apiService.get<BranchPerformance[]>(`/dashboard/branches/performance?period=${period}`);
  }

  // أداء الشيفات
  async getChefPerformance(period: 'daily' | 'weekly' | 'monthly' | 'yearly' = 'monthly', departmentId?: string): Promise<ChefPerformance[]> {
    const queryParams = new URLSearchParams();
    queryParams.append('period', period);
    if (departmentId) queryParams.append('departmentId', departmentId);
    
    const endpoint = `/dashboard/chefs/performance${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return apiService.get<ChefPerformance[]>(endpoint);
  }

  // أداء المنتجات
  async getProductPerformance(period: 'daily' | 'weekly' | 'monthly' | 'yearly' = 'monthly'): Promise<ProductPerformance[]> {
    return apiService.get<ProductPerformance[]>(`/dashboard/products/performance?period=${period}`);
  }

  // البيانات الزمنية للرسوم البيانية
  async getTimeSeriesData(
    type: 'orders' | 'returns' | 'revenue',
    period: 'daily' | 'weekly' | 'monthly' | 'yearly',
    branchId?: string
  ): Promise<TimeSeriesData[]> {
    const queryParams = new URLSearchParams();
    queryParams.append('type', type);
    queryParams.append('period', period);
    if (branchId) queryParams.append('branchId', branchId);
    
    const endpoint = `/dashboard/timeseries${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return apiService.get<TimeSeriesData[]>(endpoint);
  }

  // إحصائيات مقارنة الفروع
  async getBranchComparison(metric: 'orders' | 'returns' | 'revenue', period: string): Promise<{
    highest: BranchPerformance;
    lowest: BranchPerformance;
    average: number;
  }> {
    return apiService.get(`/dashboard/branches/comparison?metric=${metric}&period=${period}`);
  }

  // توقعات الطلب
  async getDemandForecast(productId?: string, branchId?: string): Promise<{
    predictedDemand: number;
    confidence: number;
    recommendedStock: number;
    factors: string[];
  }> {
    const queryParams = new URLSearchParams();
    if (productId) queryParams.append('productId', productId);
    if (branchId) queryParams.append('branchId', branchId);
    
    const endpoint = `/dashboard/forecast${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return apiService.get(endpoint);
  }
}

export const dashboardService = new DashboardService();
