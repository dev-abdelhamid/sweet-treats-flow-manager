
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'chef' | 'worker';
  createdAt: Date;
  updatedAt: Date;
}

export interface Chef {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

export interface Department {
  id: string;
  name: string;
  description: string;
  chefId?: string;
  chefs: string[];
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  images: string[];
  price: number;
  discount: number;
  unit: string;
  departmentId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Order {
  id: string;
  customerId: string;
  products: {
    productId: string;
    quantity: number;
  }[];
  totalAmount: number;
  status: 'pending' | 'processing' | 'completed' | 'cancelled' | 'ready';
  priority: 'low' | 'medium' | 'high';
  productionStartedAt?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Task {
  id: string;
  orderId: string;
  departmentId: string;
  chefId: string;
  products: {
    productName: string;
    quantity: number;
  }[];
  status: 'assigned' | 'in_progress' | 'completed' | 'reviewed';
  priority: 'low' | 'medium' | 'high';
  assignedAt: string;
  startedAt?: string;
  completedAt?: string;
  reviewedAt?: string;
  notes?: string;
}

export interface Return {
  id: string;
  orderId: string;
  customerId: string;
  products: ReturnProduct[];
  reason: string;
  status: 'pending' | 'approved' | 'rejected' | 'processed';
  totalRefund: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ReturnProduct {
  productId: string;
  productName: string;
  quantity: number;
  reason: string;
  condition: 'damaged' | 'expired' | 'wrong_item' | 'other';
}

interface AljoudiaState {
  users: User[];
  chefs: Chef[];
  departments: Department[];
  products: Product[];
  orders: Order[];
  tasks: Task[];
  returns: Return[];
  
  // User methods
  addUser: (user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) => User;
  updateUser: (id: string, updates: Partial<Omit<User, 'id' | 'createdAt'>>) => User | null;
  deleteUser: (id: string) => boolean;
  
  // Chef methods
  addChef: (chef: Omit<Chef, 'id' | 'createdAt' | 'updatedAt'>) => Chef;
  updateChef: (id: string, updates: Partial<Omit<Chef, 'id' | 'createdAt'>>) => Chef | null;
  deleteChef: (id: string) => boolean;
  getChefs: () => Chef[];

  // Department methods
  getDepartments(): Department[];
  addDepartment(departmentData: Omit<Department, 'id' | 'createdAt' | 'updatedAt'>): Department;
  updateDepartment(id: string, updates: Partial<Omit<Department, 'id' | 'createdAt'>>): Department | null;
  deleteDepartment(id: string): boolean;
  assignChefToDepartment(chefId: string, departmentId: string): boolean;

  // Product methods
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => Product;
  updateProduct: (id: string, updates: Partial<Omit<Product, 'id' | 'createdAt'>>) => Product | null;
  deleteProduct: (id: string) => boolean;

  // Order methods
  addOrder: (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => Order;
  updateOrder: (id: string, updates: Partial<Omit<Order, 'id' | 'createdAt'>>) => Order | null;
  updateOrderStatus: (id: string, status: Order['status']) => boolean;
  deleteOrder: (id: string) => boolean;
  getOrders: () => Order[];

  // Task methods
  getTasks: () => Task[];
  addTask: (task: Omit<Task, 'id'>) => Task;
  updateTaskStatus: (id: string, status: Task['status'], notes?: string) => boolean;

  // Return methods
  addReturn: (returnData: Omit<Return, 'id' | 'createdAt' | 'updatedAt'>) => Return;
  updateReturn: (id: string, updates: Partial<Omit<Return, 'id' | 'createdAt'>>) => Return | null;
  deleteReturn: (id: string) => boolean;
  getReturns: () => Return[];
  
  // Reports
  generateSalesReport: (startDate: Date, endDate: Date) => Order[];
  generateInventoryReport: () => Product[];
  generateReturnsReport: (startDate: Date, endDate: Date) => Return[];
}

class AljoudiaStore implements AljoudiaState {
  users: User[] = [];
  chefs: Chef[] = [];
  departments: Department[] = [];
  products: Product[] = [];
  orders: Order[] = [];
  tasks: Task[] = [];
  returns: Return[] = [];

  constructor() {
    this.loadFromStorage();
    this.initializeSampleData();
  }

  private initializeSampleData = () => {
    if (this.tasks.length === 0) {
      // Add sample tasks
      this.tasks = [
        {
          id: 'task_001',
          orderId: 'order_001',
          departmentId: 'dept_001',
          chefId: 'chef_001',
          products: [
            { productName: 'كباب الدجاج', quantity: 5 },
            { productName: 'فراخ مشوية', quantity: 3 }
          ],
          status: 'completed',
          priority: 'high',
          assignedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          startedAt: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
          completedAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
          notes: 'تم الإنجاز بجودة عالية'
        },
        {
          id: 'task_002',
          orderId: 'order_002',
          departmentId: 'dept_002',
          chefId: 'chef_002',
          products: [
            { productName: 'أرز بخاري', quantity: 8 },
            { productName: 'سلطة فتوش', quantity: 4 }
          ],
          status: 'completed',
          priority: 'medium',
          assignedAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
          startedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          completedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString()
        }
      ];
    }

    if (this.orders.length === 0) {
      // Add sample orders
      this.orders = [
        {
          id: 'order_001',
          customerId: 'customer_001',
          products: [{ productId: 'prod_001', quantity: 5 }],
          totalAmount: 250,
          status: 'processing',
          priority: 'high',
          createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
          updatedAt: new Date()
        },
        {
          id: 'order_002',
          customerId: 'customer_002',
          products: [{ productId: 'prod_002', quantity: 8 }],
          totalAmount: 400,
          status: 'processing',
          priority: 'medium',
          createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
          updatedAt: new Date()
        }
      ];
    }

    this.saveToStorage();
  };

  private saveToStorage = () => {
    localStorage.setItem('aljoudiaStore', JSON.stringify({
      users: this.users,
      chefs: this.chefs,
      departments: this.departments,
      products: this.products,
      orders: this.orders,
      tasks: this.tasks,
      returns: this.returns,
    }));
  };

  private loadFromStorage = () => {
    const storedData = localStorage.getItem('aljoudiaStore');
    if (storedData) {
      const { users, chefs, departments, products, orders, tasks, returns } = JSON.parse(storedData);
      this.users = users || [];
      this.chefs = chefs || [];
      this.departments = departments || [];
      this.products = products || [];
      this.orders = orders || [];
      this.tasks = tasks || [];
      this.returns = returns || [];
    }
  };
  
  // User methods
  addUser = (user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): User => {
    const newUser: User = {
      ...user,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.users.push(newUser);
    this.saveToStorage();
    return newUser;
  };

  updateUser = (id: string, updates: Partial<Omit<User, 'id' | 'createdAt'>>): User | null => {
    const index = this.users.findIndex(user => user.id === id);
    if (index === -1) return null;

    this.users[index] = {
      ...this.users[index],
      ...updates,
      updatedAt: new Date()
    };
    this.saveToStorage();
    return this.users[index];
  };

  deleteUser = (id: string): boolean => {
    const index = this.users.findIndex(user => user.id === id);
    if (index === -1) return false;

    this.users.splice(index, 1);
    this.saveToStorage();
    return true;
  };

  // Chef methods
  addChef = (chef: Omit<Chef, 'id' | 'createdAt' | 'updatedAt'>): Chef => {
    const newChef: Chef = {
      ...chef,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.chefs.push(newChef);
    this.saveToStorage();
    return newChef;
  };

  updateChef = (id: string, updates: Partial<Omit<Chef, 'id' | 'createdAt'>>): Chef | null => {
    const index = this.chefs.findIndex(chef => chef.id === id);
    if (index === -1) return null;

    this.chefs[index] = {
      ...this.chefs[index],
      ...updates,
      updatedAt: new Date()
    };
    this.saveToStorage();
    return this.chefs[index];
  };

  deleteChef = (id: string): boolean => {
    const index = this.chefs.findIndex(chef => chef.id === id);
    if (index === -1) return false;

    this.chefs.splice(index, 1);
    this.saveToStorage();
    return true;
  };

  getChefs = (): Chef[] => {
    return this.chefs;
  };

  // Department methods
  getDepartments(): Department[] {
    return this.departments;
  }

  addDepartment(departmentData: Omit<Department, 'id' | 'createdAt' | 'updatedAt'>): Department {
    const newDepartment: Department = {
      ...departmentData,
      id: crypto.randomUUID(),
      chefs: departmentData.chefs || [],
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    this.departments.push(newDepartment);
    this.saveToStorage();
    return newDepartment;
  }

  updateDepartment(id: string, updates: Partial<Omit<Department, 'id' | 'createdAt'>>): Department | null {
    const index = this.departments.findIndex(d => d.id === id);
    if (index === -1) return null;

    this.departments[index] = {
      ...this.departments[index],
      ...updates,
      updatedAt: new Date()
    };
    
    this.saveToStorage();
    return this.departments[index];
  }

  deleteDepartment(id: string): boolean {
    const index = this.departments.findIndex(d => d.id === id);
    if (index === -1) return false;

    this.departments.splice(index, 1);
    this.saveToStorage();
    return true;
  }

  assignChefToDepartment(chefId: string, departmentId: string): boolean {
    const department = this.departments.find(d => d.id === departmentId);
    if (!department) return false;

    department.chefId = chefId;
    if (!department.chefs.includes(chefId)) {
      department.chefs.push(chefId);
    }
    department.updatedAt = new Date();
    
    this.saveToStorage();
    return true;
  }

  // Product methods
  addProduct = (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Product => {
    const newProduct: Product = {
      ...product,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.products.push(newProduct);
    this.saveToStorage();
    return newProduct;
  };

  updateProduct = (id: string, updates: Partial<Omit<Product, 'id' | 'createdAt'>>): Product | null => {
    const index = this.products.findIndex(product => product.id === id);
    if (index === -1) return null;

    this.products[index] = {
      ...this.products[index],
      ...updates,
      updatedAt: new Date()
    };
    this.saveToStorage();
    return this.products[index];
  };

  deleteProduct = (id: string): boolean => {
    const index = this.products.findIndex(product => product.id === id);
    if (index === -1) return false;

    this.products.splice(index, 1);
    this.saveToStorage();
    return true;
  };

  // Order methods
  addOrder = (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Order => {
    const newOrder: Order = {
      ...order,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.orders.push(newOrder);
    this.saveToStorage();
    return newOrder;
  };

  updateOrder = (id: string, updates: Partial<Omit<Order, 'id' | 'createdAt'>>): Order | null => {
    const index = this.orders.findIndex(order => order.id === id);
    if (index === -1) return null;

    this.orders[index] = {
      ...this.orders[index],
      ...updates,
      updatedAt: new Date()
    };
    this.saveToStorage();
    return this.orders[index];
  };

  updateOrderStatus = (id: string, status: Order['status']): boolean => {
    const order = this.orders.find(o => o.id === id);
    if (!order) return false;

    order.status = status;
    order.updatedAt = new Date();
    this.saveToStorage();
    return true;
  };

  deleteOrder = (id: string): boolean => {
    const index = this.orders.findIndex(order => order.id === id);
    if (index === -1) return false;

    this.orders.splice(index, 1);
    this.saveToStorage();
    return true;
  };

  getOrders = (): Order[] => {
    return this.orders;
  };

  // Task methods
  getTasks = (): Task[] => {
    return this.tasks;
  };

  addTask = (task: Omit<Task, 'id'>): Task => {
    const newTask: Task = {
      ...task,
      id: crypto.randomUUID()
    };
    this.tasks.push(newTask);
    this.saveToStorage();
    return newTask;
  };

  updateTaskStatus = (id: string, status: Task['status'], notes?: string): boolean => {
    const task = this.tasks.find(t => t.id === id);
    if (!task) return false;

    task.status = status;
    if (notes) task.notes = notes;

    const now = new Date().toISOString();
    if (status === 'in_progress' && !task.startedAt) {
      task.startedAt = now;
    } else if (status === 'completed' && !task.completedAt) {
      task.completedAt = now;
    } else if (status === 'reviewed' && !task.reviewedAt) {
      task.reviewedAt = now;
    }

    this.saveToStorage();
    return true;
  };

  // Return methods
  addReturn = (returnData: Omit<Return, 'id' | 'createdAt' | 'updatedAt'>): Return => {
    const newReturn: Return = {
      ...returnData,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.returns.push(newReturn);
    this.saveToStorage();
    return newReturn;
  };

  updateReturn = (id: string, updates: Partial<Omit<Return, 'id' | 'createdAt'>>): Return | null => {
    const index = this.returns.findIndex(returnItem => returnItem.id === id);
    if (index === -1) return null;

    this.returns[index] = {
      ...this.returns[index],
      ...updates,
      updatedAt: new Date()
    };
    this.saveToStorage();
    return this.returns[index];
  };

  deleteReturn = (id: string): boolean => {
    const index = this.returns.findIndex(returnItem => returnItem.id === id);
    if (index === -1) return false;

    this.returns.splice(index, 1);
    this.saveToStorage();
    return true;
  };

  getReturns = (): Return[] => {
    return this.returns;
  };

  // Reports
  generateSalesReport = (startDate: Date, endDate: Date): Order[] => {
    return this.orders.filter(order => {
      const orderDate = new Date(order.createdAt);
      return orderDate >= startDate && orderDate <= endDate && order.status === 'completed';
    });
  };

  generateInventoryReport = (): Product[] => {
    return this.products;
  };

  generateReturnsReport = (startDate: Date, endDate: Date): Return[] => {
    return this.returns.filter(returnItem => {
      const returnDate = new Date(returnItem.createdAt);
      return returnDate >= startDate && returnDate <= endDate;
    });
  };
}

export const aljoudiaStore = new AljoudiaStore();
