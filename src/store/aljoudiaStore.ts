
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
  totalOrders: number;
  totalReturns: number;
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
  completedOrders: number;
  avgRating: number;
  workingHours: string;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  name: string;
  code: string;
  description: string;
  price: number;
  image: string;
  category: string;
  departmentId: string;
  stock: number;
  isActive: boolean;
  totalOrders: number;
  totalReturns: number;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: string;
  branchId: string;
  branchName: string;
  products: Array<{
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  status: 'pending' | 'approved' | 'in_progress' | 'ready' | 'delivered' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high';
  chefId?: string;
  departmentId?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  deliveredAt?: string;
}

export interface Task {
  id: string;
  orderId: string;
  chefId: string;
  departmentId: string;
  title: string;
  description: string;
  products: Array<{
    productId: string;
    productName: string;
    quantity: number;
  }>;
  status: 'assigned' | 'in_progress' | 'completed' | 'reviewed';
  priority: 'low' | 'medium' | 'high';
  estimatedTime: number;
  actualTime?: number;
  notes: string;
  assignedAt: string;
  startedAt?: string;
  completedAt?: string;
  reviewedAt?: string;
  createdAt: string;
  updatedAt: string;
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
  status: 'pending' | 'approved' | 'processed' | 'completed' | 'rejected';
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

// Store interface
interface AljoudiaStore {
  // State
  users: User[];
  branches: Branch[];
  departments: Department[];
  chefs: Chef[];
  products: Product[];
  orders: Order[];
  tasks: Task[];
  returns: Return[];
  notifications: Notification[];

