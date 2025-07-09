

interface Product {
  id: string;
  name: string;
  code: string;
  price: number;
  departmentId: string;
  departmentName: string;
  image?: string;
  description?: string;
}

interface Department {
  id: string;
  name: string;
  description: string;
  chefs: string[];
  createdAt: string;
  updatedAt: string;
}

interface Chef {
  id: string;
  name: string;
  email: string;
  phone: string;
  departmentId: string;
  departmentName: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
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
  updatedAt: string;
}

interface OrderProduct {
  productId: string;
  productName: string;
  productCode: string;
  quantity: number;
  price: number;
  departmentId: string;
  departmentName: string;
  status: 'pending' | 'assigned' | 'in_progress' | 'completed';
}

interface Order {
  id: string;
  branchId: string;
  branchName: string;
  products: OrderProduct[];
  totalAmount: number;
  status: 'pending' | 'approved' | 'in_production' | 'ready' | 'delivered' | 'completed';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  updatedAt: string;
  approvedAt?: string;
  completedAt?: string;
  deliveredAt?: string;
  notes?: string;
}

interface ReturnProduct {
  productId: string;
  productName: string;
  productCode: string;
  quantity: number;
  reason: string;
  condition: 'damaged' | 'expired' | 'wrong_item' | 'excess';
}

interface Return {
  id: string;
  orderId: string;
  branchId: string;
  branchName: string;
  products: ReturnProduct[];
  totalAmount: number;
  status: 'pending' | 'approved' | 'processed' | 'completed';
  priority: 'low' | 'medium' | 'high';
  reason: string;
  createdAt: string;
  updatedAt: string;
  approvedAt?: string;
  processedAt?: string;
  completedAt?: string;
  notes?: string;
}

interface TaskProduct {
  productId: string;
  productName: string;
  productCode: string;
  quantity: number;
  departmentId: string;
  departmentName: string;
}

interface Task {
  id: string;
  orderId: string;
  departmentId: string;
  departmentName: string;
  chefId: string;
  chefName: string;
  products: TaskProduct[];
  status: 'assigned' | 'in_progress' | 'completed' | 'reviewed';
  priority: 'low' | 'medium' | 'high';
  assignedAt: string;
  startedAt?: string;
  completedAt?: string;
  reviewedAt?: string;
  notes?: string;
}

class AljoudiaStore {
  private departments: Department[] = [];
  private chefs: Chef[] = [];
  private branches: Branch[] = [];
  private orders: Order[] = [];
  private returns: Return[] = [];
  private tasks: Task[] = [];
  private products: Product[] = [];

  constructor() {
    this.loadFromStorage();
    this.initializeDefaultData();
  }

  private loadFromStorage() {
    try {
      const stored = localStorage.getItem('aljoudia_data');
      if (stored) {
        const data = JSON.parse(stored);
        this.departments = data.departments || [];
        this.chefs = data.chefs || [];
        this.branches = data.branches || [];
        this.orders = data.orders || [];
        this.returns = data.returns || [];
        this.tasks = data.tasks || [];
        this.products = data.products || [];
      }
    } catch (error) {
      console.error('Error loading data from storage:', error);
    }
  }

  private saveToStorage() {
    try {
      const data = {
        departments: this.departments,
        chefs: this.chefs,
        branches: this.branches,
        orders: this.orders,
        returns: this.returns,
        tasks: this.tasks,
        products: this.products,
        lastUpdated: new Date().toISOString()
      };
      localStorage.setItem('aljoudia_data', JSON.stringify(data));
    } catch (error) {
      console.error('Error saving data to storage:', error);
    }
  }

