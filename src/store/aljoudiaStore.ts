
interface Product {
  id: string;
  name: string;
  code: string;
  category: string;
  price: number;
  image?: string;
  departmentId: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

interface Department {
  id: string;
  name: string;
  description: string;
  chefId?: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

interface Chef {
  id: string;
  name: string;
  email: string;
  phone: string;
  departmentId?: string;
  status: 'active' | 'inactive';
  specialties: string[];
  createdAt: string;
}

interface Branch {
  id: string;
  name: string;
  location: string;
  manager: string;
  phone: string;
  email: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface Order {
  id: string;
  branchId: string;
  products: OrderProduct[];
  status: 'pending' | 'approved' | 'in_production' | 'completed' | 'ready' | 'delivered';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  approvedAt?: string;
  completedAt?: string;
  deliveredAt?: string;
  notes?: string;
  reviewedBy?: string;
  reviewedAt?: string;
}

interface OrderProduct {
  productId: string;
  productName: string;
  quantity: number;
  departmentId: string;
  departmentName: string;
  chefId?: string;
  status: 'pending' | 'assigned' | 'in_progress' | 'completed';
  startedAt?: string;
  completedAt?: string;
}

export interface Return {
  id: string;
  orderId: string;
  branchId: string;
  products: ReturnProduct[];
  reason: string;
  status: 'pending' | 'approved' | 'rejected' | 'processed';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  approvedAt?: string;
  processedAt?: string;
  notes?: string;
  reviewedBy?: string;
  reviewedAt?: string;
}

interface ReturnProduct {
  productId: string;
  productName: string;
  quantity: number;
  reason: string;
}

interface Task {
  id: string;
  orderId: string;
  chefId: string;
  departmentId: string;
  products: OrderProduct[];
  status: 'assigned' | 'in_progress' | 'completed' | 'reviewed';
  priority: 'low' | 'medium' | 'high';
  assignedAt: string;
  startedAt?: string;
  completedAt?: string;
  reviewedAt?: string;
  notes?: string;
}

class AljoudiaStore {
  private readonly STORAGE_KEY = 'aljoudia_store';
  
  private data = {
    departments: [] as Department[],
    chefs: [] as Chef[],
    branches: [] as Branch[],
    products: [] as Product[],
    orders: [] as Order[],
    returns: [] as Return[],
    tasks: [] as Task[],
    inventory: {} as Record<string, Record<string, number>>, // branchId -> productId -> quantity
    lastUpdated: new Date().toISOString()
  };

  constructor() {
    this.loadFromStorage();
    this.initializeDefaultData();
  }

  private loadFromStorage() {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        this.data = { ...this.data, ...JSON.parse(stored) };
      }
    } catch (error) {
      console.error('Error loading from storage:', error);
    }
  }