  // User Management
  addUser: (userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateUser: (id: string, userData: Partial<User>) => void;
  deleteUser: (id: string) => void;
  getUsers: () => User[];
  getUserById: (id: string) => User | undefined;

  // Branch Management
  addBranch: (branchData: Omit<Branch, 'id' | 'totalOrders' | 'totalReturns' | 'createdAt' | 'updatedAt'>) => void;
  updateBranch: (id: string, branchData: Partial<Branch>) => void;
  deleteBranch: (id: string) => void;
  getBranches: () => Branch[];
  getBranchById: (id: string) => Branch | undefined;

  // Department Management
  addDepartment: (departmentData: Omit<Department, 'id' | 'totalOrders' | 'totalReturns' | 'createdAt' | 'updatedAt'>) => void;
  updateDepartment: (id: string, departmentData: Partial<Department>) => void;
  deleteDepartment: (id: string) => void;
  getDepartments: () => Department[];
  getDepartmentById: (id: string) => Department | undefined;
  assignChefToDepartment: (chefId: string, departmentId: string) => void;

  // Chef Management
  addChef: (chefData: Omit<Chef, 'id' | 'completedOrders' | 'avgRating' | 'createdAt' | 'updatedAt'>) => void;
  updateChef: (id: string, chefData: Partial<Chef>) => void;
  deleteChef: (id: string) => void;
  getChefs: () => Chef[];
  getChefById: (id: string) => Chef | undefined;

  // Product Management
  addProduct: (productData: Omit<Product, 'id' | 'totalOrders' | 'totalReturns' | 'createdAt' | 'updatedAt'>) => void;
  updateProduct: (id: string, productData: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  getProducts: () => Product[];
  getProductById: (id: string) => Product | undefined;

  // Order Management
  addOrder: (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateOrder: (id: string, orderData: Partial<Order>) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  deleteOrder: (id: string) => void;
  getOrders: () => Order[];
  getOrderById: (id: string) => Order | undefined;
  getOrdersByBranch: (branchId: string) => Order[];
  getOrdersByStatus: (status: Order['status']) => Order[];

  // Task Management
  addTask: (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTask: (id: string, taskData: Partial<Task>) => void;
  updateTaskStatus: (id: string, status: Task['status']) => void;
  deleteTask: (id: string) => void;
  getTasks: () => Task[];
  getTaskById: (id: string) => Task | undefined;
  getTasksByChef: (chefId: string) => Task[];
  getTasksByStatus: (status: Task['status']) => Task[];

  // Return Management
  addReturn: (returnData: Omit<Return, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateReturn: (id: string, returnData: Partial<Return>) => void;
  updateReturnStatus: (id: string, status: Return['status']) => void;
  deleteReturn: (id: string) => void;
  getReturns: () => Return[];
  getReturnById: (id: string) => Return | undefined;
  getReturnsByBranch: (branchId: string) => Return[];
  getReturnsByStatus: (status: Return['status']) => Return[];

  // Notification Management
  addNotification: (notificationData: Omit<Notification, 'id' | 'createdAt'>) => void;
  markNotificationAsRead: (id: string) => void;
  getNotifications: (userId: string) => Notification[];
  getUnreadNotifications: (userId: string) => Notification[];

  // Analytics & Reports
  getDashboardStats: () => {
    totalOrders: number;
    totalReturns: number;
    totalBranches: number;
    totalChefs: number;
    totalProducts: number;
    pendingOrders: number;
    activeChefs: number;
  };
  getBranchStats: (branchId: string) => {
    totalOrders: number;
    totalReturns: number;
    monthlyOrders: number;
    monthlyReturns: number;
  };
  getTopBranches: () => Branch[];
  getTopProducts: () => Product[];
  getTopDepartments: () => Department[];
}

// Create store
export const aljoudiaStore = create<AljoudiaStore>()(
  persist(
    (set, get) => ({
      // Initial state
      users: [
        {
          id: '1',
          name: 'مدير النظام',
          email: 'admin@aljoudia.com',
          password: '123456',
          role: 'admin',
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '2',
          name: 'المدير الفني',
          email: 'technical@aljoudia.com',
          password: '123456',
          role: 'technical',
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
      branches: [
        {
          id: '1',
          name: 'فرع الرياض الرئيسي',
          location: 'الرياض، حي النخيل',
          manager: 'محمد أحمد',
          phone: '0550123456',
          email: 'riyadh@aljoudia.com',
          isActive: true,
          totalOrders: 156,
          totalReturns: 12,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '2',
          name: 'فرع جدة التجاري',
          location: 'جدة، حي الزهراء',
          manager: 'أحمد محمد',
          phone: '0551234567',
          email: 'jeddah@aljoudia.com',
          isActive: true,
          totalOrders: 98,
          totalReturns: 8,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
      departments: [
        {
          id: '1',
          name: 'قسم الحلويات الشرقية',
          description: 'إنتاج الحلويات الشرقية التقليدية',
          chefs: ['1'],
          chefId: '1',
          status: 'active',
          totalOrders: 89,
          totalReturns: 5,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '2',
          name: 'قسم الكيك والتورت',
          description: 'إنتاج الكيك والتورت بأنواعها',
          chefs: [],
          status: 'active',
          totalOrders: 67,
          totalReturns: 3,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
      chefs: [
        {
          id: '1',
          name: 'أحمد محمد',
          email: 'ahmed.chef@aljoudia.com',
          phone: '0550123456',
          specialty: 'حلويات شرقية',
          experience: 8,
          departmentId: '1',
          status: 'active',
          completedOrders: 156,
          avgRating: 4.8,
          workingHours: '08:00 - 16:00',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
      products: [
        {
          id: '1',
          name: 'كنافة نابلسية',
          code: 'KN001',
          description: 'كنافة نابلسية طازجة بالجبن',
          price: 45,
          image: '/placeholder.svg',
          category: 'حلويات شرقية',
          departmentId: '1',
          stock: 50,
          isActive: true,
          totalOrders: 89,
          totalReturns: 3,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '2',
          name: 'بقلاوة بالفستق',
          code: 'BQ002',
          description: 'بقلاوة محشية بالفستق الحلبي',
          price: 65,
          image: '/placeholder.svg',
          category: 'حلويات شرقية',
          departmentId: '1',
          stock: 30,
          isActive: true,
          totalOrders: 67,
          totalReturns: 2,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
      orders: [
        {
          id: 'ORD-001',
          branchId: '1',
          branchName: 'فرع الرياض الرئيسي',
          products: [
            {
              productId: '1',
              productName: 'كنافة نابلسية',
              quantity: 10,
              price: 45,
            },
          ],
          total: 450,
          status: 'pending',
          priority: 'medium',
          departmentId: '1',
          notes: 'طلب عاجل للعيد',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
      tasks: [
        {
          id: 'TASK-001',
          orderId: 'ORD-001',
          chefId: '1',
          departmentId: '1',
          title: 'إنتاج كنافة نابلسية',
          description: 'إنتاج 10 قطع من الكنافة النابلسية',
          products: [
            {
              productId: '1',
              productName: 'كنافة نابلسية',
              quantity: 10,
            },
          ],
          status: 'assigned',
          priority: 'medium',
          estimatedTime: 120,
          notes: 'يرجى الانتباه للجودة',
          assignedAt: new Date().toISOString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
      returns: [
        {
          id: 'RET-001',
          orderId: 'ORD-001',
          branchId: '1',
          branchName: 'فرع الرياض الرئيسي',
          products: [
            {
              productId: '1',
              productName: 'كنافة نابلسية',
              quantity: 2,
              reason: 'عيب في التصنيع',
            },
          ],
          status: 'pending',
          reason: 'جودة غير مطابقة للمواصفات',
          notes: 'يرجى المراجعة',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
      notifications: [],

      // User Management Methods
      getUsers: () => get().users,
      getUserById: (id) => get().users.find((user) => user.id === id),
      addUser: (userData) => {
        const newUser: User = {
          ...userData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          users: [...state.users, newUser],
        }));
      },
      updateUser: (id, userData) => {
        set((state) => ({
          users: state.users.map((user) =>
            user.id === id
              ? { ...user, ...userData, updatedAt: new Date().toISOString() }
              : user
          ),
        }));
      },
      deleteUser: (id) => {
        set((state) => ({
          users: state.users.filter((user) => user.id !== id),
        }));
      },

      // Branch Management Methods
      getBranches: () => get().branches,
      getBranchById: (id) => get().branches.find((branch) => branch.id === id),
      addBranch: (branchData) => {
        const newBranch: Branch = {
          ...branchData,
          id: Date.now().toString(),
          totalOrders: 0,
          totalReturns: 0,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          branches: [...state.branches, newBranch],
        }));
      },
      updateBranch: (id, branchData) => {
        set((state) => ({
          branches: state.branches.map((branch) =>
            branch.id === id
              ? { ...branch, ...branchData, updatedAt: new Date().toISOString() }
              : branch
          ),
        }));
      },
      deleteBranch: (id) => {
        set((state) => ({
          branches: state.branches.filter((branch) => branch.id !== id),
        }));
      },

      // Department Management Methods
      getDepartments: () => get().departments,
      getDepartmentById: (id) => get().departments.find((dept) => dept.id === id),
      addDepartment: (departmentData) => {
        const newDepartment: Department = {
          ...departmentData,
          id: Date.now().toString(),
          totalOrders: 0,
          totalReturns: 0,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          departments: [...state.departments, newDepartment],
        }));
      },
      updateDepartment: (id, departmentData) => {
        set((state) => ({
          departments: state.departments.map((dept) =>
            dept.id === id
              ? { ...dept, ...departmentData, updatedAt: new Date().toISOString() }
              : dept
          ),
        }));
      },
      deleteDepartment: (id) => {
        set((state) => ({
          departments: state.departments.filter((dept) => dept.id !== id),
        }));
      },
      assignChefToDepartment: (chefId, departmentId) => {
        set((state) => ({
          chefs: state.chefs.map((chef) =>
            chef.id === chefId
              ? { ...chef, departmentId, updatedAt: new Date().toISOString() }
              : chef
          ),
          departments: state.departments.map((dept) =>
            dept.id === departmentId
              ? {
                  ...dept,
                  chefs: [...dept.chefs.filter(id => id !== chefId), chefId],
                  chefId: dept.chefId || chefId,
                  updatedAt: new Date().toISOString()
                }
              : dept
          ),
        }));
      },

      // Chef Management Methods
      getChefs: () => get().chefs,
      getChefById: (id) => get().chefs.find((chef) => chef.id === id),
      addChef: (chefData) => {
        const newChef: Chef = {
          ...chefData,
          id: Date.now().toString(),
          completedOrders: 0,
          avgRating: 0,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          chefs: [...state.chefs, newChef],
        }));
      },
      updateChef: (id, chefData) => {
        set((state) => ({
          chefs: state.chefs.map((chef) =>
            chef.id === id
              ? { ...chef, ...chefData, updatedAt: new Date().toISOString() }
              : chef
          ),
        }));
      },
      deleteChef: (id) => {
        set((state) => ({
          chefs: state.chefs.filter((chef) => chef.id !== id),
        }));
      },

      // Product Management Methods
      getProducts: () => get().products,
      getProductById: (id) => get().products.find((product) => product.id === id),
      addProduct: (productData) => {
        const newProduct: Product = {
          ...productData,
          id: Date.now().toString(),
          totalOrders: 0,
          totalReturns: 0,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          products: [...state.products, newProduct],
        }));
      },
      updateProduct: (id, productData) => {
        set((state) => ({
          products: state.products.map((product) =>
            product.id === id
              ? { ...product, ...productData, updatedAt: new Date().toISOString() }
              : product
          ),
        }));
      },
      deleteProduct: (id) => {
        set((state) => ({
          products: state.products.filter((product) => product.id !== id),
        }));
      },

      // Order Management Methods
      getOrders: () => get().orders,
      getOrderById: (id) => get().orders.find((order) => order.id === id),
      getOrdersByBranch: (branchId) => get().orders.filter((order) => order.branchId === branchId),
      getOrdersByStatus: (status) => get().orders.filter((order) => order.status === status),
      addOrder: (orderData) => {
        const newOrder: Order = {
          ...orderData,
          id: `ORD-${Date.now()}`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          orders: [...state.orders, newOrder],
        }));
      },
      updateOrder: (id, orderData) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === id
              ? { ...order, ...orderData, updatedAt: new Date().toISOString() }
              : order
          ),
        }));
      },
      updateOrderStatus: (id, status) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === id
              ? { 
                  ...order, 
                  status, 
                  updatedAt: new Date().toISOString(),
                  deliveredAt: status === 'delivered' ? new Date().toISOString() : order.deliveredAt
                }
              : order
          ),
        }));
      },
      deleteOrder: (id) => {
        set((state) => ({
          orders: state.orders.filter((order) => order.id !== id),
        }));
      },

      // Task Management Methods
      getTasks: () => get().tasks,
      getTaskById: (id) => get().tasks.find((task) => task.id === id),
      getTasksByChef: (chefId) => get().tasks.filter((task) => task.chefId === chefId),
      getTasksByStatus: (status) => get().tasks.filter((task) => task.status === status),
      addTask: (taskData) => {
        const newTask: Task = {
          ...taskData,
          id: `TASK-${Date.now()}`,
          notes: taskData.notes || '',
          assignedAt: new Date().toISOString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          tasks: [...state.tasks, newTask],
        }));
      },
      updateTask: (id, taskData) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, ...taskData, updatedAt: new Date().toISOString() }
              : task
          ),
        }));
      },
      updateTaskStatus: (id, status) => {
        const now = new Date().toISOString();
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { 
                  ...task, 
                  status, 
                  updatedAt: now,
                  startedAt: status === 'in_progress' && !task.startedAt ? now : task.startedAt,
                  completedAt: status === 'completed' ? now : task.completedAt,
                  reviewedAt: status === 'reviewed' ? now : task.reviewedAt,
                }
              : task
          ),
        }));
      },
      deleteTask: (id) => {
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        }));
      },

      // Return Management Methods
      getReturns: () => get().returns,
      getReturnById: (id) => get().returns.find((returnItem) => returnItem.id === id),
      getReturnsByBranch: (branchId) => get().returns.filter((returnItem) => returnItem.branchId === branchId),
      getReturnsByStatus: (status) => get().returns.filter((returnItem) => returnItem.status === status),
      addReturn: (returnData) => {
        const newReturn: Return = {
          ...returnData,
          id: `RET-${Date.now()}`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          returns: [...state.returns, newReturn],
        }));
      },
      updateReturn: (id, returnData) => {
        set((state) => ({
          returns: state.returns.map((returnItem) =>
            returnItem.id === id
              ? { ...returnItem, ...returnData, updatedAt: new Date().toISOString() }
              : returnItem
          ),
        }));
      },
      updateReturnStatus: (id, status) => {
        set((state) => ({
          returns: state.returns.map((returnItem) =>
            returnItem.id === id
              ? { 
                  ...returnItem, 
                  status, 
                  updatedAt: new Date().toISOString(),
                  approvedAt: status === 'approved' ? new Date().toISOString() : returnItem.approvedAt
                }
              : returnItem
          ),
        }));
      },
      deleteReturn: (id) => {
        set((state) => ({
          returns: state.returns.filter((returnItem) => returnItem.id !== id),
        }));
      },

      // Notification Management Methods
      addNotification: (notificationData) => {
        const newNotification: Notification = {
          ...notificationData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          notifications: [...state.notifications, newNotification],
        }));
      },
      markNotificationAsRead: (id) => {
        set((state) => ({
          notifications: state.notifications.map((notification) =>
            notification.id === id
              ? { ...notification, isRead: true }
              : notification
          ),
        }));
      },
      getNotifications: (userId) => 
        get().notifications.filter((notification) => notification.userId === userId),
      getUnreadNotifications: (userId) => 
        get().notifications.filter((notification) => 
          notification.userId === userId && !notification.isRead
        ),

      // Analytics & Reports Methods
      getDashboardStats: () => {
        const state = get();
        return {
          totalOrders: state.orders.length,
          totalReturns: state.returns.length,
          totalBranches: state.branches.filter(b => b.isActive).length,
          totalChefs: state.chefs.filter(c => c.status === 'active').length,
          totalProducts: state.products.filter(p => p.isActive).length,
          pendingOrders: state.orders.filter(o => o.status === 'pending').length,
          activeChefs: state.chefs.filter(c => c.status === 'active').length,
        };
      },
      getBranchStats: (branchId) => {
        const state = get();
        const branchOrders = state.orders.filter(o => o.branchId === branchId);
        const branchReturns = state.returns.filter(r => r.branchId === branchId);
        const currentMonth = new Date().getMonth();
        
        return {
          totalOrders: branchOrders.length,
          totalReturns: branchReturns.length,
          monthlyOrders: branchOrders.filter(o => 
            new Date(o.createdAt).getMonth() === currentMonth
          ).length,
          monthlyReturns: branchReturns.filter(r => 
            new Date(r.createdAt).getMonth() === currentMonth
          ).length,
        };
      },
      getTopBranches: () => {
        const state = get();
        return state.branches
          .sort((a, b) => b.totalOrders - a.totalOrders)
          .slice(0, 10);
      },
      getTopProducts: () => {
        const state = get();
        return state.products
          .sort((a, b) => b.totalOrders - a.totalOrders)
          .slice(0, 10);
      },
      getTopDepartments: () => {
        const state = get();
        return state.departments
          .sort((a, b) => b.totalOrders - a.totalOrders)
          .slice(0, 10);
      },
    }),
    {
      name: 'aljoudia-store',
      version: 1,
    }
  )
);