  private initializeDefaultData() {
    if (this.departments.length === 0) {
      this.departments = [
        {
          id: 'dept_001',
          name: 'المخبوزات',
          description: 'قسم إنتاج الخبز والمعجنات',
          chefs: ['chef_001'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: 'dept_002',
          name: 'الحلويات',
          description: 'قسم إنتاج الحلويات والكعك',
          chefs: ['chef_002'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      ];
    }

    if (this.chefs.length === 0) {
      this.chefs = [
        {
          id: 'chef_001',
          name: 'أحمد محمد',
          email: 'ahmed@aljoudia.com',
          phone: '01234567890',
          departmentId: 'dept_001',
          departmentName: 'المخبوزات',
          status: 'active',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: 'chef_002',
          name: 'فاطمة علي',
          email: 'fatima@aljoudia.com',
          phone: '01234567891',
          departmentId: 'dept_002',
          departmentName: 'الحلويات',
          status: 'active',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      ];
    }

    if (this.branches.length === 0) {
      this.branches = [
        {
          id: 'branch_001',
          name: 'فرع الرياض الرئيسي',
          location: 'الرياض - حي النخيل',
          manager: 'سعد الأحمد',
          phone: '011234567',
          email: 'riyadh@aljoudia.com',
          status: 'active',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      ];
    }

    if (this.products.length === 0) {
      this.products = [
        {
          id: 'prod_001',
          name: 'خبز عربي',
          code: 'BR001',
          price: 2.5,
          departmentId: 'dept_001',
          departmentName: 'المخبوزات'
        },
        {
          id: 'prod_002',
          name: 'كعك بالتمر',
          code: 'CK001',
          price: 15.0,
          departmentId: 'dept_002',
          departmentName: 'الحلويات'
        }
      ];
    }

    this.saveToStorage();
  }

  // Department methods
  getDepartments(): Department[] {
    return [...this.departments];
  }

  addDepartment(department: Omit<Department, 'id' | 'createdAt' | 'updatedAt'>): Department {
    const newDepartment: Department = {
      ...department,
      id: `dept_${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    this.departments.push(newDepartment);
    this.saveToStorage();
    return newDepartment;
  }

  updateDepartment(id: string, updates: Partial<Department>): Department | null {
    const index = this.departments.findIndex(dept => dept.id === id);
    if (index === -1) return null;
    
    this.departments[index] = {
      ...this.departments[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    
    this.saveToStorage();
    return this.departments[index];
  }

  deleteDepartment(id: string): boolean {
    const index = this.departments.findIndex(dept => dept.id === id);
    if (index === -1) return false;
    
    this.departments.splice(index, 1);
    this.saveToStorage();
    return true;
  }

  // Chef methods
  getChefs(): Chef[] {
    return [...this.chefs];
  }

  addChef(chef: Omit<Chef, 'id' | 'createdAt' | 'updatedAt'>): Chef {
    const newChef: Chef = {
      ...chef,
      id: `chef_${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    this.chefs.push(newChef);
    this.saveToStorage();
    return newChef;
  }

  updateChef(id: string, updates: Partial<Chef>): Chef | null {
    const index = this.chefs.findIndex(chef => chef.id === id);
    if (index === -1) return null;
    
    this.chefs[index] = {
      ...this.chefs[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    
    this.saveToStorage();
    return this.chefs[index];
  }

  deleteChef(id: string): boolean {
    const index = this.chefs.findIndex(chef => chef.id === id);
    if (index === -1) return false;
    
    this.chefs.splice(index, 1);
    this.saveToStorage();
    return true;
  }

  // Order methods
  getOrders(): Order[] {
    return [...this.orders];
  }

  addOrder(order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Order {
    const newOrder: Order = {
      ...order,
      id: `order_${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    this.orders.push(newOrder);
    this.saveToStorage();
    return newOrder;
  }

  updateOrderStatus(id: string, status: Order['status'], notes?: string): Order | null {
    const index = this.orders.findIndex(order => order.id === id);
    if (index === -1) return null;
    
    const updates: Partial<Order> = { 
      status, 
      updatedAt: new Date().toISOString() 
    };
    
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
    
    this.orders[index] = { ...this.orders[index], ...updates };
    this.saveToStorage();
    return this.orders[index];
  }

  // Task methods
  getTasks(): Task[] {
    return [...this.tasks];
  }

  addTask(task: Omit<Task, 'id' | 'assignedAt'>): Task {
    const newTask: Task = {
      ...task,
      id: `task_${Date.now()}`,
      assignedAt: new Date().toISOString()
    };
    
    this.tasks.push(newTask);
    this.saveToStorage();
    return newTask;
  }

  updateTaskStatus(id: string, status: Task['status'], notes?: string): Task | null {
    const index = this.tasks.findIndex(task => task.id === id);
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
    
    this.tasks[index] = { ...this.tasks[index], ...updates };
    this.saveToStorage();
    return this.tasks[index];
  }

  // Return methods
  getReturns(): Return[] {
    return [...this.returns];
  }

  addReturn(returnItem: Omit<Return, 'id' | 'createdAt' | 'updatedAt'>): Return {
    const newReturn: Return = {
      ...returnItem,
      id: `return_${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    this.returns.push(newReturn);
    this.saveToStorage();
    return newReturn;
  }

  updateReturnStatus(id: string, status: Return['status'], notes?: string): Return | null {
    const index = this.returns.findIndex(returnItem => returnItem.id === id);
    if (index === -1) return null;
    
    const updates: Partial<Return> = { 
      status, 
      updatedAt: new Date().toISOString() 
    };
    
    if (notes) updates.notes = notes;
    
    switch (status) {
      case 'approved':
        updates.approvedAt = new Date().toISOString();
        break;
      case 'processed':
        updates.processedAt = new Date().toISOString();
        break;
      case 'completed':
        updates.completedAt = new Date().toISOString();
        break;
    }
    
    this.returns[index] = { ...this.returns[index], ...updates };
    this.saveToStorage();
    return this.returns[index];
  }

  // Product methods
  getProducts(): Product[] {
    return [...this.products];
  }

  addProduct(product: Omit<Product, 'id'>): Product {
    const newProduct: Product = {
      ...product,
      id: `prod_${Date.now()}`
    };
    
    this.products.push(newProduct);
    this.saveToStorage();
    return newProduct;
  }

  updateProduct(id: string, updates: Partial<Product>): Product | null {
    const index = this.products.findIndex(product => product.id === id);
    if (index === -1) return null;
    
    this.products[index] = { ...this.products[index], ...updates };
    this.saveToStorage();
    return this.products[index];
  }

  deleteProduct(id: string): boolean {
    const index = this.products.findIndex(product => product.id === id);
    if (index === -1) return false;
    
    this.products.splice(index, 1);
    this.saveToStorage();
    return true;
  }

  // Branch methods
  getBranches(): Branch[] {
    return [...this.branches];
  }

  addBranch(branch: Omit<Branch, 'id' | 'createdAt' | 'updatedAt'>): Branch {
    const newBranch: Branch = {
      ...branch,
      id: `branch_${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    this.branches.push(newBranch);
    this.saveToStorage();
    return newBranch;
  }

  updateBranch(id: string, updates: Partial<Branch>): Branch | null {
    const index = this.branches.findIndex(branch => branch.id === id);
    if (index === -1) return null;
    
    this.branches[index] = {
      ...this.branches[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    
    this.saveToStorage();
    return this.branches[index];
  }

  deleteBranch(id: string): boolean {
    const index = this.branches.findIndex(branch => branch.id === id);
    if (index === -1) return false;
    
    this.branches.splice(index, 1);
    this.saveToStorage();
    return true;
  }

  // Reporting methods
  generateReport(filters: {
    startDate?: string;
    endDate?: string;
    branchId?: string;
    departmentId?: string;
    period?: 'daily' | 'weekly' | 'monthly' | 'yearly';
  }) {
    const filteredOrders = this.orders.filter(order => {
      if (filters.startDate && order.createdAt < filters.startDate) return false;
      if (filters.endDate && order.createdAt > filters.endDate) return false;
      if (filters.branchId && order.branchId !== filters.branchId) return false;
      return true;
    });

    const filteredReturns = this.returns.filter(returnItem => {
      if (filters.startDate && returnItem.createdAt < filters.startDate) return false;
      if (filters.endDate && returnItem.createdAt > filters.endDate) return false;
      if (filters.branchId && returnItem.branchId !== filters.branchId) return false;
      return true;
    });

    return {
      totalOrders: filteredOrders.length,
      totalReturns: filteredReturns.length,
      ordersByStatus: this.groupBy(filteredOrders, 'status'),
      returnsByStatus: this.groupBy(filteredReturns, 'status'),
      topOrderedProducts: this.getTopOrderedProducts(filteredOrders),
      topReturnedProducts: this.getTopReturnedProducts(filteredReturns),
      branchPerformance: this.getBranchPerformance(filteredOrders, filteredReturns)
    };
  }

  private groupBy<T extends Record<string, any>>(array: T[], key: keyof T): Record<string, number> {
    return array.reduce((acc, item) => {
      const value = item[key] as string;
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

  private getBranchPerformance(orders: Order[], returns: Return[]): any[] {
    const branchStats: Record<string, { orders: number; returns: number }> = {};
    
    orders.forEach(order => {
      if (!branchStats[order.branchName]) {
        branchStats[order.branchName] = { orders: 0, returns: 0 };
      }
      branchStats[order.branchName].orders++;
    });
    
    returns.forEach(returnItem => {
      if (!branchStats[returnItem.branchName]) {
        branchStats[returnItem.branchName] = { orders: 0, returns: 0 };
      }
      branchStats[returnItem.branchName].returns++;
    });

    return Object.entries(branchStats).map(([name, stats]) => ({
      branchName: name,
      ...stats
    }));
  }
}

export const aljoudiaStore = new AljoudiaStore();
export type { Department, Chef, Branch, Product, Order, Return, Task };

