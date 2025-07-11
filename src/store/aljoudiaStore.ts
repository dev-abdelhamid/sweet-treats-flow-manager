
export type UserRole = 'admin' | 'branch' | 'chef' | 'production';

export interface User {
  id: string;
  username: string;
  password: string;
  name: string;
  email: string;
  role: UserRole;
  branchId?: string;
  departmentId?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  name: string;
  code: string;
  category: string;
  departmentId: string;
  price: number;
  unit: string;
  description?: string;
  image?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Department {
  id: string;
  name: string;
  description?: string;
  isActive: boolean;
  chefs: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Branch {
  id: string;
  name: string;
  code: string;
  address: string;
  phone: string;
  managerName: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Chef {
  id: string;
  name: string;
  email: string;
  phone: string;
  departmentId?: string;
  specialization: string;
  experience: number;
  status: 'active' | 'inactive' | 'on_leave';
  workingHours: string;
  completedOrders: number;
  avgRating: number;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: string;
  branchId: string;
  branchName: string;
  products: {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }[];
  totalAmount: number;
  status: 'pending' | 'approved' | 'in_progress' | 'completed' | 'ready_for_delivery' | 'delivered' | 'cancelled';
  priority: 'low' | 'medium' | 'high';
  requestedDeliveryDate: string;
  actualDeliveryDate?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  orderId: string;
  productId: string;
  productName: string;
  quantity: number;
  departmentId: string;
  assignedTo: string;
  status: 'assigned' | 'in_progress' | 'reviewed' | 'completed';
  priority: 'low' | 'medium' | 'high';
  startTime?: string;
  endTime?: string;
  duration?: number;
  notes?: string;
  dueDate?: string;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Sale {
  id: string;
  branchId: string;
  branchName: string;
  products: {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
    totalPrice: number;
  }[];
  totalAmount: number;
  paymentMethod: 'cash' | 'card' | 'transfer';
  customerName?: string;
  customerPhone?: string;
  discountAmount?: number;
  taxAmount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Return {
  id: string;
  branchId: string;
  branchName: string;
  orderId?: string;
  saleId?: string;
  products: {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
    totalPrice: number;
  }[];
  totalAmount: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected' | 'processed';
  images?: string[];
  notes?: string;
  reviewedBy?: string;
  reviewedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Inventory {
  id: string;
  branchId: string;
  productId: string;
  productName: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  lastRestockDate?: string;
  lastRestockQuantity?: number;
  updatedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  createdAt: string;
}

class AljoudiaStore {
  private users: User[] = [];
  private products: Product[] = [];
  private departments: Department[] = [];
  private branches: Branch[] = [];
  private chefs: Chef[] = [];
  private orders: Order[] = [];
  private tasks: Task[] = [];
  private sales: Sale[] = [];
  private returns: Return[] = [];
  private inventory: Inventory[] = [];
  private notifications: Notification[] = [];

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    // Initialize test users
    this.users = [
      {
        id: 'admin-1',
        username: 'admin',
        password: 'admin123',
        name: 'مدير النظام',
        email: 'admin@aljodia.com',
        role: 'admin',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 'production-1',
        username: 'production_mgr',
        password: 'production123',
        name: 'مدير الإنتاج',
        email: 'production@aljodia.com',
        role: 'production',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 'branch-riyadh',
        username: 'riyadh_main',
        password: 'riyadh123',
        name: 'مدير فرع الرياض الرئيسي',
        email: 'riyadh@aljodia.com',
        role: 'branch',
        branchId: 'branch-1',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 'branch-jeddah',
        username: 'jeddah_com',
        password: 'jeddah123',
        name: 'مدير فرع جدة التجاري',
        email: 'jeddah@aljodia.com',
        role: 'branch',
        branchId: 'branch-2',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 'chef-pastries',
        username: 'chef_pastries',
        password: 'chef123',
        name: 'شيف المعجنات',
        email: 'chef.pastries@aljodia.com',
        role: 'chef',
        departmentId: 'dept-pastries',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];

    // Initialize departments
    this.departments = [
      {
        id: 'dept-pastries',
        name: 'قسم المعجنات',
        description: 'إنتاج جميع أنواع المعجنات والفطائر',
        isActive: true,
        chefs: ['chef-1'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 'dept-cakes',
        name: 'قسم الكيك',
        description: 'إنتاج الكيك والحلويات الغربية',
        isActive: true,
        chefs: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 'dept-oriental',
        name: 'قسم الحلويات الشرقية',
        description: 'إنتاج الحلويات العربية التقليدية',
        isActive: true,
        chefs: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];

    // Initialize branches
    this.branches = [
      {
        id: 'branch-1',
        name: 'فرع الرياض الرئيسي',
        code: 'RYD-001',
        address: 'شارع الملك فهد، الرياض',
        phone: '011-123-4567',
        managerName: 'أحمد محمد',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 'branch-2',
        name: 'فرع جدة التجاري',
        code: 'JED-001',
        address: 'شارع التحلية، جدة',
        phone: '012-123-4567',
        managerName: 'فاطمة أحمد',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];

    // Initialize chefs
    this.chefs = [
      {
        id: 'chef-1',
        name: 'أحمد الشيف',
        email: 'chef1@aljodia.com',
        phone: '0501234567',
        departmentId: 'dept-pastries',
        specialization: 'المعجنات والفطائر',
        experience: 5,
        status: 'active',
        workingHours: '06:00 - 14:00',
        completedOrders: 150,
        avgRating: 4.8,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];

    // Initialize products
    this.products = [
      {
        id: 'prod-1',
        name: 'كنافة بالجبن',
        code: 'KUN-001',
        category: 'حلويات شرقية',
        departmentId: 'dept-oriental',
        price: 45,
        unit: 'كيلو',
        description: 'كنافة طازجة بالجبن العكاوي',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 'prod-2',
        name: 'كيك شوكولاتة',
        code: 'CAK-001',
        category: 'كيك',
        departmentId: 'dept-cakes',
        price: 85,
        unit: 'حبة',
        description: 'كيك شوكولاتة فاخر',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];

    // Initialize inventory for branches
    this.inventory = [
      {
        id: 'inv-1',
        branchId: 'branch-1',
        productId: 'prod-1',
        productName: 'كنافة بالجبن',
        currentStock: 25,
        minStock: 10,
        maxStock: 50,
        updatedAt: new Date().toISOString()
      },
      {
        id: 'inv-2',
        branchId: 'branch-1',
        productId: 'prod-2',
        productName: 'كيك شوكولاتة',
        currentStock: 8,
        minStock: 5,
        maxStock: 20,
        updatedAt: new Date().toISOString()
      }
    ];
  }

  // User methods
  getUsers(): User[] { return [...this.users]; }
  
  addUser(userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): User {
    const user: User = {
      ...userData,
      id: `user-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.users.push(user);
    return user;
  }

  updateUser(id: string, updates: Partial<Omit<User, 'id' | 'createdAt'>>): void {
    const index = this.users.findIndex(u => u.id === id);
    if (index !== -1) {
      this.users[index] = { ...this.users[index], ...updates, updatedAt: new Date().toISOString() };
    }
  }

  deleteUser(id: string): void {
    this.users = this.users.filter(u => u.id !== id);
  }

  authenticateUser(username: string, password: string): User | null {
    return this.users.find(u => u.username === username && u.password === password) || null;
  }

  // Product methods
  getProducts(): Product[] { return [...this.products]; }
  
  addProduct(productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Product {
    const product: Product = {
      ...productData,
      id: `prod-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.products.push(product);
    return product;
  }

  updateProduct(id: string, updates: Partial<Omit<Product, 'id' | 'createdAt'>>): void {
    const index = this.products.findIndex(p => p.id === id);
    if (index !== -1) {
      this.products[index] = { ...this.products[index], ...updates, updatedAt: new Date().toISOString() };
    }
  }

  deleteProduct(id: string): void {
    this.products = this.products.filter(p => p.id !== id);
  }

  // Department methods
  getDepartments(): Department[] { return [...this.departments]; }
  
  addDepartment(deptData: Omit<Department, 'id' | 'createdAt' | 'updatedAt'>): Department {
    const department: Department = {
      ...deptData,
      id: `dept-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.departments.push(department);
    return department;
  }

  updateDepartment(id: string, updates: Partial<Omit<Department, 'id' | 'createdAt'>>): void {
    const index = this.departments.findIndex(d => d.id === id);
    if (index !== -1) {
      this.departments[index] = { ...this.departments[index], ...updates, updatedAt: new Date().toISOString() };
    }
  }

  deleteDepartment(id: string): void {
    this.departments = this.departments.filter(d => d.id !== id);
  }

  // Branch methods
  getBranches(): Branch[] { return [...this.branches]; }
  
  addBranch(branchData: Omit<Branch, 'id' | 'createdAt' | 'updatedAt'>): Branch {
    const branch: Branch = {
      ...branchData,
      id: `branch-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.branches.push(branch);
    return branch;
  }

  updateBranch(id: string, updates: Partial<Omit<Branch, 'id' | 'createdAt'>>): void {
    const index = this.branches.findIndex(b => b.id === id);
    if (index !== -1) {
      this.branches[index] = { ...this.branches[index], ...updates, updatedAt: new Date().toISOString() };
    }
  }

  deleteBranch(id: string): void {
    this.branches = this.branches.filter(b => b.id !== id);
  }

  // Chef methods
  getChefs(): Chef[] { return [...this.chefs]; }
  
  addChef(chefData: Omit<Chef, 'id' | 'createdAt' | 'updatedAt'>): Chef {
    const chef: Chef = {
      ...chefData,
      id: `chef-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.chefs.push(chef);
    return chef;
  }

  updateChef(id: string, updates: Partial<Omit<Chef, 'id' | 'createdAt'>>): void {
    const index = this.chefs.findIndex(c => c.id === id);
    if (index !== -1) {
      this.chefs[index] = { ...this.chefs[index], ...updates, updatedAt: new Date().toISOString() };
    }
  }

  deleteChef(id: string): void {
    this.chefs = this.chefs.filter(c => c.id !== id);
  }

  assignChefToDepartment(chefId: string, departmentId: string): void {
    this.updateChef(chefId, { departmentId });
    const dept = this.departments.find(d => d.id === departmentId);
    if (dept && !dept.chefs.includes(chefId)) {
      dept.chefs.push(chefId);
    }
  }

  // Order methods
  getOrders(): Order[] { return [...this.orders]; }
  
  addOrder(orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Order {
    const order: Order = {
      ...orderData,
      id: `ORD-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.orders.push(order);
    return order;
  }

  updateOrder(id: string, updates: Partial<Omit<Order, 'id' | 'createdAt'>>): void {
    const index = this.orders.findIndex(o => o.id === id);
    if (index !== -1) {
      this.orders[index] = { ...this.orders[index], ...updates, updatedAt: new Date().toISOString() };
    }
  }

  updateOrderStatus(id: string, status: Order['status']): void {
    this.updateOrder(id, { status });
  }

  deleteOrder(id: string): void {
    this.orders = this.orders.filter(o => o.id !== id);
  }

  // Task methods
  getTasks(): Task[] { return [...this.tasks]; }
  
  addTask(taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Task {
    const task: Task = {
      ...taskData,
      id: `task-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.tasks.push(task);
    return task;
  }

  updateTask(id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>): void {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index !== -1) {
      this.tasks[index] = { ...this.tasks[index], ...updates, updatedAt: new Date().toISOString() };
    }
  }

  updateTaskStatus(id: string, status: Task['status']): void {
    this.updateTask(id, { status });
  }

  deleteTask(id: string): void {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }

  // Sale methods
  getSales(): Sale[] { return [...this.sales]; }
  
  addSale(saleData: Omit<Sale, 'id' | 'createdAt' | 'updatedAt'>): Sale {
    const sale: Sale = {
      ...saleData,
      id: `sale-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.sales.push(sale);
    
    // Update inventory
    saleData.products.forEach(product => {
      this.updateInventoryStock(saleData.branchId, product.productId, -product.quantity);
    });
    
    return sale;
  }

  updateSale(id: string, updates: Partial<Omit<Sale, 'id' | 'createdAt'>>): void {
    const index = this.sales.findIndex(s => s.id === id);
    if (index !== -1) {
      this.sales[index] = { ...this.sales[index], ...updates, updatedAt: new Date().toISOString() };
    }
  }

  deleteSale(id: string): void {
    this.sales = this.sales.filter(s => s.id !== id);
  }

  // Return methods
  getReturns(): Return[] { return [...this.returns]; }
  
  addReturn(returnData: Omit<Return, 'id' | 'createdAt' | 'updatedAt'>): Return {
    const returnItem: Return = {
      ...returnData,
      id: `ret-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.returns.push(returnItem);
    return returnItem;
  }

  updateReturn(id: string, updates: Partial<Omit<Return, 'id' | 'createdAt'>>): void {
    const index = this.returns.findIndex(r => r.id === id);
    if (index !== -1) {
      this.returns[index] = { ...this.returns[index], ...updates, updatedAt: new Date().toISOString() };
    }
  }

  updateReturnStatus(id: string, status: Return['status']): void {
    this.updateReturn(id, { status });
  }

  deleteReturn(id: string): void {
    this.returns = this.returns.filter(r => r.id !== id);
  }

  // Inventory methods
  getInventory(): Inventory[] { return [...this.inventory]; }
  
  getBranchInventory(branchId: string): Inventory[] {
    return this.inventory.filter(inv => inv.branchId === branchId);
  }

  addInventoryItem(invData: Omit<Inventory, 'id' | 'updatedAt'>): Inventory {
    const inventoryItem: Inventory = {
      ...invData,
      id: `inv-${Date.now()}`,
      updatedAt: new Date().toISOString()
    };
    this.inventory.push(inventoryItem);
    return inventoryItem;
  }

  updateInventoryStock(branchId: string, productId: string, quantityChange: number): void {
    const index = this.inventory.findIndex(inv => inv.branchId === branchId && inv.productId === productId);
    if (index !== -1) {
      this.inventory[index].currentStock += quantityChange;
      this.inventory[index].updatedAt = new Date().toISOString();
    }
  }

  restockInventory(branchId: string, productId: string, quantity: number): void {
    const index = this.inventory.findIndex(inv => inv.branchId === branchId && inv.productId === productId);
    if (index !== -1) {
      this.inventory[index].currentStock += quantity;
      this.inventory[index].lastRestockDate = new Date().toISOString();
      this.inventory[index].lastRestockQuantity = quantity;
      this.inventory[index].updatedAt = new Date().toISOString();
    }
  }

  // Notification methods
  getNotifications(): Notification[] { return [...this.notifications]; }
  
  getUserNotifications(userId: string): Notification[] {
    return this.notifications.filter(n => n.userId === userId);
  }

  addNotification(notificationData: Omit<Notification, 'id' | 'createdAt'>): Notification {
    const notification: Notification = {
      ...notificationData,
      id: `notif-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    this.notifications.push(notification);
    return notification;
  }

  markNotificationAsRead(id: string): void {
    const index = this.notifications.findIndex(n => n.id === id);
    if (index !== -1) {
      this.notifications[index].isRead = true;
    }
  }

  deleteNotification(id: string): void {
    this.notifications = this.notifications.filter(n => n.id !== id);
  }

  // Analytics methods
  getBranchSalesReport(branchId: string, startDate: string, endDate: string) {
    const branchSales = this.sales.filter(sale => 
      sale.branchId === branchId &&
      sale.createdAt >= startDate &&
      sale.createdAt <= endDate
    );

    const totalSales = branchSales.reduce((sum, sale) => sum + sale.totalAmount, 0);
    const totalOrders = branchSales.length;
    const avgOrderValue = totalOrders > 0 ? totalSales / totalOrders : 0;

    return {
      totalSales,
      totalOrders,
      avgOrderValue,
      sales: branchSales
    };
  }

  getProductSalesReport(startDate: string, endDate: string) {
    const salesInPeriod = this.sales.filter(sale => 
      sale.createdAt >= startDate &&
      sale.createdAt <= endDate
    );

    const productSales: {[key: string]: {name: string, quantity: number, revenue: number}} = {};

    salesInPeriod.forEach(sale => {
      sale.products.forEach(product => {
        if (!productSales[product.productId]) {
          productSales[product.productId] = {
            name: product.productName,
            quantity: 0,
            revenue: 0
          };
        }
        productSales[product.productId].quantity += product.quantity;
        productSales[product.productId].revenue += product.totalPrice;
      });
    });

    return Object.entries(productSales).map(([id, data]) => ({
      productId: id,
      ...data
    }));
  }

  getReturnsReport(startDate: string, endDate: string) {
    const returnsInPeriod = this.returns.filter(ret => 
      ret.createdAt >= startDate &&
      ret.createdAt <= endDate
    );

    const totalReturns = returnsInPeriod.length;
    const totalReturnValue = returnsInPeriod.reduce((sum, ret) => sum + ret.totalAmount, 0);
    const approvedReturns = returnsInPeriod.filter(ret => ret.status === 'approved').length;

    return {
      totalReturns,
      totalReturnValue,
      approvedReturns,
      returns: returnsInPeriod
    };
  }
}

export const aljoudiaStore = new AljoudiaStore();
export type { Order, Task, Product, Department, Branch, Chef, Sale, Return, Inventory, Notification, User };
