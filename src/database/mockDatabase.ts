import { User, Branch, Department, Chef, Product, Order, Task, Return } from '@/store/aljoudiaStore';

// إضافة واجهات جديدة لدعم النظام المتكامل
export interface Sale {
  id: string;
  branchId: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  customerId?: string;
  paymentMethod: 'cash' | 'card' | 'online';
  createdAt: string;
}

export interface StockMovement {
  id: string;
  branchId: string;
  productId: string;
  type: 'in' | 'out' | 'adjustment';
  quantity: number;
  previousStock: number;
  newStock: number;
  reason: string;
  orderId?: string;
  saleId?: string;
  returnId?: string;
  createdBy: string;
  createdAt: string;
}

export interface ProductionPlan {
  id: string;
  departmentId: string;
  plannedDate: string;
  products: {
    productId: string;
    plannedQuantity: number;
    priority: 'low' | 'medium' | 'high';
  }[];
  status: 'draft' | 'approved' | 'in_progress' | 'completed';
  createdAt: string;
  updatedAt: string;
}

export interface QualityCheck {
  id: string;
  taskId: string;
  productId: string;
  inspectorId: string;
  passed: boolean;
  score: number; // 1-10
  notes?: string;
  images?: string[];
  checkedAt: string;
}

class MockDatabase {
  private users: User[] = [];
  private branches: Branch[] = [];
  private departments: Department[] = [];
  private chefs: Chef[] = [];
  private products: Product[] = [];
  private orders: Order[] = [];
  private tasks: Task[] = [];
  private returns: Return[] = [];
  private notifications: any[] = [];

  // إضافة البيانات الجديدة
  private sales: Sale[] = [];
  private stockMovements: StockMovement[] = [];
  private productionPlans: ProductionPlan[] = [];
  private qualityChecks: QualityCheck[] = [];
  private inventoryItems: any[] = [];
  private workflowStages: any[] = [];
  private timers: any[] = [];

  private generateId = () => Math.random().toString(36).substring(2) + Date.now().toString(36);

  // طرق إدارة المخزون
  getBranchInventory(branchId: string) {
    return this.inventoryItems.filter(item => item.branchId === branchId);
  }

  updateInventory(branchId: string, productId: string, quantity: number, type: string, orderId?: string) {
    const inventoryItem = this.inventoryItems.find(
      item => item.branchId === branchId && item.productId === productId
    );

    if (inventoryItem) {
      const previousQuantity = inventoryItem.currentQuantity;
      
      if (type === 'order_received') {
        inventoryItem.currentQuantity += quantity;
      } else if (type === 'sale' || type === 'return') {
        inventoryItem.currentQuantity -= quantity;
      }

      inventoryItem.lastUpdated = new Date().toISOString();
      
      // تحديث حالة المخزون
      if (inventoryItem.currentQuantity <= 0) {
        inventoryItem.status = 'out_of_stock';
      } else if (inventoryItem.currentQuantity <= inventoryItem.minThreshold) {
        inventoryItem.status = 'low_stock';
      } else {
        inventoryItem.status = 'in_stock';
      }

      // تسجيل حركة المخزون
      const stockMovement: StockMovement = {
        id: this.generateId(),
        branchId,
        productId,
        type: type as any,
        quantity,
        previousStock: previousQuantity,
        newStock: inventoryItem.currentQuantity,
        reason: `${type} - Order: ${orderId || 'N/A'}`,
        orderId,
        createdBy: 'system',
        createdAt: new Date().toISOString()
      };
      
      this.stockMovements.push(stockMovement);
      return inventoryItem;
    }
    
    return null;
  }

  // تسجيل المبيعات
  recordSale(branchId: string, saleData: { productId: string; quantity: number; price: number }[]) {
    const sales: Sale[] = [];
    
    saleData.forEach(item => {
      const sale: Sale = {
        id: this.generateId(),
        branchId,
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: item.price,
        totalPrice: item.quantity * item.price,
        paymentMethod: 'cash',
        createdAt: new Date().toISOString()
      };
      
      sales.push(sale);
      this.sales.push(sale);
      
      // تحديث المخزون
      this.updateInventory(branchId, item.productId, item.quantity, 'sale');
    });
    
    return sales;
  }

  // إدارة المهام والمؤقتات
  startTaskTimer(taskId: string, chefId: string) {
    const timer = {
      taskId,
      chefId,
      startTime: new Date().toISOString(),
      status: 'running',
      pausedDuration: 0
    };
    
    this.timers.push(timer);
    return timer;
  }

