
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Types
export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'technical' | 'chef' | 'branch';
  branchId?: string;
  departmentId?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Branch {
  id: string;
  name: string;
  location: string;
  manager: string;
  phone: string;
  email: string;
  isActive: boolean;
  totalOrders: number;
  totalReturns: number;
  createdAt: string;
  updatedAt: string;
}

export interface Department {
  id: string;
  name: string;
  description: string;
  chefId?: string;
  chefs: string[];
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

export interface Chef {
  id: string;
  name: string;
  email: string;
  phone: string;
  specialty: string;
  experience: number;
  departmentId?: string;
  status: 'active' | 'inactive' | 'on_leave';
  workingHours: string;
  completedOrders: number;
  avgRating: number;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  name: string;
  code: string;
  price: number;
  image?: string;
  departmentId: string;
  stock: number;
  description?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: string;
  branchId: string;
  products: Array<{
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }>;
  totalAmount: number;
  status: 'pending' | 'approved' | 'in_production' | 'ready' | 'delivered' | 'cancelled';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  updatedAt: string;
  approvedAt?: string;
  deliveredAt?: string;
}

export interface Task {
  id: string;
  orderId: string;
  chefId: string;
  departmentId: string;
  priority: 'low' | 'medium' | 'high';
  products: Array<{
    productId: string;
    productName: string;
    quantity: number;
  }>;
  status: 'assigned' | 'in_progress' | 'completed' | 'reviewed';
  assignedAt: string;
  startedAt?: string;
  completedAt?: string;
  reviewedAt?: string;
  notes?: string;
}

export interface Return {
  id: string;
  orderId: string;
  branchId: string;
  branchName: string;
  products: Array<{
    productId: string;
    productName: string;
    quantity: number;
    reason: string;
  }>;
  totalAmount: number;
  status: 'pending' | 'approved' | 'rejected' | 'processed' | 'completed';
  reason: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  approvedAt?: string;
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

interface AljoudiaState {
  users: User[];
  branches: Branch[];
  departments: Department[];
  chefs: Chef[];
  products: Product[];
  orders: Order[];
  tasks: Task[];
  returns: Return[];
  notifications: Notification[];
}

interface AljoudiaActions {
  // User methods
  addUser: (userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateUser: (id: string, userData: Partial<User>) => void;
  deleteUser: (id: string) => void;
  getUsers: () => User[];
  getUserById: (id: string) => User | undefined;

  // Branch methods
  addBranch: (branchData: Omit<Branch, 'id' | 'totalOrders' | 'totalReturns' | 'createdAt' | 'updatedAt'>) => void;
  updateBranch: (id: string, branchData: Partial<Branch>) => void;
  deleteBranch: (id: string) => void;
  getBranches: () => Branch[];
  getBranchById: (id: string) => Branch | undefined;

  // Department methods
  addDepartment: (departmentData: Omit<Department, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateDepartment: (id: string, departmentData: Partial<Department>) => void;
  deleteDepartment: (id: string) => void;
  getDepartments: () => Department[];
  getDepartmentById: (id: string) => Department | undefined;

  // Chef methods
  addChef: (chefData: Omit<Chef, 'id' | 'completedOrders' | 'avgRating' | 'createdAt' | 'updatedAt'>) => void;
  updateChef: (id: string, chefData: Partial<Chef>) => void;
  deleteChef: (id: string) => void;
  getChefs: () => Chef[];
  getChefById: (id: string) => Chef | undefined;
  assignChefToDepartment: (chefId: string, departmentId: string) => void;

  // Product methods
  addProduct: (productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateProduct: (id: string, productData: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  getProducts: () => Product[];
  getProductById: (id: string) => Product | undefined;

  // Order methods
  addOrder: (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateOrder: (id: string, orderData: Partial<Order>) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  deleteOrder: (id: string) => void;
  getOrders: () => Order[];
  getOrderById: (id: string) => Order | undefined;

  // Task methods
  addTask: (taskData: Omit<Task, 'id'>) => void;
  updateTask: (id: string, taskData: Partial<Task>) => void;
  updateTaskStatus: (id: string, status: Task['status'], notes?: string) => void;
  deleteTask: (id: string) => void;
  getTasks: () => Task[];
  getTaskById: (id: string) => Task | undefined;

  // Return methods
  addReturn: (returnData: Omit<Return, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateReturn: (id: string, returnData: Partial<Return>) => void;
  updateReturnStatus: (id: string, status: Return['status']) => void;
  deleteReturn: (id: string) => void;
  getReturns: () => Return[];
  getReturnById: (id: string) => Return | undefined;

  // Notification methods
  addNotification: (notificationData: Omit<Notification, 'id' | 'createdAt'>) => void;
  markNotificationAsRead: (id: string) => void;
  deleteNotification: (id: string) => void;
  getNotifications: () => Notification[];
  getUnreadNotifications: () => Notification[];
}

type AljoudiaStore = AljoudiaState & AljoudiaActions;

export const aljoudiaStore = create<AljoudiaStore>()(
  persist(
    (set, get) => ({
      // Initial state
      users: [],
      branches: [],
      departments: [],
      chefs: [],
      products: [],
      orders: [],
      tasks: [],
      returns: [],
      notifications: [],

      // User methods
      addUser: (userData) => {
        const now = new Date().toISOString();
        const newUser: User = {
          ...userData,
          id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({ users: [...state.users, newUser] }));
      },

      updateUser: (id, userData) => {
        set((state) => ({
          users: state.users.map((user) =>
            user.id === id ? { ...user, ...userData, updatedAt: new Date().toISOString() } : user
          ),
        }));
      },

      deleteUser: (id) => {
        set((state) => ({ users: state.users.filter((user) => user.id !== id) }));
      },

      getUsers: () => get().users,

      getUserById: (id) => get().users.find((user) => user.id === id),

      // Branch methods
      addBranch: (branchData) => {
        const now = new Date().toISOString();
        const newBranch: Branch = {
          ...branchData,
          id: `branch_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          totalOrders: 0,
          totalReturns: 0,
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({ branches: [...state.branches, newBranch] }));
      },

      updateBranch: (id, branchData) => {
        set((state) => ({
          branches: state.branches.map((branch) =>
            branch.id === id ? { ...branch, ...branchData, updatedAt: new Date().toISOString() } : branch
          ),
        }));
      },

      deleteBranch: (id) => {
        set((state) => ({ branches: state.branches.filter((branch) => branch.id !== id) }));
      },

      getBranches: () => get().branches,

      getBranchById: (id) => get().branches.find((branch) => branch.id === id),

      // Department methods
      addDepartment: (departmentData) => {
        const now = new Date().toISOString();
        const newDepartment: Department = {
          ...departmentData,
          id: `dept_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({ departments: [...state.departments, newDepartment] }));
      },

      updateDepartment: (id, departmentData) => {
        set((state) => ({
          departments: state.departments.map((dept) =>
            dept.id === id ? { ...dept, ...departmentData, updatedAt: new Date().toISOString() } : dept
          ),
        }));
      },

      deleteDepartment: (id) => {
        set((state) => ({ departments: state.departments.filter((dept) => dept.id !== id) }));
      },

      getDepartments: () => get().departments,

      getDepartmentById: (id) => get().departments.find((dept) => dept.id === id),

      // Chef methods
      addChef: (chefData) => {
        const now = new Date().toISOString();
        const newChef: Chef = {
          ...chefData,
          id: `chef_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          completedOrders: 0,
          avgRating: 0,
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({ chefs: [...state.chefs, newChef] }));
      },

      updateChef: (id, chefData) => {
        set((state) => ({
          chefs: state.chefs.map((chef) =>
            chef.id === id ? { ...chef, ...chefData, updatedAt: new Date().toISOString() } : chef
          ),
        }));
      },

      deleteChef: (id) => {
        set((state) => ({ chefs: state.chefs.filter((chef) => chef.id !== id) }));
      },

      getChefs: () => get().chefs,

      getChefById: (id) => get().chefs.find((chef) => chef.id === id),

      assignChefToDepartment: (chefId, departmentId) => {
        // Update chef's department
        set((state) => ({
          chefs: state.chefs.map((chef) =>
            chef.id === chefId ? { ...chef, departmentId, updatedAt: new Date().toISOString() } : chef
          ),
        }));

        // Update department's chef list
        set((state) => ({
          departments: state.departments.map((dept) =>
            dept.id === departmentId
              ? {
                  ...dept,
                  chefs: dept.chefs.includes(chefId) ? dept.chefs : [...dept.chefs, chefId],
                  chefId: dept.chefId || chefId,
                  updatedAt: new Date().toISOString(),
                }
              : dept
          ),
        }));
      },

      // Product methods
      addProduct: (productData) => {
        const now = new Date().toISOString();
        const newProduct: Product = {
          ...productData,
          id: `prod_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({ products: [...state.products, newProduct] }));
      },

      updateProduct: (id, productData) => {
        set((state) => ({
          products: state.products.map((product) =>
            product.id === id ? { ...product, ...productData, updatedAt: new Date().toISOString() } : product
          ),
        }));
      },

      deleteProduct: (id) => {
        set((state) => ({ products: state.products.filter((product) => product.id !== id) }));
      },

      getProducts: () => get().products,

      getProductById: (id) => get().products.find((product) => product.id === id),

      // Order methods
      addOrder: (orderData) => {
        const now = new Date().toISOString();
        const newOrder: Order = {
          ...orderData,
          id: `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({ orders: [...state.orders, newOrder] }));
      },

      updateOrder: (id, orderData) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === id ? { ...order, ...orderData, updatedAt: new Date().toISOString() } : order
          ),
        }));
      },

      updateOrderStatus: (id, status) => {
        const updateData: Partial<Order> = { 
          status, 
          updatedAt: new Date().toISOString() 
        };
        
        if (status === 'approved') {
          updateData.approvedAt = new Date().toISOString();
        } else if (status === 'delivered') {
          updateData.deliveredAt = new Date().toISOString();
        }

        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === id ? { ...order, ...updateData } : order
          ),
        }));
      },

      deleteOrder: (id) => {
        set((state) => ({ orders: state.orders.filter((order) => order.id !== id) }));
      },

      getOrders: () => get().orders,

      getOrderById: (id) => get().orders.find((order) => order.id === id),

      // Task methods
      addTask: (taskData) => {
        const newTask: Task = {
          ...taskData,
          id: `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        };
        set((state) => ({ tasks: [...state.tasks, newTask] }));
      },

      updateTask: (id, taskData) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, ...taskData } : task
          ),
        }));
      },

      updateTaskStatus: (id, status, notes) => {
        const updateData: Partial<Task> = { status };
        
        if (notes) {
          updateData.notes = notes;
        }
        
        if (status === 'in_progress') {
          updateData.startedAt = new Date().toISOString();
        } else if (status === 'completed') {
          updateData.completedAt = new Date().toISOString();
        } else if (status === 'reviewed') {
          updateData.reviewedAt = new Date().toISOString();
        }

        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, ...updateData } : task
          ),
        }));
      },

