
import { apiService } from './api';

export interface InventoryItem {
  id: string;
  branchId: string;
  productId: string;
  productName: string;
  currentQuantity: number;
  minThreshold: number;
  maxCapacity: number;
  lastUpdated: string;
  status: 'in_stock' | 'low_stock' | 'out_of_stock';
}

export interface InventoryTransaction {
  id: string;
  branchId: string;
  productId: string;
  type: 'order_received' | 'sale' | 'return' | 'adjustment';
  quantity: number;
  previousQuantity: number;
  newQuantity: number;
  orderId?: string;
  notes?: string;
  createdAt: string;
}

export interface StockAlert {
  id: string;
  branchId: string;
  productId: string;
  alertType: 'low_stock' | 'out_of_stock' | 'overstock';
  currentQuantity: number;
  threshold: number;
  isResolved: boolean;
  createdAt: string;
}

export class InventoryService {
  // الحصول على مخزون الفرع
  async getBranchInventory(branchId: string): Promise<InventoryItem[]> {
    return apiService.get<InventoryItem[]>(`/branches/${branchId}/inventory`);
  }

  // تحديث مخزون منتج معين
  async updateInventory(branchId: string, productId: string, quantity: number, type: InventoryTransaction['type'], orderId?: string): Promise<InventoryItem> {
    return apiService.patch<InventoryItem>(`/branches/${branchId}/inventory/${productId}`, {
      quantity,
      type,
      orderId
    });
  }

  // تأكيد استلام الطلب وتحديث المخزون
  async confirmOrderDelivery(branchId: string, orderId: string, deliveredItems: { productId: string; quantity: number; actualQuantity?: number }[]): Promise<void> {
    return apiService.post(`/branches/${branchId}/orders/${orderId}/confirm-delivery`, {
      deliveredItems
    });
  }

  // تسجيل مبيعة وتحديث المخزون
  async recordSale(branchId: string, saleData: { productId: string; quantity: number; price: number }[]): Promise<void> {
    return apiService.post(`/branches/${branchId}/sales`, { items: saleData });
  }

  // الحصول على تنبيهات المخزون
  async getStockAlerts(branchId?: string): Promise<StockAlert[]> {
    const endpoint = branchId ? `/branches/${branchId}/stock-alerts` : '/stock-alerts';
    return apiService.get<StockAlert[]>(endpoint);
  }

  // الحصول على تاريخ المعاملات
  async getInventoryTransactions(branchId: string, filters?: {
    productId?: string;
    type?: InventoryTransaction['type'];
    startDate?: string;
    endDate?: string;
  }): Promise<InventoryTransaction[]> {
    const queryParams = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString());
        }
      });
    }
    
    const endpoint = `/branches/${branchId}/inventory/transactions${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return apiService.get<InventoryTransaction[]>(endpoint);
  }

  // طلب تجديد المخزون
  async requestStockReplenishment(branchId: string, items: { productId: string; requestedQuantity: number; priority: 'low' | 'medium' | 'high' }[]): Promise<void> {
    return apiService.post(`/branches/${branchId}/stock-replenishment`, { items });
  }
}

export const inventoryService = new InventoryService();