  pauseTaskTimer(taskId: string) {
    const timer = this.timers.find(t => t.taskId === taskId);
    if (timer && timer.status === 'running') {
      timer.status = 'paused';
      timer.pausedAt = new Date().toISOString();
    }
    return timer;
  }

  completeTaskTimer(taskId: string) {
    const timer = this.timers.find(t => t.taskId === taskId);
    if (timer) {
      timer.endTime = new Date().toISOString();
      timer.status = 'completed';
      
      // حساب المدة الإجمالية
      const startTime = new Date(timer.startTime).getTime();
      const endTime = new Date(timer.endTime).getTime();
      timer.actualDuration = Math.floor((endTime - startTime) / 1000) - timer.pausedDuration;
    }
    return timer;
  }

  // إدارة دورة حياة الطلبات
  initiateOrderWorkflow(orderId: string) {
    const workflow = {
      orderId,
      currentStage: 'submitted',
      stages: [
        { stage: 'submitted', status: 'completed', assignedRole: 'branch', startTime: new Date().toISOString(), endTime: new Date().toISOString() },
        { stage: 'reviewed', status: 'pending', assignedRole: 'technical' },
        { stage: 'approved', status: 'pending', assignedRole: 'technical' },
        { stage: 'assigned', status: 'pending', assignedRole: 'production_manager' },
        { stage: 'in_production', status: 'pending', assignedRole: 'chef' },
        { stage: 'quality_check', status: 'pending', assignedRole: 'production_manager' },
        { stage: 'ready_for_delivery', status: 'pending', assignedRole: 'system' },
        { stage: 'delivered', status: 'pending', assignedRole: 'branch' }
      ],
      estimatedCompletionTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString()
    };
    
    this.workflowStages.push(workflow);
    return workflow;
  }

  updateOrderWorkflowStage(orderId: string, newStage: string, notes?: string) {
    const workflow = this.workflowStages.find(w => w.orderId === orderId);
    if (workflow) {
      // تحديث المرحلة السابقة
      const currentStageIndex = workflow.stages.findIndex((s: any) => s.stage === workflow.currentStage);
      if (currentStageIndex >= 0) {
        workflow.stages[currentStageIndex].status = 'completed';
        workflow.stages[currentStageIndex].endTime = new Date().toISOString();
      }
      
      // تحديث المرحلة الجديدة
      workflow.currentStage = newStage;
      const newStageIndex = workflow.stages.findIndex((s: any) => s.stage === newStage);
      if (newStageIndex >= 0) {
        workflow.stages[newStageIndex].status = 'in_progress';
        workflow.stages[newStageIndex].startTime = new Date().toISOString();
        if (notes) {
          workflow.stages[newStageIndex].notes = notes;
        }
      }
      
      workflow.updatedAt = new Date().toISOString();
    }
    return workflow;
  }

  // الحصول على الإحصائيات
  getDashboardMetrics(dateRange?: { startDate: string; endDate: string }) {
    const now = new Date();
    const startOfDay = new Date(now.setHours(0, 0, 0, 0));
    
    const orders = this.getAllOrders();
    const returns = this.getAllReturns();
    const sales = this.sales;
    
    // تصفية البيانات حسب التاريخ إذا تم تحديده
    const filteredOrders = dateRange ? 
      orders.filter(o => new Date(o.createdAt) >= new Date(dateRange.startDate) && new Date(o.createdAt) <= new Date(dateRange.endDate)) :
      orders;
    
    const filteredSales = dateRange ?
      sales.filter(s => new Date(s.createdAt) >= new Date(dateRange.startDate) && new Date(s.createdAt) <= new Date(dateRange.endDate)) :
      sales;

    return {
      totalOrders: filteredOrders.length,
      pendingOrders: filteredOrders.filter(o => o.status === 'pending').length,
      completedOrders: filteredOrders.filter(o => o.status === 'completed').length,
      totalReturns: returns.length,
      pendingReturns: returns.filter(r => r.status === 'pending').length,
      totalRevenue: filteredSales.reduce((sum, sale) => sum + sale.totalPrice, 0),
      dailyRevenue: sales.filter(s => new Date(s.createdAt) >= startOfDay)
        .reduce((sum, sale) => sum + sale.totalPrice, 0),
      activeChefs: this.getAllChefs().filter(c => c.status === 'active').length,
      activeBranches: this.getAllBranches().filter(b => b.isActive).length,
      lowStockAlerts: this.inventoryItems.filter(i => i.status === 'low_stock' || i.status === 'out_of_stock').length
    };
  }

  getAllUsers(): User[] {
    return this.users;
  }