  private saveToStorage() {
    try {
      this.data.lastUpdated = new Date().toISOString();
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.data));
    } catch (error) {
      console.error('Error saving to storage:', error);
    }
  }

  private initializeDefaultData() {
    if (this.data.departments.length === 0) {
      this.data.departments = [
        {
          id: 'dep_001',
          name: 'قسم الكيك',
          description: 'إنتاج جميع أنواع الكيك والتورتات',
          status: 'active',
          createdAt: new Date().toISOString()
        },
        {
          id: 'dep_002', 
          name: 'قسم الحلويات الشرقية',
          description: 'إنتاج الكنافة والبقلاوة والمعمول',
          status: 'active',
          createdAt: new Date().toISOString()
        },
        {
          id: 'dep_003',
          name: 'قسم التارت',
          description: 'إنتاج التارت والمعجنات الحلوة',
          status: 'active',
          createdAt: new Date().toISOString()
        }
      ];
    }

    if (this.data.branches.length === 0) {
      this.data.branches = [
        {
          id: 'branch_001',
          name: 'فرع الرياض الرئيسي',
          location: 'الرياض - حي العليا',
          manager: 'أحمد محمد',
          phone: '0112345678',
          email: 'riyadh@aljoudia.com',
          status: 'active',
          createdAt: new Date().toISOString()
        },
        {
          id: 'branch_002',
          name: 'فرع جدة التجاري',
          location: 'جدة - شارع التحلية',
          manager: 'فاطمة أحمد',
          phone: '0122345678',
          email: 'jeddah@aljoudia.com',
          status: 'active',
          createdAt: new Date().toISOString()
        }
      ];
    }

    this.saveToStorage();
  }

  // Department Management
  getDepartments(): Department[] {
    return this.data.departments;
  }

  addDepartment(department: Omit<Department, 'id' | 'createdAt'>): Department {
    const newDepartment: Department = {
      ...department,
      id: `dep_${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    this.data.departments.push(newDepartment);
    this.saveToStorage();
    return newDepartment;
  }

  updateDepartment(id: string, updates: Partial<Department>): Department | null {
    const index = this.data.departments.findIndex(d => d.id === id);
    if (index === -1) return null;
    
    this.data.departments[index] = { ...this.data.departments[index], ...updates };
    this.saveToStorage();
    return this.data.departments[index];
  }

  deleteDepartment(id: string): boolean {
    const index = this.data.departments.findIndex(d => d.id === id);
    if (index === -1) return false;
    
    this.data.departments.splice(index, 1);
    this.saveToStorage();
    return true;
  }

  // Chef Management
  getChefs(): Chef[] {
    return this.data.chefs;
  }

  addChef(chef: Omit<Chef, 'id' | 'createdAt'>): Chef {
    const newChef: Chef = {
      ...chef,
      id: `chef_${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    this.data.chefs.push(newChef);
    this.saveToStorage();
    return newChef;
  }

  updateChef(id: string, updates: Partial<Chef>): Chef | null {
    const index = this.data.chefs.findIndex(c => c.id === id);
    if (index === -1) return null;
    
    this.data.chefs[index] = { ...this.data.chefs[index], ...updates };
    this.saveToStorage();
    return this.data.chefs[index];
  }

  assignChefToDepartment(chefId: string, departmentId: string): boolean {
    const chef = this.updateChef(chefId, { departmentId });
    const department = this.updateDepartment(departmentId, { chefId });
    return !!(chef && department);
  }

  // Order Management
  getOrders(): Order[] {
    return this.data.orders;
  }

  addOrder(order: Omit<Order, 'id' | 'createdAt'>): Order {
    const newOrder: Order = {
      ...order,
      id: `ORD-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    this.data.orders.push(newOrder);
    this.saveToStorage();
    return newOrder;
  }

  updateOrderStatus(orderId: string, status: Order['status'], notes?: string): Order | null {
    const index = this.data.orders.findIndex(o => o.id === orderId);
    if (index === -1) return null;

    const updates: Partial<Order> = { status };
    if (notes) updates.notes = notes;

    switch (status) {
      case 'approved':
        updates.approvedAt = new Date().toISOString();
        break;
      case 'ready':
        updates.completedAt = new Date().toISOString();
        break;
      case 'delivered':
        updates.deliveredAt = new Date().toISOString();
        break;
    }

    this.data.orders[index] = { ...this.data.orders[index], ...updates };
    this.saveToStorage();
    return this.data.orders[index];
  }

  // Task Management
  getTasks(): Task[] {
    return this.data.tasks;
  }

  createTasksFromOrder(orderId: string): Task[] {
    const order = this.data.orders.find(o => o.id === orderId);
    if (!order) return [];

    const tasksGrouped = order.products.reduce((acc, product) => {
      const key = `${product.departmentId}_${product.chefId || 'unassigned'}`;
      if (!acc[key]) {
        acc[key] = {
          departmentId: product.departmentId,
          chefId: product.chefId || '',
          products: []
        };
      }
      acc[key].products.push(product);
      return acc;
    }, {} as Record<string, { departmentId: string; chefId: string; products: OrderProduct[] }>);

    const newTasks = Object.values(tasksGrouped).map(group => ({
      id: `task_${Date.now()}_${Math.random()}`,
      orderId,
      chefId: group.chefId,
      departmentId: group.departmentId,
      products: group.products,
      status: 'assigned' as const,
      priority: order.priority,
      assignedAt: new Date().toISOString()
    }));

    this.data.tasks.push(...newTasks);
    this.saveToStorage();
    return newTasks;
  }

  updateTaskStatus(taskId: string, status: Task['status'], notes?: string): Task | null {
    const index = this.data.tasks.findIndex(t => t.id === taskId);
    if (index === -1) return null;

    const updates: Partial<Task> = { status };
    if (notes) updates.notes = notes;

    switch (status) {
      case 'in_progress':
        updates.startedAt = new Date().toISOString();
        break;
      case 'completed':
        updates.completedAt = new Date().toISOString();
        break;
      case 'reviewed':
        updates.reviewedAt = new Date().toISOString();
        break;
    }

    this.data.tasks[index] = { ...this.data.tasks[index], ...updates };
    this.saveToStorage();
    return this.data.tasks[index];
  }

  // Returns Management
  getReturns(): Return[] {
    return this.data.returns;
  }

  addReturn(returnData: Omit<Return, 'id' | 'createdAt'>): Return {
    const newReturn: Return = {
      ...returnData,
      id: `RET-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    this.data.returns.push(newReturn);
    this.saveToStorage();
    return newReturn;
  }

  updateReturnStatus(returnId: string, status: Return['status'], notes?: string): Return | null {
    const index = this.data.returns.findIndex(r => r.id === returnId);
    if (index === -1) return null;

    const updates: Partial<Return> = { status };
    if (notes) updates.notes = notes;
    if (status === 'approved') updates.approvedAt = new Date().toISOString();

    this.data.returns[index] = { ...this.data.returns[index], ...updates };
    this.saveToStorage();
    return this.data.returns[index];
  }

  // Reports and Analytics
  generateReport(type: 'daily' | 'weekly' | 'monthly' | 'yearly', branchId?: string) {
    const now = new Date();
    let startDate: Date;
    
    switch (type) {
      case 'daily':
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        break;
      case 'weekly':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'monthly':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      case 'yearly':
        startDate = new Date(now.getFullYear(), 0, 1);
        break;
    }

    const filteredOrders = this.data.orders.filter(order => {
      const orderDate = new Date(order.createdAt);
      const matchesDate = orderDate >= startDate;
      const matchesBranch = !branchId || order.branchId === branchId;
      return matchesDate && matchesBranch;
    });

    const filteredReturns = this.data.returns.filter(ret => {
      const returnDate = new Date(ret.createdAt);
      const matchesDate = returnDate >= startDate;
      const matchesBranch = !branchId || ret.branchId === branchId;
      return matchesDate && matchesBranch;
    });

    return {
      period: type,
      startDate: startDate.toISOString(),
      endDate: now.toISOString(),
      branchId,
      totalOrders: filteredOrders.length,
      totalReturns: filteredReturns.length,
      ordersByStatus: this.groupBy(filteredOrders, 'status'),
      returnsByStatus: this.groupBy(filteredReturns, 'status'),
      topOrderedProducts: this.getTopOrderedProducts(filteredOrders),
      topReturnedProducts: this.getTopReturnedProducts(filteredReturns),
      branchPerformance: this.getBranchPerformance(filteredOrders, filteredReturns)
    };
  }

  private groupBy<T>(array: T[], key: keyof T): Record<string, number> {
    return array.reduce((acc, item) => {
      const value = String(item[key]);
      acc[value] = (acc[value] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  }

  private getTopOrderedProducts(orders: Order[]): any[] {
    const productCounts: Record<string, number> = {};
    
    orders.forEach(order => {
      order.products.forEach(product => {
        productCounts[product.productName] = (productCounts[product.productName] || 0) + product.quantity;
      });
    });

    return Object.entries(productCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 10)
      .map(([name, count]) => ({ name, count }));
  }

  private getTopReturnedProducts(returns: Return[]): any[] {
    const productCounts: Record<string, number> = {};
    
    returns.forEach(returnItem => {
      returnItem.products.forEach(product => {
        productCounts[product.productName] = (productCounts[product.productName] || 0) + product.quantity;
      });
    });

    return Object.entries(productCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 10)
      .map(([name, count]) => ({ name, count }));
  }

  private getBranchPerformance(orders: Order[], returns: Return[]) {
    const branches = this.data.branches.reduce((acc, branch) => {
      acc[branch.id] = {
        name: branch.name,
        orders: 0,
        returns: 0
      };
      return acc;
    }, {} as Record<string, any>);

    orders.forEach(order => {
      if (branches[order.branchId]) {
        branches[order.branchId].orders++;
      }
    });

    returns.forEach(ret => {
      if (branches[ret.branchId]) {
        branches[ret.branchId].returns++;
      }
    });

    return Object.values(branches);
  }

  // Inventory Management
  updateInventory(branchId: string, productId: string, quantity: number): void {
    if (!this.data.inventory[branchId]) {
      this.data.inventory[branchId] = {};
    }
    this.data.inventory[branchId][productId] = quantity;
    this.saveToStorage();
  }

  getInventory(branchId?: string): Record<string, Record<string, number>> | Record<string, number> {
    if (branchId) {
      return this.data.inventory[branchId] || {};
    }
    return this.data.inventory;
  }
}

export const aljoudiaStore = new AljoudiaStore();
export type { Department, Chef, Branch, Product };