      deleteTask: (id) => {
        set((state) => ({ tasks: state.tasks.filter((task) => task.id !== id) }));
      },

      getTasks: () => get().tasks,

      getTaskById: (id) => get().tasks.find((task) => task.id === id),

      // Return methods
      addReturn: (returnData) => {
        const now = new Date().toISOString();
        const newReturn: Return = {
          ...returnData,
          id: `return_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({ returns: [...state.returns, newReturn] }));
      },

      updateReturn: (id, returnData) => {
        set((state) => ({
          returns: state.returns.map((returnItem) =>
            returnItem.id === id ? { ...returnItem, ...returnData, updatedAt: new Date().toISOString() } : returnItem
          ),
        }));
      },

      updateReturnStatus: (id, status) => {
        const updateData: Partial<Return> = { 
          status, 
          updatedAt: new Date().toISOString() 
        };
        
        if (status === 'approved') {
          updateData.approvedAt = new Date().toISOString();
        }

        set((state) => ({
          returns: state.returns.map((returnItem) =>
            returnItem.id === id ? { ...returnItem, ...updateData } : returnItem
          ),
        }));
      },

      deleteReturn: (id) => {
        set((state) => ({ returns: state.returns.filter((returnItem) => returnItem.id !== id) }));
      },

      getReturns: () => get().returns,

      getReturnById: (id) => get().returns.find((returnItem) => returnItem.id === id),

      // Notification methods
      addNotification: (notificationData) => {
        const newNotification: Notification = {
          ...notificationData,
          id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ notifications: [...state.notifications, newNotification] }));
      },

      markNotificationAsRead: (id) => {
        set((state) => ({
          notifications: state.notifications.map((notification) =>
            notification.id === id ? { ...notification, isRead: true } : notification
          ),
        }));
      },

      deleteNotification: (id) => {
        set((state) => ({ notifications: state.notifications.filter((notification) => notification.id !== id) }));
      },

      getNotifications: () => get().notifications,

      getUnreadNotifications: () => get().notifications.filter((notification) => !notification.isRead),
    }),
    {
      name: 'aljoudia-store',
      version: 1,
    }
  )
);
