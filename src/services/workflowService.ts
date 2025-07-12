
import { apiService } from './api';
import { Order } from '@/store/aljoudiaStore';

export interface OrderWorkflow {
  orderId: string;
  currentStage: 'submitted' | 'reviewed' | 'approved' | 'assigned' | 'in_production' | 'completed' | 'quality_check' | 'ready_for_delivery' | 'delivered';
  stages: WorkflowStage[];
  estimatedCompletionTime: string;
  actualCompletionTime?: string;
}

export interface WorkflowStage {
  stage: OrderWorkflow['currentStage'];
  status: 'pending' | 'in_progress' | 'completed' | 'skipped';
  assignedTo?: string;
  assignedRole: 'branch' | 'technical' | 'chef' | 'production_manager';
  startTime?: string;
  endTime?: string;
  notes?: string;
  duration?: number; // بالدقائق
}

export interface AutoAssignmentRules {
  departmentId: string;
  workloadBalance: boolean;
  skillMatching: boolean;
  availabilityCheck: boolean;
  priorityWeighting: {
    experience: number;
    currentWorkload: number;
    efficiency: number;
  };
}

export class WorkflowService {
  // بدء دورة حياة الطلب
  async initiateOrderWorkflow(orderId: string): Promise<OrderWorkflow> {
    return apiService.post<OrderWorkflow>(`/workflow/orders/${orderId}/initiate`, {});
  }

  // مراجعة الطلب من الإدارة الفنية
  async reviewOrder(orderId: string, reviewData: {
    approved: boolean;
    feedback?: string;
    estimatedDuration?: number;
    priority?: 'low' | 'medium' | 'high';
  }): Promise<OrderWorkflow> {
    return apiService.patch<OrderWorkflow>(`/workflow/orders/${orderId}/review`, reviewData);
  }

  // تكليف الطلب تلقائياً للشيف المناسب
  async autoAssignOrder(orderId: string, rules: AutoAssignmentRules): Promise<{
    assignedChefId: string;
    estimatedCompletionTime: string;
    reason: string;
  }> {
    return apiService.post(`/workflow/orders/${orderId}/auto-assign`, rules);
  }

  // تكليف الطلب يدوياً
  async manualAssignOrder(orderId: string, chefId: string, estimatedDuration?: number): Promise<OrderWorkflow> {
    return apiService.patch<OrderWorkflow>(`/workflow/orders/${orderId}/assign`, {
      chefId,
      estimatedDuration
    });
  }

  // تحديث مرحلة الطلب
  async updateOrderStage(orderId: string, newStage: OrderWorkflow['currentStage'], notes?: string): Promise<OrderWorkflow> {
    return apiService.patch<OrderWorkflow>(`/workflow/orders/${orderId}/stage`, {
      stage: newStage,
      notes
    });
  }

  // الحصول على حالة دورة الحياة
  async getOrderWorkflow(orderId: string): Promise<OrderWorkflow> {
    return apiService.get<OrderWorkflow>(`/workflow/orders/${orderId}`);
  }

  // الحصول على الطلبات المعلقة لكل مرحلة
  async getPendingOrdersByStage(stage: OrderWorkflow['currentStage'], assignedTo?: string): Promise<Order[]> {
    const queryParams = new URLSearchParams();
    queryParams.append('stage', stage);
    if (assignedTo) queryParams.append('assignedTo', assignedTo);
    
    const endpoint = `/workflow/orders/pending${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return apiService.get<Order[]>(endpoint);
  }

  // إحصائيات دورة الحياة
  async getWorkflowMetrics(dateRange?: { startDate: string; endDate: string }): Promise<{
    averageCompletionTime: number;
    stageBottlenecks: { stage: string; averageTime: number; count: number }[];
    efficiency: number;
    onTimeDeliveryRate: number;
  }> {
    const queryParams = new URLSearchParams();
    if (dateRange) {
      queryParams.append('startDate', dateRange.startDate);
      queryParams.append('endDate', dateRange.endDate);
    }
    
    const endpoint = `/workflow/metrics${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return apiService.get(endpoint);
  }

  // دورة حياة المرتجع
  async initiateReturnWorkflow(returnId: string): Promise<{
    workflowId: string;
    currentStage: 'submitted' | 'field_inspection' | 'approved' | 'rejected' | 'documented';
    inspectorAssigned?: string;
  }> {
    return apiService.post(`/workflow/returns/${returnId}/initiate`, {});
  }

  // مراجعة المرتجع ميدانياً
  async conductFieldInspection(returnId: string, inspectionData: {
    inspectorId: string;
    actualCondition: string;
    photos: string[];
    recommendApproval: boolean;
    notes: string;
  }): Promise<void> {
    return apiService.patch(`/workflow/returns/${returnId}/inspect`, inspectionData);
  }
}

export const workflowService = new WorkflowService();