  addUser(userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): User {
    const newUser: User = {
      ...userData,
      id: this.generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.users.push(newUser);
    return newUser;
  }

  updateUser(id: string, userData: Partial<User>): User | undefined {
    const userIndex = this.users.findIndex(user => user.id === id);
    if (userIndex === -1) {
      return undefined;
    }

    this.users[userIndex] = {
      ...this.users[userIndex],
      ...userData,
      updatedAt: new Date().toISOString(),
    };
    return this.users[userIndex];
  }

  deleteUser(id: string): boolean {
    const userIndex = this.users.findIndex(user => user.id === id);
    if (userIndex === -1) {
      return false;
    }
    this.users.splice(userIndex, 1);
    return true;
  }

  getAllBranches(): Branch[] {
    return this.branches;
  }

  addBranch(branchData: Omit<Branch, 'id' | 'totalOrders' | 'totalReturns' | 'createdAt' | 'updatedAt'>): Branch {
    const newBranch: Branch = {
      ...branchData,
      id: this.generateId(),
      totalOrders: 0,
      totalReturns: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.branches.push(newBranch);
    return newBranch;
  }

  updateBranch(id: string, branchData: Partial<Branch>): Branch | undefined {
    const branchIndex = this.branches.findIndex(branch => branch.id === id);
    if (branchIndex === -1) {
      return undefined;
    }

    this.branches[branchIndex] = {
      ...this.branches[branchIndex],
      ...branchData,
      updatedAt: new Date().toISOString(),
    };
    return this.branches[branchIndex];
  }

  deleteBranch(id: string): boolean {
    const branchIndex = this.branches.findIndex(branch => branch.id === id);
    if (branchIndex === -1) {
      return false;
    }
    this.branches.splice(branchIndex, 1);
    return true;
  }

  getAllDepartments(): Department[] {
    return this.departments;
  }

  addDepartment(departmentData: Omit<Department, 'id' | 'createdAt' | 'updatedAt'>): Department {
    const newDepartment: Department = {
      ...departmentData,
      id: this.generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.departments.push(newDepartment);
    return newDepartment;
  }

  updateDepartment(id: string, departmentData: Partial<Department>): Department | undefined {
    const departmentIndex = this.departments.findIndex(dept => dept.id === id);
    if (departmentIndex === -1) {
      return undefined;
    }

    this.departments[departmentIndex] = {
      ...this.departments[departmentIndex],
      ...departmentData,
      updatedAt: new Date().toISOString(),
    };
    return this.departments[departmentIndex];
  }

  deleteDepartment(id: string): boolean {
    const departmentIndex = this.departments.findIndex(dept => dept.id === id);
    if (departmentIndex === -1) {
      return false;
    }
    this.departments.splice(departmentIndex, 1);
    return true;
  }

  getAllChefs(): Chef[] {
    return this.chefs;
  }

  addChef(chefData: Omit<Chef, 'id' | 'completedOrders' | 'avgRating' | 'createdAt' | 'updatedAt'>): Chef {
    const newChef: Chef = {
      ...chefData,
      id: this.generateId(),
      completedOrders: 0,
      avgRating: 5.0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.chefs.push(newChef);
    return newChef;
  }

  updateChef(id: string, chefData: Partial<Chef>): Chef | undefined {
    const chefIndex = this.chefs.findIndex(chef => chef.id === id);
    if (chefIndex === -1) {
      return undefined;
    }

    this.chefs[chefIndex] = {
      ...this.chefs[chefIndex],
      ...chefData,
      updatedAt: new Date().toISOString(),
    };
    return this.chefs[chefIndex];
  }

  deleteChef(id: string): boolean {
    const chefIndex = this.chefs.findIndex(chef => chef.id === id);
    if (chefIndex === -1) {
      return false;
    }
    this.chefs.splice(chefIndex, 1);
    return true;
  }

  getAllProducts(): Product[] {
    return this.products;
  }

  addProduct(productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Product {
    const newProduct: Product = {
      ...productData,
      id: this.generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.products.push(newProduct);
    return newProduct;
  }

  updateProduct(id: string, productData: Partial<Product>): Product | undefined {
    const productIndex = this.products.findIndex(product => product.id === id);
    if (productIndex === -1) {
      return undefined;
    }

    this.products[productIndex] = {
      ...this.products[productIndex],
      ...productData,
      updatedAt: new Date().toISOString(),
    };
    return this.products[productIndex];
  }

  deleteProduct(id: string): boolean {
    const productIndex = this.products.findIndex(product => product.id === id);
    if (productIndex === -1) {
      return false;
    }
    this.products.splice(productIndex, 1);
    return true;
  }

  getAllOrders(): Order[] {
    return this.orders;
  }

  addOrder(orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Order {
    const newOrder: Order = {
      ...orderData,
      id: this.generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.orders.push(newOrder);
    return newOrder;
  }

  updateOrder(id: string, orderData: Partial<Order>): Order | undefined {
    const orderIndex = this.orders.findIndex(order => order.id === id);
    if (orderIndex === -1) {
      return undefined;
    }

    this.orders[orderIndex] = {
      ...this.orders[orderIndex],
      ...orderData,
      updatedAt: new Date().toISOString(),
    };
    return this.orders[orderIndex];
  }

  deleteOrder(id: string): boolean {
    const orderIndex = this.orders.findIndex(order => order.id === id);
    if (orderIndex === -1) {
      return false;
    }
    this.orders.splice(orderIndex, 1);
    return true;
  }

  getAllTasks(): Task[] {
    return this.tasks;
  }

  addTask(taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Task {
    const newTask: Task = {
      ...taskData,
      id: this.generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.tasks.push(newTask);
    return newTask;
  }

  updateTask(id: string, taskData: Partial<Task>): Task | undefined {
    const taskIndex = this.tasks.findIndex(task => task.id === id);
    if (taskIndex === -1) {
      return undefined;
    }

    this.tasks[taskIndex] = {
      ...this.tasks[taskIndex],
      ...taskData,
      updatedAt: new Date().toISOString(),
    };
    return this.tasks[taskIndex];
  }

  deleteTask(id: string): boolean {
    const taskIndex = this.tasks.findIndex(task => task.id === id);
    if (taskIndex === -1) {
      return false;
    }
    this.tasks.splice(taskIndex, 1);
    return true;
  }

  getAllReturns(): Return[] {
    return this.returns;
  }

  addReturn(returnData: Omit<Return, 'id' | 'createdAt' | 'updatedAt'>): Return {
    const newReturn: Return = {
      ...returnData,
      id: this.generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.returns.push(newReturn);
    return newReturn;
  }

  updateReturn(id: string, returnData: Partial<Return>): Return | undefined {
    const returnIndex = this.returns.findIndex(returnItem => returnItem.id === id);
    if (returnIndex === -1) {
      return undefined;
    }

    this.returns[returnIndex] = {
      ...this.returns[returnIndex],
      ...returnData,
      updatedAt: new Date().toISOString(),
    };
    return this.returns[returnIndex];
  }

  deleteReturn(id: string): boolean {
    const returnIndex = this.returns.findIndex(returnItem => returnItem.id === id);
    if (returnIndex === -1) {
      return false;
    }
    this.returns.splice(returnIndex, 1);
    return true;
  }

  // إضافة بيانات تجريبية للمخزون
  initializeSampleInventory() {
    const branches = this.getAllBranches();
    const products = this.getAllProducts();
    
    branches.forEach(branch => {
      products.forEach(product => {
        const inventoryItem = {
          id: this.generateId(),
          branchId: branch.id,
          productId: product.id,
          productName: product.name,
          currentQuantity: Math.floor(Math.random() * 100) + 10,
          minThreshold: 10,
          maxCapacity: 200,
          lastUpdated: new Date().toISOString(),
          status: 'in_stock'
        };
        
        // تحديد حالة المخزون
        if (inventoryItem.currentQuantity <= 0) {
          inventoryItem.status = 'out_of_stock';
        } else if (inventoryItem.currentQuantity <= inventoryItem.minThreshold) {
          inventoryItem.status = 'low_stock';
        }
        
        this.inventoryItems.push(inventoryItem);
      });
    });
  }

  // تهيئة البيانات التجريبية الشاملة
  initializeAllSampleData() {
    // Sample users
    const sampleUsers: User[] = [
      {
        id: 'user-1',
        name: 'أحمد محمد',
        email: 'admin@aljoudia.com',
        password: '123456',
        role: 'admin',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'user-2',
        name: 'سارة علي',
        email: 'technical@aljoudia.com',
        password: '123456',
        role: 'technical',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    // Sample branches
    const sampleBranches: Branch[] = [
      {
        id: 'branch-1',
        name: 'فرع الرياض الرئيسي',
        location: 'الرياض - حي النخيل',
        manager: 'خالد السعد',
        phone: '0501234567',
        email: 'riyadh@aljoudia.com',
        isActive: true,
        totalOrders: 150,
        totalReturns: 5,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'branch-2',
        name: 'فرع جدة',
        location: 'جدة - حي الحمراء',
        manager: 'فاطمة الحربي',
        phone: '0507654321',
        email: 'jeddah@aljoudia.com',
        isActive: true,
        totalOrders: 120,
        totalReturns: 3,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    // Sample departments
    const sampleDepartments: Department[] = [
      {
        id: 'dept-1',
        name: 'قسم الكيك',
        description: 'قسم متخصص في إنتاج جميع أنواع الكيك',
        chefs: [],
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'dept-2',
        name: 'قسم الحلويات الشرقية',
        description: 'قسم متخصص في الحلويات الشرقية التقليدية',
        chefs: [],
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    // Sample chefs
    const sampleChefs: Chef[] = [
      {
        id: 'chef-1',
        name: 'محمد الأحمد',
        email: 'chef1@aljoudia.com',
        phone: '0501112233',
        specialty: 'كيك الزفاف',
        experience: 8,
        departmentId: 'dept-1',
        status: 'active',
        workingHours: '08:00 - 16:00',
        completedOrders: 45,
        avgRating: 4.8,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'chef-2',
        name: 'أمينة الزهراني',
        email: 'chef2@aljoudia.com',
        phone: '0509988776',
        specialty: 'الحلويات الشرقية',
        experience: 12,
        departmentId: 'dept-2',
        status: 'active',
        workingHours: '07:00 - 15:00',
        completedOrders: 67,
        avgRating: 4.9,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    // Sample products
    const sampleProducts: Product[] = [
      {
        id: 'product-1',
        name: 'كيك الشوكولاتة الفاخر',
        category: 'كيك',
        price: 150,
        description: 'كيك شوكولاتة بطبقات متعددة مع كريمة الزبدة',
        departmentId: 'dept-1',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'product-2',
        name: 'بقلاوة مشكلة',
        category: 'حلويات شرقية',
        price: 80,
        description: 'تشكيلة متنوعة من البقلاوة بالمكسرات',
        departmentId: 'dept-2',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    // Sample orders
    const sampleOrders: Order[] = [
      {
        id: 'order-1',
        branchId: 'branch-1',
        branchName: 'فرع الرياض الرئيسي',
        channel: 'branch_restock',
        products: [
          {
            productId: 'product-1',
            productName: 'كيك الشوكولاتة الفاخر',
            quantity: 2,
            price: 150,
          },
        ],
        totalAmount: 300,
        status: 'pending',
        priority: 'high',
        requestedDeliveryDate: new Date(Date.now() + 86400000).toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    // Sample tasks
    const sampleTasks: Task[] = [
      {
        id: 'task-1',
        orderId: 'order-1',
        chefId: 'chef-1',
        departmentId: 'dept-1',
        productId: 'product-1',
        productName: 'كيك الشوكولاتة الفاخر',
        quantity: 2,
        products: [
          {
            productName: 'كيك الشوكولاتة الفاخر',
            quantity: 2,
          },
        ],
        status: 'completed',
        priority: 'high',
        dueDate: new Date(Date.now() + 86400000).toISOString(),
        assignedAt: new Date().toISOString(),
        startedAt: new Date(Date.now() - 3600000).toISOString(),
        completedAt: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    // Sample returns
    const sampleReturns: Return[] = [
      {
        id: 'return-1',
        branchId: 'branch-2',
        branchName: 'فرع جدة',
        products: [
          {
            productId: 'product-2',
            productName: 'بقلاوة مشكلة',
            quantity: 1,
            reason: 'منتج تالف',
          },
        ],
        reason: 'وصول المنتج في حالة تالفة',
        status: 'pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    this.users = sampleUsers;
    this.branches = sampleBranches;
    this.departments = sampleDepartments;
    this.chefs = sampleChefs;
    this.products = sampleProducts;
    this.orders = sampleOrders;
    this.tasks = sampleTasks;
    this.returns = sampleReturns;
    
    // إضافة البيانات الجديدة
    this.initializeSampleInventory();
    
    // مبيعات تجريبية
    const sampleSales = [
      {
        id: this.generateId(),
        branchId: 'branch-1',
        productId: 'product-1',
        quantity: 2,
        unitPrice: 150,
        totalPrice: 300,
        paymentMethod: 'cash' as const,
        createdAt: new Date().toISOString()
      },
      {
        id: this.generateId(),
        branchId: 'branch-2',
        productId: 'product-2',
        quantity: 1,
        unitPrice: 80,
        totalPrice: 80,
        paymentMethod: 'card' as const,
        createdAt: new Date().toISOString()
      }
    ];
    
    this.sales.push(...sampleSales);
    
    console.log('تم تهيئة جميع البيانات التجريبية للنظام المتكامل');
  }
}

export const mockDatabase = new MockDatabase();

// تهيئة البيانات عند تحميل الملف
mockDatabase.initializeAllSampleData();
