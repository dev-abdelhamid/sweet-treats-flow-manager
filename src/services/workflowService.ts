
import { apiService } from './api';
import { Order, Task, Chef, Department } from '@/store/aljoudiaStore';
import { mockDatabase } from '@/database/mockDatabase';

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

  // توزيع المهام التلقائي الذكي
  async smartTaskDistribution(orderId: string): Promise<{
    assignments: TaskAssignment[];
    totalEstimatedTime: number;
    conflictWarnings: string[];
  }> {
    const order = mockDatabase.getAllOrders().find(o => o.id === orderId);
    if (!order) throw new Error('Order not found');

    const assignments: TaskAssignment[] = [];
    const departments = mockDatabase.getAllDepartments();
    const products = mockDatabase.getAllProducts();
    const chefs = mockDatabase.getAllChefs();
    const conflictWarnings: string[] = [];

    let totalEstimatedTime = 0;

    for (const orderProduct of order.products) {
      const product = products.find(p => p.id === orderProduct.productId);
      if (!product || !product.departmentId) continue;

      const department = departments.find(d => d.id === product.departmentId);
      if (!department) continue;

      // الحصول على الشيفات المتاحين للقسم
      const availableChefs = chefs.filter(c => 
        c.departmentId === department.id && 
        c.status === 'active'
      );

      if (availableChefs.length === 0) {
        conflictWarnings.push(`لا يوجد شيفات متاحين لقسم ${department.name}`);
        continue;
      }

      // حساب النقاط لكل شيف
      const chefScores = availableChefs.map(chef => {
        const currentWorkload = this.getChefCurrentWorkload(chef.id);
        const efficiencyScore = chef.avgRating * 20;
        const experienceScore = Math.min(chef.experience * 5, 50);
        const workloadScore = Math.max(100 - currentWorkload * 2, 10);
        
        return {
          chef,
          score: efficiencyScore + experienceScore + workloadScore,
          currentWorkload
        };
      });

      // اختيار أفضل شيف
      const bestChefMatch = chefScores.reduce((best, current) => 
        current.score > best.score ? current : best
      );

      const estimatedTime = this.calculateTaskEstimatedTime(product.category, orderProduct.quantity);
      totalEstimatedTime += estimatedTime;

      assignments.push({
        taskId: `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        orderId,
        productId: product.id,
        productName: product.name,
        quantity: orderProduct.quantity,
        departmentId: department.id,
        departmentName: department.name,
        chefId: bestChefMatch.chef.id,
        chefName: bestChefMatch.chef.name,
        priority: order.priority || 'medium',
        estimatedTime,
        assignmentReason: `تم اختيار ${bestChefMatch.chef.name} بناءً على التقييم (${bestChefMatch.score.toFixed(1)}) والحمولة الحالية (${bestChefMatch.currentWorkload} مهام)`,
        conflictLevel: bestChefMatch.currentWorkload > 5 ? 'high' : bestChefMatch.currentWorkload > 3 ? 'medium' : 'low'
      });

      // إنشاء المهمة في النظام
      const task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'> = {
        orderId,
        chefId: bestChefMatch.chef.id,
        departmentId: department.id,
        productId: product.id,
        productName: product.name,
        quantity: orderProduct.quantity,
        status: 'assigned',
        priority: order.priority || 'medium',
        dueDate: order.requestedDeliveryDate,
        assignedAt: new Date().toISOString(),
        notes: `تم التوزيع التلقائي الذكي - التقييم: ${bestChefMatch.score.toFixed(1)}`
      };

      mockDatabase.addTask(task);
    }

    return {
      assignments,
      totalEstimatedTime,
      conflictWarnings
    };
  }

  // إعادة توزيع المهام بناءً على الأولوية والحمولة
  async rebalanceWorkload(departmentId?: string): Promise<{
    rebalanced: TaskAssignment[];
    improvementMetrics: {
      avgWorkloadBefore: number;
      avgWorkloadAfter: number;
      efficiencyImprovement: number;
    };
  }> {
    const chefs = departmentId 
      ? mockDatabase.getAllChefs().filter(c => c.departmentId === departmentId)
      : mockDatabase.getAllChefs();

    const pendingTasks = mockDatabase.getAllTasks().filter(t => 
      t.status === 'assigned' || t.status === 'pending'
    );

    // حساب الحمولة الحالية
    const workloadBefore = chefs.map(chef => ({
      chef,
      workload: this.getChefCurrentWorkload(chef.id)
    }));

    const avgWorkloadBefore = workloadBefore.reduce((sum, c) => sum + c.workload, 0) / chefs.length;

    // إعادة التوزيع
    const rebalanced: TaskAssignment[] = [];
    
    // ترتيب المهام حسب الأولوية
    const sortedTasks = pendingTasks.sort((a, b) => {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    });

    for (const task of sortedTasks) {
      const availableChefs = chefs.filter(c => 
        c.departmentId === task.departmentId && c.status === 'active'
      );

      if (availableChefs.length === 0) continue;

      // العثور على أقل شيف مشغول
      const leastBusyChef = availableChefs.reduce((least, current) => {
        const currentWorkload = this.getChefCurrentWorkload(current.id);
        const leastWorkload = this.getChefCurrentWorkload(least.id);
        return currentWorkload < leastWorkload ? current : least;
      });

      if (task.chefId !== leastBusyChef.id) {
        // إعادة تعيين المهمة
        mockDatabase.updateTask(task.id, { chefId: leastBusyChef.id });
        
        rebalanced.push({
          taskId: task.id,
          orderId: task.orderId,
          productId: task.productId,
          productName: task.productName,
          quantity: task.quantity,
          departmentId: task.departmentId!,
          departmentName: mockDatabase.getAllDepartments().find(d => d.id === task.departmentId)?.name || '',
          chefId: leastBusyChef.id,
          chefName: leastBusyChef.name,
          priority: task.priority,
          estimatedTime: this.calculateTaskEstimatedTime('', task.quantity),
          assignmentReason: `إعادة توزيع لتحسين التوازن - من حمولة ${this.getChefCurrentWorkload(task.chefId!)} إلى ${this.getChefCurrentWorkload(leastBusyChef.id)}`,
          conflictLevel: 'low'
        });
      }
    }

    // حساب التحسن
    const workloadAfter = chefs.map(chef => ({
      chef,
      workload: this.getChefCurrentWorkload(chef.id)
    }));

    const avgWorkloadAfter = workloadAfter.reduce((sum, c) => sum + c.workload, 0) / chefs.length;
    const efficiencyImprovement = ((avgWorkloadBefore - avgWorkloadAfter) / avgWorkloadBefore) * 100;

    return {
      rebalanced,
      improvementMetrics: {
        avgWorkloadBefore,
        avgWorkloadAfter,
        efficiencyImprovement
      }
    };
  }

  // الحصول على الحمولة الحالية للشيف
  private getChefCurrentWorkload(chefId: string): number {
    const activeTasks = mockDatabase.getAllTasks().filter(t => 
      t.chefId === chefId && 
      (t.status === 'assigned' || t.status === 'in_progress')
    );
    return activeTasks.length;
  }

  // حساب الوقت المتوقع للمهمة
  private calculateTaskEstimatedTime(category: string, quantity: number): number {
    const baseTimePerUnit: Record<string, number> = {
      'خبز': 15,
      'حلويات': 30,
      'معجنات': 20,
      'كيك': 45,
      'فطائر': 25,
      'default': 20
    };

    const baseTime = baseTimePerUnit[category] || baseTimePerUnit.default;
    return baseTime * quantity;
  }

  // تحليل عقد الاختناق في سير العمل
  async analyzeBottlenecks(dateRange?: { startDate: string; endDate: string }): Promise<{
    bottlenecks: {
      stage: string;
      avgWaitTime: number;
      queueLength: number;
      efficiency: number;
      recommendations: string[];
    }[];
    overallEfficiency: number;
    criticalPaths: string[];
  }> {
    // في التطبيق الحقيقي، سيتم تحليل البيانات الفعلية
    return {
      bottlenecks: [
        {
          stage: 'quality_check',
          avgWaitTime: 45,
          queueLength: 12,
          efficiency: 65,
          recommendations: [
            'إضافة مفتش جودة إضافي',
            'تبسيط عملية الفحص',
            'استخدام نماذج فحص رقمية'
          ]
        },
        {
          stage: 'in_production',
          avgWaitTime: 30,
          queueLength: 8,
          efficiency: 78,
          recommendations: [
            'إعادة توزيع المهام',
            'تدريب الشيفات على مهارات متعددة',
            'تحسين ترتيب المطبخ'
          ]
        }
      ],
      overallEfficiency: 82.5,
      criticalPaths: [
        'technical_review → task_assignment → production',
        'quality_check → ready_for_delivery'
      ]
    };
  }
}

interface TaskAssignment {
  taskId: string;
  orderId: string;
  productId: string;
  productName: string;
  quantity: number;
  departmentId: string;
  departmentName: string;
  chefId: string;
  chefName: string;
  priority: 'low' | 'medium' | 'high';
  estimatedTime: number;
  assignmentReason: string;
  conflictLevel: 'low' | 'medium' | 'high';
}

export const workflowService = new WorkflowService();
