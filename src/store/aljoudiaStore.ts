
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
  category: string;
  price: number;
  description: string;
  image?: string;
  departmentId?: string;
  isActive: boolean;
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
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled' | 'ready';
  priority?: 'low' | 'medium' | 'high';
  requestedDeliveryDate: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  orderId: string;
  chefId?: string;
  departmentId?: string;
  productId: string;
  productName: string;
  quantity: number;
  products?: {
    productName: string;
    quantity: number;
  }[];
  status: 'pending' | 'assigned' | 'in_progress' | 'completed' | 'cancelled' | 'reviewed';
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  notes?: string;
  assignedAt?: string;
  startedAt?: string;
  completedAt?: string;
  reviewedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Return {
  id: string;
  branchId: string;
  branchName: string;
  products: {
    productId: string;
    productName: string;
    quantity: number;
    reason: string;
  }[];
  reason: string;
  status: 'pending' | 'approved' | 'processed' | 'completed' | 'rejected';
  notes?: string;
  createdAt: string;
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

export interface AljoudiaStore {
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
  currentUser: User | null;
  isAuthenticated: boolean;

  // Auth methods
  login: (email: string, password: string) => User | null;
  logout: () => void;
  setCurrentUser: (user: User | null) => void;

  // User CRUD
  getUsers: () => User[];
  addUser: (userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateUser: (id: string, userData: Partial<User>) => void;
  deleteUser: (id: string) => void;

  // Branch CRUD
  getBranches: () => Branch[];
  addBranch: (branchData: Omit<Branch, 'id' | 'totalOrders' | 'totalReturns' | 'createdAt' | 'updatedAt'>) => void;
  updateBranch: (id: string, branchData: Partial<Branch>) => void;
  deleteBranch: (id: string) => void;

  // Department CRUD
  getDepartments: () => Department[];
  addDepartment: (departmentData: Omit<Department, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateDepartment: (id: string, departmentData: Partial<Department>) => void;
  deleteDepartment: (id: string) => void;
  assignChefToDepartment: (chefId: string, departmentId: string) => void;

  // Chef CRUD
  getChefs: () => Chef[];
  addChef: (chefData: Omit<Chef, 'id' | 'completedOrders' | 'avgRating' | 'createdAt' | 'updatedAt'>) => void;
  updateChef: (id: string, chefData: Partial<Chef>) => void;
  deleteChef: (id: string) => void;

  // Product CRUD
  getProducts: () => Product[];
  addProduct: (productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateProduct: (id: string, productData: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  // Order CRUD
  getOrders: () => Order[];
  addOrder: (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateOrder: (id: string, orderData: Partial<Order>) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  deleteOrder: (id: string) => void;

  // Task CRUD
  getTasks: () => Task[];
  addTask: (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTask: (id: string, taskData: Partial<Task>) => void;
  updateTaskStatus: (id: string, status: Task['status'], notes?: string) => void;
  deleteTask: (id: string) => void;

  // Return CRUD
  getReturns: () => Return[];
  addReturn: (returnData: Omit<Return, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateReturn: (id: string, returnData: Partial<Return>) => void;
  updateReturnStatus: (id: string, status: Return['status']) => void;
  deleteReturn: (id: string) => void;

  // Notification CRUD
  getNotifications: () => Notification[];
  addNotification: (notificationData: Omit<Notification, 'id' | 'createdAt'>) => void;
  markNotificationAsRead: (id: string) => void;
  deleteNotification: (id: string) => void;

  // Utility methods
  initializeSampleData: () => void;
}

const generateId = () => Math.random().toString(36).substring(2) + Date.now().toString(36);

export const useAljoudiaStore = create<AljoudiaStore>()(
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
      currentUser: null,
      isAuthenticated: false,

      // Auth methods
      login: (email: string, password: string) => {
        const user = get().users.find(u => u.email === email && u.password === password && u.isActive);
        if (user) {
          set({ currentUser: user, isAuthenticated: true });
          return user;
        }
        return null;
      },

      logout: () => {
        set({ currentUser: null, isAuthenticated: false });
      },

      setCurrentUser: (user: User | null) => {
        set({ currentUser: user, isAuthenticated: !!user });
      },

      // User CRUD
      getUsers: () => get().users,

      addUser: (userData) => {
        const newUser: User = {
          ...userData,
          id: generateId(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set(state => ({ users: [...state.users, newUser] }));
      },

      updateUser: (id, userData) => {
        set(state => ({
          users: state.users.map(user =>
            user.id === id
              ? { ...user, ...userData, updatedAt: new Date().toISOString() }
              : user
          )
        }));
      },

      deleteUser: (id) => {
        set(state => ({ users: state.users.filter(user => user.id !== id) }));
      },

      // Branch CRUD
      getBranches: () => get().branches,

      addBranch: (branchData) => {
        const newBranch: Branch = {
          ...branchData,
          id: generateId(),
          totalOrders: 0,
          totalReturns: 0,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set(state => ({ branches: [...state.branches, newBranch] }));
      },

      updateBranch: (id, branchData) => {
        set(state => ({
          branches: state.branches.map(branch =>
            branch.id === id
              ? { ...branch, ...branchData, updatedAt: new Date().toISOString() }
              : branch
          )
        }));
      },

      deleteBranch: (id) => {
        set(state => ({ branches: state.branches.filter(branch => branch.id !== id) }));
      },

      // Department CRUD
      getDepartments: () => get().departments,

      addDepartment: (departmentData) => {
        const newDepartment: Department = {
          ...departmentData,
          id: generateId(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set(state => ({ departments: [...state.departments, newDepartment] }));
      },

      updateDepartment: (id, departmentData) => {
        set(state => ({
          departments: state.departments.map(dept =>
            dept.id === id
              ? { ...dept, ...departmentData, updatedAt: new Date().toISOString() }
              : dept
          )
        }));
      },

      deleteDepartment: (id) => {
        set(state => ({ departments: state.departments.filter(dept => dept.id !== id) }));
      },

      assignChefToDepartment: (chefId, departmentId) => {
        // Update chef's department
        set(state => ({
          chefs: state.chefs.map(chef =>
            chef.id === chefId
              ? { ...chef, departmentId, updatedAt: new Date().toISOString() }
              : chef
          )
        }));

        // Update department's chef
        set(state => ({
          departments: state.departments.map(dept =>
            dept.id === departmentId
              ? { 
                  ...dept, 
                  chefId,
                  chefs: dept.chefs.includes(chefId) ? dept.chefs : [...dept.chefs, chefId],
                  updatedAt: new Date().toISOString() 
                }
              : dept
          )
        }));
      },

      // Chef CRUD
      getChefs: () => get().chefs,

      addChef: (chefData) => {
        const newChef: Chef = {
          ...chefData,
          id: generateId(),
          completedOrders: 0,
          avgRating: 5.0,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set(state => ({ chefs: [...state.chefs, newChef] }));
      },

      updateChef: (id, chefData) => {
        set(state => ({
          chefs: state.chefs.map(chef =>
            chef.id === id
              ? { ...chef, ...chefData, updatedAt: new Date().toISOString() }
              : chef
          )
        }));
      },

      deleteChef: (id) => {
        set(state => ({ chefs: state.chefs.filter(chef => chef.id !== id) }));
      },

      // Product CRUD
      getProducts: () => get().products,

      addProduct: (productData) => {
        const newProduct: Product = {
          ...productData,
          id: generateId(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set(state => ({ products: [...state.products, newProduct] }));
      },

      updateProduct: (id, productData) => {
        set(state => ({
          products: state.products.map(product =>
            product.id === id
              ? { ...product, ...productData, updatedAt: new Date().toISOString() }
              : product
          )
        }));
      },

      deleteProduct: (id) => {
        set(state => ({ products: state.products.filter(product => product.id !== id) }));
      },

      // Order CRUD
      getOrders: () => get().orders,

      addOrder: (orderData) => {
        const newOrder: Order = {
          ...orderData,
          id: generateId(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set(state => ({ orders: [...state.orders, newOrder] }));
      },

      updateOrder: (id, orderData) => {
        set(state => ({
          orders: state.orders.map(order =>
            order.id === id
              ? { ...order, ...orderData, updatedAt: new Date().toISOString() }
              : order
          )
        }));
      },

      updateOrderStatus: (id, status) => {
        set(state => ({
          orders: state.orders.map(order =>
            order.id === id
              ? { ...order, status, updatedAt: new Date().toISOString() }
              : order
          )
        }));
      },

      deleteOrder: (id) => {
        set(state => ({ orders: state.orders.filter(order => order.id !== id) }));
      },

      // Task CRUD
      getTasks: () => get().tasks,

      addTask: (taskData) => {
        const newTask: Task = {
          ...taskData,
          id: generateId(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set(state => ({ tasks: [...state.tasks, newTask] }));
      },

      updateTask: (id, taskData) => {
        set(state => ({
          tasks: state.tasks.map(task =>
            task.id === id
              ? { ...task, ...taskData, updatedAt: new Date().toISOString() }
              : task
          )
        }));
      },

      updateTaskStatus: (id, status, notes) => {
        const updateData: Partial<Task> = { 
          status, 
          updatedAt: new Date().toISOString()
        };
        
        if (notes) {
          updateData.notes = notes;
        }
        
        if (status === 'reviewed') {
          updateData.reviewedAt = new Date().toISOString();
        } else if (status === 'in_progress') {
          updateData.startedAt = new Date().toISOString();
        } else if (status === 'completed') {
          updateData.completedAt = new Date().toISOString();
        } else if (status === 'assigned') {
          updateData.assignedAt = new Date().toISOString();
        }
        
        set(state => ({
          tasks: state.tasks.map(task =>
            task.id === id ? { ...task, ...updateData } : task
          )
        }));
      },

      deleteTask: (id) => {
        set(state => ({ tasks: state.tasks.filter(task => task.id !== id) }));
      },

      // Return CRUD
      getReturns: () => get().returns,

      addReturn: (returnData) => {
        const newReturn: Return = {
          ...returnData,
          id: generateId(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set(state => ({ returns: [...state.returns, newReturn] }));
      },

      updateReturn: (id, returnData) => {
        set(state => ({
          returns: state.returns.map(returnItem =>
            returnItem.id === id
              ? { ...returnItem, ...returnData, updatedAt: new Date().toISOString() }
              : returnItem
          )
        }));
      },

      updateReturnStatus: (id, status) => {
        set(state => ({
          returns: state.returns.map(returnItem =>
            returnItem.id === id
              ? { ...returnItem, status, updatedAt: new Date().toISOString() }
              : returnItem
          )
        }));
      },

      deleteReturn: (id) => {
        set(state => ({ returns: state.returns.filter(returnItem => returnItem.id !== id) }));
      },

      // Notification CRUD
      getNotifications: () => get().notifications,

      addNotification: (notificationData) => {
        const newNotification: Notification = {
          ...notificationData,
          id: generateId(),
          createdAt: new Date().toISOString(),
        };
        set(state => ({ notifications: [...state.notifications, newNotification] }));
      },

      markNotificationAsRead: (id) => {
        set(state => ({
          notifications: state.notifications.map(notification =>
            notification.id === id
              ? { ...notification, isRead: true }
              : notification
          )
        }));
      },

      deleteNotification: (id) => {
        set(state => ({ notifications: state.notifications.filter(notification => notification.id !== id) }));
      },

      // Initialize sample data
      initializeSampleData: () => {
        const now = new Date().toISOString();
        
        // Sample users
        const sampleUsers: User[] = [
          {
            id: 'user-1',
            name: 'أحمد محمد',
            email: 'admin@aljoudia.com',
            password: '123456',
            role: 'admin',
            isActive: true,
            createdAt: now,
            updatedAt: now,
          },
          {
            id: 'user-2',
            name: 'سارة علي',
            email: 'technical@aljoudia.com',
            password: '123456',
            role: 'technical',
            isActive: true,
            createdAt: now,
            updatedAt: now,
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
            createdAt: now,
            updatedAt: now,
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
            createdAt: now,
            updatedAt: now,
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
            createdAt: now,
            updatedAt: now,
          },
          {
            id: 'dept-2',
            name: 'قسم الحلويات الشرقية',
            description: 'قسم متخصص في الحلويات الشرقية التقليدية',
            chefs: [],
            status: 'active',
            createdAt: now,
            updatedAt: now,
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
            createdAt: now,
            updatedAt: now,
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
            createdAt: now,
            updatedAt: now,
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
            createdAt: now,
            updatedAt: now,
          },
          {
            id: 'product-2',
            name: 'بقلاوة مشكلة',
            category: 'حلويات شرقية',
            price: 80,
            description: 'تشكيلة متنوعة من البقلاوة بالمكسرات',
            departmentId: 'dept-2',
            isActive: true,
            createdAt: now,
            updatedAt: now,
          },
        ];

        // Sample orders
        const sampleOrders: Order[] = [
          {
            id: 'order-1',
            branchId: 'branch-1',
            branchName: 'فرع الرياض الرئيسي',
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
            createdAt: now,
            updatedAt: now,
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
            assignedAt: now,
            startedAt: new Date(Date.now() - 3600000).toISOString(),
            completedAt: new Date().toISOString(),
            createdAt: now,
            updatedAt: now,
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
            createdAt: now,
            updatedAt: now,
          },
        ];

        set({
          users: sampleUsers,
          branches: sampleBranches,
          departments: sampleDepartments,
          chefs: sampleChefs,
          products: sampleProducts,
          orders: sampleOrders,
          tasks: sampleTasks,
          returns: sampleReturns,
          notifications: [],
        });

        console.log('تم تهيئة البيانات النموذجية بنجاح');
      },
    }),
    {
      name: 'aljoudia-store',
      onRehydrateStorage: () => (state) => {
        if (state && state.users.length === 0) {
          state.initializeSampleData();
        }
      },
    }
  )
);

// Export the store directly for compatibility
export const aljoudiaStore = useAljoudiaStore.getState();
