
import { apiService } from './api';
import { Task } from '@/store/aljoudiaStore';

export interface TaskAssignment {
  taskId: string;
  chefId: string;
  departmentId: string;
  estimatedDuration: number; // بالدقائق
  priority: 'low' | 'medium' | 'high';
  notes?: string;
}

export interface TaskTimer {
  taskId: string;
  chefId: string;
  startTime: string;
  endTime?: string;
  pausedDuration: number; // بالثواني
  actualDuration?: number; // بالثواني
  status: 'running' | 'paused' | 'completed';
}

export interface ProductionMetrics {
  chefId: string;
  taskId: string;
  plannedTime: number;
  actualTime: number;
  efficiency: number; // النسبة المئوية
  qualityScore?: number;
}

export class TaskService {
  // تكليف المهام للشيفات
  async assignTask(assignment: TaskAssignment): Promise<Task> {
    return apiService.post<Task>('/tasks/assign', assignment);
  }

  // الحصول على مهام الشيف
  async getChefTasks(chefId: string, status?: Task['status']): Promise<Task[]> {
    const queryParams = status ? `?status=${status}` : '';
    return apiService.get<Task[]>(`/chefs/${chefId}/tasks${queryParams}`);
  }

  // بدء تنفيذ المهمة مع المؤقت
  async startTask(taskId: string, chefId: string): Promise<TaskTimer> {
    return apiService.post<TaskTimer>(`/tasks/${taskId}/start`, { chefId });
  }

  // إيقاف المؤقت مؤقتاً
  async pauseTask(taskId: string): Promise<TaskTimer> {
    return apiService.patch<TaskTimer>(`/tasks/${taskId}/pause`, {});
  }

  // استئناف المؤقت
  async resumeTask(taskId: string): Promise<TaskTimer> {
    return apiService.patch<TaskTimer>(`/tasks/${taskId}/resume`, {});
  }

  // إنهاء المهمة
  async completeTask(taskId: string, completionData: {
    actualQuantity: number;
    qualityNotes?: string;
    images?: string[];
  }): Promise<Task> {
    return apiService.patch<Task>(`/tasks/${taskId}/complete`, completionData);
  }

  // الحصول على معلومات المؤقت
  async getTaskTimer(taskId: string): Promise<TaskTimer> {
    return apiService.get<TaskTimer>(`/tasks/${taskId}/timer`);
  }

  // الحصول على مقاييس الأداء
  async getProductionMetrics(chefId?: string, departmentId?: string, dateRange?: {
    startDate: string;
    endDate: string;
  }): Promise<ProductionMetrics[]> {
    const queryParams = new URLSearchParams();
    if (chefId) queryParams.append('chefId', chefId);
    if (departmentId) queryParams.append('departmentId', departmentId);
    if (dateRange) {
      queryParams.append('startDate', dateRange.startDate);
      queryParams.append('endDate', dateRange.endDate);
    }
    
    const endpoint = `/production/metrics${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return apiService.get<ProductionMetrics[]>(endpoint);
  }

  // مراجعة المهمة من مدير الإنتاج
  async reviewTask(taskId: string, reviewData: {
    approved: boolean;
    qualityScore: number;
    feedback?: string;
    requiresRework: boolean;
  }): Promise<Task> {
    return apiService.patch<Task>(`/tasks/${taskId}/review`, reviewData);
  }

  // الحصول على المهام المكتملة للمراجعة
  async getTasksForReview(departmentId?: string): Promise<Task[]> {
    const queryParams = departmentId ? `?departmentId=${departmentId}` : '';
    return apiService.get<Task[]>(`/tasks/pending-review${queryParams}`);
  }
}

export const taskService = new TaskService();
