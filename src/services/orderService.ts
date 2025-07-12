
import { apiService } from './api';
import { Order } from '@/store/aljoudiaStore';

export interface CreateOrderRequest {
  branchId: string;
  products: {
    productId: string;
    quantity: number;
  }[];
  priority?: 'low' | 'medium' | 'high';
  requestedDeliveryDate: string;
  notes?: string;
}

export interface OrderFilters {
  branchId?: string;
  status?: Order['status'];
  priority?: Order['priority'];
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
}

export class OrderService {
  // الحصول على جميع الطلبات مع التصفية
  async getOrders(filters?: OrderFilters): Promise<Order[]> {
    const queryParams = new URLSearchParams();
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString());
        }
      });
    }
    
    const endpoint = `/orders${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return apiService.get<Order[]>(endpoint);
  }

  // الحصول على طلب واحد
  async getOrder(orderId: string): Promise<Order> {
    return apiService.get<Order>(`/orders/${orderId}`);
  }

  // إنشاء طلب جديد
  async createOrder(orderData: CreateOrderRequest): Promise<Order> {
    return apiService.post<Order>('/orders', orderData);
  }

  // تحديث طلب
  async updateOrder(orderId: string, orderData: Partial<Order>): Promise<Order> {
    return apiService.put<Order>(`/orders/${orderId}`, orderData);
  }

  // تحديث حالة الطلب
  async updateOrderStatus(orderId: string, status: Order['status']): Promise<Order> {
    return apiService.patch<Order>(`/orders/${orderId}/status`, { status });
  }

  // حذف طلب
  async deleteOrder(orderId: string): Promise<void> {
    return apiService.delete(`/orders/${orderId}`);
  }

  // الحصول على طلبات الفرع
  async getBranchOrders(branchId: string, filters?: OrderFilters): Promise<Order[]> {
    const queryParams = new URLSearchParams();
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString());
        }
      });
    }
    
    const endpoint = `/branches/${branchId}/orders${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return apiService.get<Order[]>(endpoint);
  }

  // تأكيد استلام الطلب من الفرع
  async confirmOrderDelivery(orderId: string): Promise<Order> {
    return apiService.patch<Order>(`/orders/${orderId}/confirm-delivery`, {});
  }
}

export const orderService = new OrderService();
