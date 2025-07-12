
import { apiService } from './api';
import { Return } from '@/store/aljoudiaStore';

export interface CreateReturnRequest {
  branchId: string;
  products: {
    productId: string;
    quantity: number;
    reason: string;
  }[];
  reason: string;
  notes?: string;
}

export interface ReturnFilters {
  branchId?: string;
  status?: Return['status'];
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
}

export class ReturnService {
  // الحصول على جميع المرتجعات مع التصفية
  async getReturns(filters?: ReturnFilters): Promise<Return[]> {
    const queryParams = new URLSearchParams();
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString());
        }
      });
    }
    
    const endpoint = `/returns${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return apiService.get<Return[]>(endpoint);
  }

  // الحصول على مرتجع واحد
  async getReturn(returnId: string): Promise<Return> {
    return apiService.get<Return>(`/returns/${returnId}`);
  }

  // إنشاء مرتجع جديد
  async createReturn(returnData: CreateReturnRequest): Promise<Return> {
    return apiService.post<Return>('/returns', returnData);
  }

  // تحديث مرتجع
  async updateReturn(returnId: string, returnData: Partial<Return>): Promise<Return> {
    return apiService.put<Return>(`/returns/${returnId}`, returnData);
  }

  // تحديث حالة المرتجع
  async updateReturnStatus(returnId: string, status: Return['status']): Promise<Return> {
    return apiService.patch<Return>(`/returns/${returnId}/status`, { status });
  }

  // حذف مرتجع
  async deleteReturn(returnId: string): Promise<void> {
    return apiService.delete(`/returns/${returnId}`);
  }

  // الحصول على مرتجعات الفرع
  async getBranchReturns(branchId: string, filters?: ReturnFilters): Promise<Return[]> {
    const queryParams = new URLSearchParams();
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString());
        }
      });
    }
    
    const endpoint = `/branches/${branchId}/returns${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return apiService.get<Return[]>(endpoint);
  }

  // مراجعة المرتجع ميدانياً
  async reviewReturn(returnId: string, approved: boolean, notes?: string): Promise<Return> {
    return apiService.patch<Return>(`/returns/${returnId}/review`, {
      approved,
      notes
    });
  }
}

export const returnService = new ReturnService();
