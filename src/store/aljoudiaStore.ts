
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Types
export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'technical' | 'chef' | 'branch_manager' | 'cashier' | 'sales' | 'inventory_staff' | 'accountant';
  branchId?: string;
  departmentId?: string;
  isActive: boolean;
  permissions?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Branch {
  id: string;
  name: string;
  nameEn?: string;
  code?: string;
  location?: string;
  address?: string;
  addressEn?: string;
  city?: string;
  cityEn?: string;
  manager?: string;
  managerPhone?: string;
  phone: string;
  email?: string;
  isActive: boolean;
  isMain?: boolean;
  lat?: number;
  lng?: number;
  image?: string;
  galleryImages?: string[];
  workingHours?: {
    weekdays: string;
    weekdaysEn: string;
    friday: string;
    fridayEn: string;
  };
  facilities?: string[];
  facilitiesEn?: string[];
  description?: string;
  descriptionEn?: string;
  rating?: number;
  reviews?: number;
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
  code?: string;
  name: string;
  nameEn?: string;
  category: string;
  price: number;
  priceInternal?: number;
  priceWholesale?: number;
  description: string;
  descriptionEn?: string;
  image?: string;
  departmentId?: string;
  unit?: string;
  unitEn?: string;
  isActive: boolean;
  availableForWebsite?: boolean;
  availableForBranches?: boolean;
  availableForWholesale?: boolean;
  preparationTime?: number;
  expiryDays?: number;
  // Backward-compat fields
  pricing?: { internal: number; wholesale: number; retail: number };
  defaultUnit?: string;
  limits?: { minOrder: number; maxOrder: number; minStock: number; maxStock: number };
  status?: string;
  createdAt: string;
  updatedAt: string;
}

export type OrderChannel = 'branch_pos' | 'branch_online' | 'factory_retail' | 'factory_wholesale' | 'custom_order' | 'branch_restock';
export type DeliveryMethod = 'pickup' | 'delivery';

export interface Order {
  id: string;
  branchId: string;
  branchName: string;
  channel: OrderChannel;
  products: {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }[];
  totalAmount: number;
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled' | 'ready' | 'approved' | 'partially_available' | 'delivered';
  priority?: 'low' | 'medium' | 'high';
  requestedDeliveryDate: string;
  deliveryMethod?: DeliveryMethod;
  pickupBranchId?: string;
  customerInfo?: {
    name: string;
    phone: string;
    email?: string;
    address?: string;
    city?: string;
  };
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

// New Types for Inventory and Sales
export interface InventoryItem {
  id: string;
  branchId: string;
  productId: string;
  productName: string;
  quantity: number;
  minQuantity: number;
  maxQuantity: number;
  lastUpdated: string;
}

export interface FactoryInventory {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  minQuantity: number;
  lastUpdated: string;
}

export interface BranchOrder {
  id: string;
  branchId: string;
  branchName: string;
  items: {
    productId: string;
    productName: string;
    requestedQuantity: number;
    availableQuantity: number;
    status: 'available' | 'partial' | 'pending_production';
  }[];
  status: 'pending' | 'processing' | 'partially_fulfilled' | 'in_production' | 'ready' | 'delivered' | 'cancelled';
  totalItems: number;
  fulfilledItems: number;
  priority: 'low' | 'medium' | 'high';
  notes?: string;
  requestedDate: string;
  createdAt: string;
  updatedAt: string;
}

export type ProductionSourceType = 'branch_restock' | 'internal_production' | 'wholesale_order' | 'custom_order' | 'low_stock_auto';

export interface ProductionTask {
  id: string;
  branchOrderId: string;
  productId: string;
  productName: string;
  quantity: number;
  producedQuantity?: number;
  departmentId: string;
  chefId?: string;
  chefName?: string;
  status: 'pending' | 'assigned' | 'accepted' | 'in_progress' | 'completed' | 'rejected';
  priority: 'low' | 'medium' | 'high';
  sourceType: ProductionSourceType;
  sourceLabel?: string;
  sourceBranchName?: string;
  dueDate: string;
  notes?: string;
  assignedAt?: string;
  acceptedAt?: string;
  startedAt?: string;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  id: string;
  branchId: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Sale {
  id: string;
  branchId: string;
  customerId?: string;
  customerName?: string;
  items: {
    productId: string;
    productName: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
  }[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  paymentMethod: 'cash' | 'card' | 'transfer';
  status: 'completed' | 'refunded' | 'partial_refund';
  notes?: string;
  createdAt: string;
}

export interface DailySalesReport {
  id: string;
  branchId: string;
  date: string;
  totalSales: number;
  totalOrders: number;
  totalCustomers: number;
  topProducts: { productId: string; productName: string; quantity: number; revenue: number }[];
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
  
  // New State
  branchInventory: InventoryItem[];
  factoryInventory: FactoryInventory[];
  branchOrders: BranchOrder[];
  productionTasks: ProductionTask[];
  customers: Customer[];
  sales: Sale[];
  dailySalesReports: DailySalesReport[];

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

  // Branch Inventory Methods
  getBranchInventory: (branchId: string) => InventoryItem[];
  updateBranchInventory: (branchId: string, productId: string, quantity: number) => void;
  addToBranchInventory: (branchId: string, productId: string, quantity: number) => void;
  subtractFromBranchInventory: (branchId: string, productId: string, quantity: number) => boolean;

  // Factory Inventory Methods
  getFactoryInventory: () => FactoryInventory[];
  updateFactoryInventory: (productId: string, quantity: number) => void;
  checkFactoryAvailability: (productId: string, quantity: number) => { available: boolean; availableQuantity: number };

  // Branch Order Methods
  getBranchOrders: (branchId?: string) => BranchOrder[];
  createBranchOrder: (orderData: Omit<BranchOrder, 'id' | 'createdAt' | 'updatedAt' | 'status' | 'fulfilledItems'>) => BranchOrder;
  processBranchOrder: (orderId: string) => void;
  updateBranchOrderStatus: (orderId: string, status: BranchOrder['status']) => void;
  confirmBranchOrderDelivery: (orderId: string) => void;

  // Production Task Methods
  getProductionTasks: (chefId?: string, departmentId?: string) => ProductionTask[];
  assignProductionTask: (taskId: string, chefId: string) => void;
  acceptProductionTask: (taskId: string) => void;
  startProductionTask: (taskId: string) => void;
  completeProductionTask: (taskId: string) => void;
  rejectProductionTask: (taskId: string, reason: string) => void;

  // Customer Methods
  getCustomers: (branchId: string) => Customer[];
  addCustomer: (customerData: Omit<Customer, 'id' | 'totalOrders' | 'totalSpent' | 'createdAt' | 'updatedAt'>) => Customer;
  updateCustomer: (id: string, customerData: Partial<Customer>) => void;
  deleteCustomer: (id: string) => void;

  // Sales Methods
  getSales: (branchId: string, date?: string) => Sale[];
  createSale: (saleData: Omit<Sale, 'id' | 'createdAt'>) => Sale;
  getDailySalesReport: (branchId: string, date: string) => DailySalesReport | undefined;
  generateDailySalesReport: (branchId: string, date: string) => DailySalesReport;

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
      branchInventory: [],
      factoryInventory: [],
      branchOrders: [],
      productionTasks: [],
      customers: [],
      sales: [],
      dailySalesReports: [],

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
        set(state => ({
          chefs: state.chefs.map(chef =>
            chef.id === chefId
              ? { ...chef, departmentId, updatedAt: new Date().toISOString() }
              : chef
          )
        }));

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

      // Branch Inventory Methods
      getBranchInventory: (branchId) => {
        return get().branchInventory.filter(item => item.branchId === branchId);
      },

      updateBranchInventory: (branchId, productId, quantity) => {
        set(state => ({
          branchInventory: state.branchInventory.map(item =>
            item.branchId === branchId && item.productId === productId
              ? { ...item, quantity, lastUpdated: new Date().toISOString() }
              : item
          )
        }));
      },

      addToBranchInventory: (branchId, productId, quantity) => {
        const existing = get().branchInventory.find(
          item => item.branchId === branchId && item.productId === productId
        );
        
        if (existing) {
          set(state => ({
            branchInventory: state.branchInventory.map(item =>
              item.branchId === branchId && item.productId === productId
                ? { ...item, quantity: item.quantity + quantity, lastUpdated: new Date().toISOString() }
                : item
            )
          }));
        } else {
          const product = get().products.find(p => p.id === productId);
          const newItem: InventoryItem = {
            id: generateId(),
            branchId,
            productId,
            productName: product?.name || 'منتج غير معروف',
            quantity,
            minQuantity: 10,
            maxQuantity: 100,
            lastUpdated: new Date().toISOString()
          };
          set(state => ({ branchInventory: [...state.branchInventory, newItem] }));
        }
      },

      subtractFromBranchInventory: (branchId, productId, quantity) => {
        const existing = get().branchInventory.find(
          item => item.branchId === branchId && item.productId === productId
        );
        
        if (existing && existing.quantity >= quantity) {
          set(state => ({
            branchInventory: state.branchInventory.map(item =>
              item.branchId === branchId && item.productId === productId
                ? { ...item, quantity: item.quantity - quantity, lastUpdated: new Date().toISOString() }
                : item
            )
          }));
          return true;
        }
        return false;
      },

      // Factory Inventory Methods
      getFactoryInventory: () => get().factoryInventory,

      updateFactoryInventory: (productId, quantity) => {
        set(state => ({
          factoryInventory: state.factoryInventory.map(item =>
            item.productId === productId
              ? { ...item, quantity, lastUpdated: new Date().toISOString() }
              : item
          )
        }));
      },

      checkFactoryAvailability: (productId, quantity) => {
        const item = get().factoryInventory.find(i => i.productId === productId);
        if (item) {
          return {
            available: item.quantity >= quantity,
            availableQuantity: item.quantity
          };
        }
        return { available: false, availableQuantity: 0 };
      },

      // Branch Order Methods
      getBranchOrders: (branchId) => {
        if (branchId) {
          return get().branchOrders.filter(order => order.branchId === branchId);
        }
        return get().branchOrders;
      },

      createBranchOrder: (orderData) => {
        const now = new Date().toISOString();
        const newOrder: BranchOrder = {
          ...orderData,
          id: generateId(),
          status: 'pending',
          fulfilledItems: 0,
          createdAt: now,
          updatedAt: now
        };
        set(state => ({ branchOrders: [...state.branchOrders, newOrder] }));
        return newOrder;
      },

      processBranchOrder: (orderId) => {
        const order = get().branchOrders.find(o => o.id === orderId);
        if (!order) return;

        const products = get().products;
        const factoryInventory = get().factoryInventory;
        const departments = get().departments;
        const chefs = get().chefs;

        const updatedItems = order.items.map(item => {
          const factoryItem = factoryInventory.find(f => f.productId === item.productId);
          const availableQty = factoryItem?.quantity || 0;

          if (availableQty >= item.requestedQuantity) {
            // Fully available from factory
            get().updateFactoryInventory(item.productId, availableQty - item.requestedQuantity);
            return { ...item, availableQuantity: item.requestedQuantity, status: 'available' as const };
          } else if (availableQty > 0) {
            // Partially available
            get().updateFactoryInventory(item.productId, 0);
            const remaining = item.requestedQuantity - availableQty;
            
            // Create production task for remaining
            const product = products.find(p => p.id === item.productId);
            if (product?.departmentId) {
              const dept = departments.find(d => d.id === product.departmentId);
              const availableChef = chefs.find(c => c.departmentId === product.departmentId && c.status === 'active');
              
              const task: ProductionTask = {
                id: generateId(),
                branchOrderId: orderId,
                productId: item.productId,
                productName: item.productName,
                quantity: remaining,
                departmentId: product.departmentId,
                chefId: availableChef?.id,
                chefName: availableChef?.name,
                status: availableChef ? 'assigned' : 'pending',
                priority: order.priority,
                sourceType: 'branch_restock',
                sourceLabel: `طلب فرع: ${order.branchName}`,
                sourceBranchName: order.branchName,
                dueDate: order.requestedDate,
                assignedAt: availableChef ? new Date().toISOString() : undefined,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
              };
              set(state => ({ productionTasks: [...state.productionTasks, task] }));
            }
            
            return { ...item, availableQuantity: availableQty, status: 'partial' as const };
          } else {
            // Not available - create production task
            const product = products.find(p => p.id === item.productId);
            if (product?.departmentId) {
              const availableChef = chefs.find(c => c.departmentId === product.departmentId && c.status === 'active');
              
              const task: ProductionTask = {
                id: generateId(),
                branchOrderId: orderId,
                productId: item.productId,
                productName: item.productName,
                quantity: item.requestedQuantity,
                departmentId: product.departmentId,
                chefId: availableChef?.id,
                chefName: availableChef?.name,
                status: availableChef ? 'assigned' : 'pending',
                priority: order.priority,
                sourceType: 'branch_restock',
                sourceLabel: `طلب فرع: ${order.branchName}`,
                sourceBranchName: order.branchName,
                dueDate: order.requestedDate,
                assignedAt: availableChef ? new Date().toISOString() : undefined,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
              };
              set(state => ({ productionTasks: [...state.productionTasks, task] }));
            }
            
            return { ...item, availableQuantity: 0, status: 'pending_production' as const };
          }
        });

        const fulfilledItems = updatedItems.filter(i => i.status === 'available').length;
        const hasPartial = updatedItems.some(i => i.status === 'partial');
        const allInProduction = updatedItems.every(i => i.status === 'pending_production');

        let newStatus: BranchOrder['status'] = 'processing';
        if (fulfilledItems === updatedItems.length) {
          newStatus = 'ready';
        } else if (hasPartial || (fulfilledItems > 0 && fulfilledItems < updatedItems.length)) {
          newStatus = 'partially_fulfilled';
        } else if (allInProduction) {
          newStatus = 'in_production';
        }

        set(state => ({
          branchOrders: state.branchOrders.map(o =>
            o.id === orderId
              ? { ...o, items: updatedItems, status: newStatus, fulfilledItems, updatedAt: new Date().toISOString() }
              : o
          )
        }));
      },

      updateBranchOrderStatus: (orderId, status) => {
        set(state => ({
          branchOrders: state.branchOrders.map(order =>
            order.id === orderId
              ? { ...order, status, updatedAt: new Date().toISOString() }
              : order
          )
        }));
      },

      confirmBranchOrderDelivery: (orderId) => {
        const order = get().branchOrders.find(o => o.id === orderId);
        if (!order) return;

        // Add items to branch inventory
        order.items.forEach(item => {
          const quantityToAdd = item.status === 'available' ? item.requestedQuantity : item.availableQuantity;
          if (quantityToAdd > 0) {
            get().addToBranchInventory(order.branchId, item.productId, quantityToAdd);
          }
        });

        set(state => ({
          branchOrders: state.branchOrders.map(o =>
            o.id === orderId
              ? { ...o, status: 'delivered', updatedAt: new Date().toISOString() }
              : o
          )
        }));
      },

      // Production Task Methods
      getProductionTasks: (chefId, departmentId) => {
        let tasks = get().productionTasks;
        if (chefId) {
          tasks = tasks.filter(t => t.chefId === chefId);
        }
        if (departmentId) {
          tasks = tasks.filter(t => t.departmentId === departmentId);
        }
        return tasks;
      },

      assignProductionTask: (taskId, chefId) => {
        const chef = get().chefs.find(c => c.id === chefId);
        set(state => ({
          productionTasks: state.productionTasks.map(task =>
            task.id === taskId
              ? { 
                  ...task, 
                  chefId, 
                  chefName: chef?.name,
                  status: 'assigned',
                  assignedAt: new Date().toISOString(),
                  updatedAt: new Date().toISOString() 
                }
              : task
          )
        }));
      },

      acceptProductionTask: (taskId) => {
        set(state => ({
          productionTasks: state.productionTasks.map(task =>
            task.id === taskId
              ? { ...task, status: 'accepted', acceptedAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
              : task
          )
        }));
      },

      startProductionTask: (taskId) => {
        set(state => ({
          productionTasks: state.productionTasks.map(task =>
            task.id === taskId
              ? { ...task, status: 'in_progress', startedAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
              : task
          )
        }));
      },

      completeProductionTask: (taskId) => {
        const task = get().productionTasks.find(t => t.id === taskId);
        if (!task) return;

        const producedQty = task.producedQuantity || task.quantity;

        // Add produced quantity to factory inventory
        const existing = get().factoryInventory.find(f => f.productId === task.productId);
        if (existing) {
          get().updateFactoryInventory(task.productId, existing.quantity + producedQty);
        } else {
          // Create factory inventory entry if it doesn't exist
          const newItem: FactoryInventory = {
            id: generateId(),
            productId: task.productId,
            productName: task.productName,
            quantity: producedQty,
            minQuantity: 10,
            lastUpdated: new Date().toISOString()
          };
          set(state => ({ factoryInventory: [...state.factoryInventory, newItem] }));
        }

        // Update chef's completed orders
        if (task.chefId) {
          const chef = get().chefs.find(c => c.id === task.chefId);
          if (chef) {
            get().updateChef(task.chefId, { completedOrders: chef.completedOrders + 1 });
          }
        }

        set(state => ({
          productionTasks: state.productionTasks.map(t =>
            t.id === taskId
              ? { ...t, status: 'completed', producedQuantity: producedQty, completedAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
              : t
          )
        }));

        // Add notification
        const sourceLabel = task.sourceType === 'branch_restock' ? `طلب فرع: ${task.sourceBranchName || ''}` 
          : task.sourceType === 'wholesale_order' ? 'طلب جملة'
          : task.sourceType === 'custom_order' ? 'طلب مخصص'
          : 'إنتاج داخلي';
        
        get().addNotification({
          userId: 'admin',
          title: '✅ إنتاج مكتمل',
          message: `تم إنتاج ${producedQty} ${task.productName} - ${sourceLabel}`,
          type: 'success',
          isRead: false
        });

        // Check if all tasks for the branch order are completed
        if (task.branchOrderId) {
          const branchOrder = get().branchOrders.find(o => o.id === task.branchOrderId);
          if (branchOrder) {
            const allTasks = get().productionTasks.filter(t => t.branchOrderId === task.branchOrderId);
            const allCompleted = allTasks.every(t => t.id === taskId || t.status === 'completed');
            if (allCompleted) {
              get().updateBranchOrderStatus(task.branchOrderId, 'ready');
              get().addNotification({
                userId: 'admin',
                title: '📦 طلب فرع جاهز للشحن',
                message: `جميع منتجات طلب ${branchOrder.branchName} جاهزة للتسليم`,
                type: 'success',
                isRead: false
              });
            }
          }
        }
      },

      rejectProductionTask: (taskId, reason) => {
        set(state => ({
          productionTasks: state.productionTasks.map(task =>
            task.id === taskId
              ? { ...task, status: 'rejected', notes: reason, updatedAt: new Date().toISOString() }
              : task
          )
        }));
      },

      // Customer Methods
      getCustomers: (branchId) => {
        return get().customers.filter(c => c.branchId === branchId);
      },

      addCustomer: (customerData) => {
        const now = new Date().toISOString();
        const newCustomer: Customer = {
          ...customerData,
          id: generateId(),
          totalOrders: 0,
          totalSpent: 0,
          createdAt: now,
          updatedAt: now
        };
        set(state => ({ customers: [...state.customers, newCustomer] }));
        return newCustomer;
      },

      updateCustomer: (id, customerData) => {
        set(state => ({
          customers: state.customers.map(customer =>
            customer.id === id
              ? { ...customer, ...customerData, updatedAt: new Date().toISOString() }
              : customer
          )
        }));
      },

      deleteCustomer: (id) => {
        set(state => ({ customers: state.customers.filter(c => c.id !== id) }));
      },

      // Sales Methods
      getSales: (branchId, date) => {
        let sales = get().sales.filter(s => s.branchId === branchId);
        if (date) {
          sales = sales.filter(s => s.createdAt.startsWith(date));
        }
        return sales;
      },

      createSale: (saleData) => {
        const newSale: Sale = {
          ...saleData,
          id: generateId(),
          createdAt: new Date().toISOString()
        };
        
        // Subtract from branch inventory
        saleData.items.forEach(item => {
          get().subtractFromBranchInventory(saleData.branchId, item.productId, item.quantity);
        });

        // Update customer if exists
        if (saleData.customerId) {
          const customer = get().customers.find(c => c.id === saleData.customerId);
          if (customer) {
            get().updateCustomer(saleData.customerId, {
              totalOrders: customer.totalOrders + 1,
              totalSpent: customer.totalSpent + saleData.total,
              lastOrderDate: new Date().toISOString()
            });
          }
        }

        set(state => ({ sales: [...state.sales, newSale] }));
        return newSale;
      },

      getDailySalesReport: (branchId, date) => {
        return get().dailySalesReports.find(r => r.branchId === branchId && r.date === date);
      },

      generateDailySalesReport: (branchId, date) => {
        const sales = get().getSales(branchId, date);
        
        const totalSales = sales.reduce((sum, s) => sum + s.total, 0);
        const totalOrders = sales.length;
        const customerIds = new Set(sales.filter(s => s.customerId).map(s => s.customerId));
        const totalCustomers = customerIds.size;

        // Calculate top products
        const productSales: Record<string, { productId: string; productName: string; quantity: number; revenue: number }> = {};
        sales.forEach(sale => {
          sale.items.forEach(item => {
            if (!productSales[item.productId]) {
              productSales[item.productId] = {
                productId: item.productId,
                productName: item.productName,
                quantity: 0,
                revenue: 0
              };
            }
            productSales[item.productId].quantity += item.quantity;
            productSales[item.productId].revenue += item.totalPrice;
          });
        });

        const topProducts = Object.values(productSales)
          .sort((a, b) => b.revenue - a.revenue)
          .slice(0, 5);

        const report: DailySalesReport = {
          id: generateId(),
          branchId,
          date,
          totalSales,
          totalOrders,
          totalCustomers,
          topProducts,
          createdAt: new Date().toISOString()
        };

        set(state => ({ dailySalesReports: [...state.dailySalesReports, report] }));
        return report;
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
          {
            id: 'user-3',
            name: 'خالد السعد',
            email: 'branch@aljoudia.com',
            password: '123456',
            role: 'branch_manager',
            branchId: 'branch-1',
            isActive: true,
            createdAt: now,
            updatedAt: now,
          },
          {
            id: 'user-4',
            name: 'محمد الأحمد',
            email: 'chef@aljoudia.com',
            password: '123456',
            role: 'chef',
            departmentId: 'dept_cakes',
            isActive: true,
            createdAt: now,
            updatedAt: now,
          },
          {
            id: 'user-5',
            name: 'فاطمة الحربي',
            email: 'cashier@aljoudia.com',
            password: '123456',
            role: 'cashier',
            branchId: 'branch-1',
            isActive: true,
            createdAt: now,
            updatedAt: now,
          },
          {
            id: 'user-6',
            name: 'عمر المالكي',
            email: 'sales@aljoudia.com',
            password: '123456',
            role: 'sales',
            branchId: 'branch-1',
            isActive: true,
            createdAt: now,
            updatedAt: now,
          },
          {
            id: 'user-7',
            name: 'ياسر القحطاني',
            email: 'inventory@aljoudia.com',
            password: '123456',
            role: 'inventory_staff',
            branchId: 'branch-1',
            isActive: true,
            createdAt: now,
            updatedAt: now,
          },
        ];

        // Real branch accounts from MongoDB
        const realBranchUsers: User[] = [
          {
            id: 'user-alassiyah',
            name: 'الاسياح',
            email: 'alassiyah',
            password: '123456',
            role: 'branch_manager',
            branchId: 'branch-alassiyah',
            isActive: true,
            createdAt: '2025-11-11T13:24:21.473Z',
            updatedAt: '2025-11-11T13:24:22.032Z',
          },
          {
            id: 'user-alkabra',
            name: 'Alkabra',
            email: 'alkabra',
            password: '123456',
            role: 'branch_manager',
            branchId: 'branch-alkabra',
            isActive: true,
            createdAt: '2025-11-11T13:26:37.106Z',
            updatedAt: '2026-03-06T22:30:00.884Z',
          },
          {
            id: 'user-alqawara',
            name: 'AlQawara',
            email: 'alqawara',
            password: '123456',
            role: 'branch_manager',
            branchId: 'branch-alqawara',
            isActive: true,
            createdAt: '2025-11-11T13:28:24.163Z',
            updatedAt: '2026-03-05T14:40:33.118Z',
          },
          {
            id: 'user-sales2',
            name: 'Sales',
            email: 'sales2',
            password: '123456',
            role: 'sales',
            branchId: 'branch-sales',
            isActive: true,
            createdAt: '2025-12-04T15:29:49.413Z',
            updatedAt: '2026-03-08T15:44:24.062Z',
          },
          {
            id: 'user-accountant',
            name: 'الطيب محجوب',
            email: 'accountant@aljodia.com',
            password: '123456',
            role: 'accountant',
            isActive: true,
            createdAt: '2025-12-28T04:41:29.780Z',
            updatedAt: '2026-01-13T07:27:46.718Z',
          },
        ];

        // Sample branches - الفروع الحقيقية فقط
        const sampleBranches: Branch[] = [
          {
            id: 'branch-alassiyah',
            name: 'الاسياح',
            location: 'خصيبة - الاسياح',
            manager: 'Alassiyah',
            phone: '0551173350',
            email: 'alassiyah@aljoudia.com',
            isActive: true,
            totalOrders: 45,
            totalReturns: 2,
            createdAt: '2025-11-11T13:24:21.473Z',
            updatedAt: now,
          },
          {
            id: 'branch-alkabra',
            name: 'رياض الخبراء',
            location: 'النهضة - الخبراء',
            manager: 'Alkabra',
            phone: '0559798101',
            email: 'alkabra@aljoudia.com',
            isActive: true,
            totalOrders: 60,
            totalReturns: 3,
            createdAt: '2025-11-11T13:26:36.867Z',
            updatedAt: now,
          },
          {
            id: 'branch-alqawara',
            name: 'القوارة',
            location: 'القوارة مول - القوارة',
            manager: 'AlQawara',
            phone: '0550495255',
            email: 'alqawara@aljoudia.com',
            isActive: true,
            totalOrders: 35,
            totalReturns: 1,
            createdAt: '2025-11-11T13:28:23.987Z',
            updatedAt: now,
          },
          {
            id: 'branch-sales',
            name: 'المبيعات',
            location: 'بريدة',
            manager: 'Sales',
            phone: '0553810099',
            email: 'sales@aljoudia.com',
            isActive: true,
            totalOrders: 120,
            totalReturns: 5,
            createdAt: '2025-12-04T15:29:49.313Z',
            updatedAt: now,
          },
        ];

        // Sample departments - 9 أقسام حقيقية من MongoDB
        const sampleDepartments: Department[] = [
          { id: 'dept_eastern', name: 'نواشف', description: 'Eastern sweets', chefs: ['chef-2'], status: 'active', createdAt: now, updatedAt: now },
          { id: 'dept_pastries', name: 'معجنات', description: 'Pastries', chefs: [], status: 'active', createdAt: now, updatedAt: now },
          { id: 'dept_cakes', name: 'كيك وتورت', description: 'Cakes and tortes', chefs: ['chef-1'], status: 'active', createdAt: now, updatedAt: now },
          { id: 'dept_bakery', name: 'مخبوزات', description: 'Bakery items', chefs: [], status: 'active', createdAt: now, updatedAt: now },
          { id: 'dept_chocolate', name: 'الشوكلاته', description: 'Chocolate items', chefs: [], status: 'active', createdAt: now, updatedAt: now },
          { id: 'dept_boxes', name: 'العلب', description: 'Boxes items', chefs: [], status: 'active', createdAt: now, updatedAt: now },
          { id: 'dept_basbousa', name: 'البسبوسة', description: 'Basbousa items', chefs: ['chef-2'], status: 'active', createdAt: now, updatedAt: now },
          { id: 'dept_baklava', name: 'بقلاوة', description: 'Baklava items', chefs: [], status: 'active', createdAt: now, updatedAt: now },
          { id: 'dept_shaebiat', name: 'الشعبيات', description: 'Savory items', chefs: [], status: 'active', createdAt: now, updatedAt: now },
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
            departmentId: 'dept_cakes',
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
            departmentId: 'dept_eastern',
            status: 'active',
            workingHours: '07:00 - 15:00',
            completedOrders: 67,
            avgRating: 4.9,
            createdAt: now,
            updatedAt: now,
          },
        ];

        // Sample products - merged from initialProducts + real MongoDB data
        const sampleProducts: Product[] = [
          {
            id: 'product-1',
            code: '00560',
            name: 'شابورة حلوه',
            nameEn: 'Sweet Shabura',
            category: 'bakery',
            price: 15,
            priceInternal: 8,
            priceWholesale: 10,
            description: 'شابورة حلوة مقرمشة بالسمسم',
            descriptionEn: 'Crispy sweet shabura with sesame',
            image: '/placeholder.svg',
            departmentId: 'dept_bakery',
            unit: 'قطعة',
            unitEn: 'Piece',
            isActive: true,
            availableForWebsite: true,
            availableForBranches: true,
            availableForWholesale: true,
            expiryDays: 30,
            createdAt: now,
            updatedAt: now,
          },
          {
            id: 'product-2',
            code: '00561',
            name: 'كيكة الشوكولاتة',
            nameEn: 'Chocolate Cake',
            category: 'cakes',
            price: 75,
            priceInternal: 45,
            priceWholesale: 55,
            description: 'كيكة شوكولاتة فاخرة',
            descriptionEn: 'Premium chocolate cake',
            image: '/placeholder.svg',
            departmentId: 'dept_cakes',
            unit: 'قطعة',
            unitEn: 'Piece',
            isActive: true,
            availableForWebsite: true,
            availableForBranches: true,
            availableForWholesale: true,
            expiryDays: 5,
            createdAt: now,
            updatedAt: now,
          },
          {
            id: 'product-3',
            code: '00562',
            name: 'بسبوسة',
            nameEn: 'Basbousa',
            category: 'oriental',
            price: 35,
            priceInternal: 20,
            priceWholesale: 25,
            description: 'بسبوسة بالقشطة',
            descriptionEn: 'Basbousa with cream',
            image: '/placeholder.svg',
            departmentId: 'dept_eastern',
            unit: 'كيلو',
            unitEn: 'Kilo',
            isActive: true,
            availableForWebsite: true,
            availableForBranches: true,
            availableForWholesale: true,
            expiryDays: 7,
            createdAt: now,
            updatedAt: now,
          },
          {
            id: 'product-4',
            code: '00563',
            name: 'كنافة نابلسية',
            nameEn: 'Nablus Kunafa',
            category: 'oriental',
            price: 55,
            priceInternal: 30,
            priceWholesale: 40,
            description: 'كنافة نابلسية بالجبن',
            descriptionEn: 'Nablus kunafa with cheese',
            image: '/placeholder.svg',
            departmentId: 'dept_eastern',
            unit: 'كيلو',
            unitEn: 'Kilo',
            isActive: true,
            availableForWebsite: true,
            availableForBranches: true,
            availableForWholesale: true,
            expiryDays: 3,
            createdAt: now,
            updatedAt: now,
          },
          {
            id: 'product-5',
            code: '00564',
            name: 'تيراميسو',
            nameEn: 'Tiramisu',
            category: 'western',
            price: 60,
            priceInternal: 35,
            priceWholesale: 45,
            description: 'تيراميسو إيطالي أصلي',
            descriptionEn: 'Authentic Italian tiramisu',
            image: '/placeholder.svg',
            departmentId: 'dept_cakes',
            unit: 'قطعة',
            unitEn: 'Piece',
            isActive: true,
            availableForWebsite: true,
            availableForBranches: true,
            availableForWholesale: false,
            expiryDays: 4,
            createdAt: now,
            updatedAt: now,
          },
          {
            id: 'product-6',
            code: '00565',
            name: 'فطيرة جبن',
            nameEn: 'Cheese Pastry',
            category: 'pastries',
            price: 10,
            priceInternal: 5,
            priceWholesale: 7,
            description: 'فطيرة جبن طازجة',
            descriptionEn: 'Fresh cheese pastry',
            image: '/placeholder.svg',
            departmentId: 'dept_pastries',
            unit: 'قطعة',
            unitEn: 'Piece',
            isActive: true,
            availableForWebsite: true,
            availableForBranches: true,
            availableForWholesale: true,
            expiryDays: 2,
            createdAt: now,
            updatedAt: now,
          },
          {
            id: 'product-7',
            code: '00566',
            name: 'خبز عربي',
            nameEn: 'Arabic Bread',
            category: 'bakery',
            price: 5,
            priceInternal: 2,
            priceWholesale: 3,
            description: 'خبز عربي طازج',
            descriptionEn: 'Fresh Arabic bread',
            image: '/placeholder.svg',
            departmentId: 'dept_bakery',
            unit: 'قطعة',
            unitEn: 'Piece',
            isActive: true,
            availableForWebsite: false,
            availableForBranches: true,
            availableForWholesale: true,
            expiryDays: 1,
            createdAt: now,
            updatedAt: now,
          },
          // --- Real MongoDB products from factory ---
          {
            id: 'product-8',
            code: 'B2-11',
            name: 'بسبوسة اريشته',
            nameEn: 'Arishte Basbousa',
            category: 'oriental',
            price: 58,
            priceInternal: 40,
            priceWholesale: 50,
            description: 'بسبوسة اريشته فاخرة',
            descriptionEn: 'Premium Arishte Basbousa',
            image: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg',
            departmentId: 'dept_eastern',
            unit: 'كيلو',
            unitEn: 'Kilo',
            isActive: false,
            availableForWebsite: true,
            availableForBranches: true,
            availableForWholesale: true,
            preparationTime: 60,
            createdAt: '2025-08-06T22:56:22.213Z',
            updatedAt: '2025-12-08T20:45:34.529Z',
          },
          {
            id: 'product-9',
            code: '2-2',
            name: 'بسبوسة كليجا',
            nameEn: 'Basbousa Klega',
            category: 'oriental',
            price: 58,
            priceInternal: 40,
            priceWholesale: 50,
            description: 'بسبوسة كليجا مميزة',
            descriptionEn: 'Special Basbousa Klega',
            image: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg',
            departmentId: 'dept_eastern',
            unit: 'كيلو',
            unitEn: 'Kilo',
            isActive: false,
            availableForWebsite: true,
            availableForBranches: true,
            availableForWholesale: true,
            preparationTime: 60,
            createdAt: '2025-08-06T22:56:22.213Z',
            updatedAt: '2026-03-01T11:59:37.631Z',
          },
          {
            id: 'product-10',
            code: 'B2-KITKAT',
            name: 'بسبوسة كيت كات',
            nameEn: 'Kit Kat Basbousa',
            category: 'oriental',
            price: 1.5,
            priceInternal: 1,
            priceWholesale: 1.2,
            description: 'بسبوسة كيت كات لذيذة',
            descriptionEn: 'Delicious Kit Kat Basbousa',
            image: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg',
            departmentId: 'dept_eastern',
            unit: 'كيلو',
            unitEn: 'Kilo',
            isActive: true,
            availableForWebsite: true,
            availableForBranches: true,
            availableForWholesale: true,
            preparationTime: 60,
            createdAt: '2025-08-06T22:56:22.213Z',
            updatedAt: '2025-10-12T13:47:35.847Z',
          },
        ];

        // Sample factory inventory for all products
        const sampleFactoryInventory: FactoryInventory[] = sampleProducts.map((p, i) => ({
          id: `fi-${i + 1}`,
          productId: p.id,
          productName: p.name,
          quantity: Math.floor(Math.random() * 80) + 20,
          minQuantity: 10,
          lastUpdated: now,
        }));

        // Sample branch inventory - distribute to real branches
        const branchIds = ['branch-alassiyah', 'branch-alkabra', 'branch-alqawara', 'branch-sales'];
        const sampleBranchInventory: InventoryItem[] = [];
        let biCounter = 1;
        branchIds.forEach(branchId => {
          sampleProducts.filter(p => p.isActive && p.availableForBranches).forEach(p => {
            sampleBranchInventory.push({
              id: `bi-${biCounter++}`,
              branchId,
              productId: p.id,
              productName: p.name,
              quantity: Math.floor(Math.random() * 30) + 5,
              minQuantity: 5,
              maxQuantity: 100,
              lastUpdated: now,
            });
          });
        });

        // Sample customers
        const sampleCustomers: Customer[] = [
          { id: 'cust-1', branchId: 'branch-alassiyah', name: 'عبدالله الراشد', phone: '0551234567', email: 'abdullah@email.com', totalOrders: 15, totalSpent: 2500, createdAt: now, updatedAt: now },
          { id: 'cust-2', branchId: 'branch-alkabra', name: 'نورة السالم', phone: '0559876543', email: 'noura@email.com', totalOrders: 8, totalSpent: 1200, createdAt: now, updatedAt: now },
          { id: 'cust-3', branchId: 'branch-alqawara', name: 'محمد العتيبي', phone: '0551112233', totalOrders: 5, totalSpent: 800, createdAt: now, updatedAt: now },
        ];

        // Sample orders from real branches
        const sampleOrders: Order[] = [
          {
            id: 'order-1',
            branchId: 'branch-alassiyah',
            branchName: 'الاسياح',
            channel: 'branch_restock',
            products: [
              { productId: 'product-1', productName: 'شابورة حلوه', quantity: 50, price: 8 },
              { productId: 'product-3', productName: 'بسبوسة', quantity: 10, price: 20 },
            ],
            totalAmount: 600,
            status: 'pending',
            priority: 'high',
            requestedDeliveryDate: new Date(Date.now() + 86400000).toISOString(),
            createdAt: now,
            updatedAt: now,
          },
          {
            id: 'order-2',
            branchId: 'branch-alkabra',
            branchName: 'رياض الخبراء',
            channel: 'branch_restock',
            products: [
              { productId: 'product-2', productName: 'كيكة الشوكولاتة', quantity: 5, price: 45 },
              { productId: 'product-6', productName: 'فطيرة جبن', quantity: 30, price: 5 },
            ],
            totalAmount: 375,
            status: 'approved',
            priority: 'medium',
            requestedDeliveryDate: new Date(Date.now() + 2 * 86400000).toISOString(),
            createdAt: new Date(Date.now() - 86400000).toISOString(),
            updatedAt: now,
          },
          {
            id: 'order-3',
            branchId: 'branch-alqawara',
            branchName: 'القوارة',
            channel: 'branch_restock',
            products: [
              { productId: 'product-4', productName: 'كنافة نابلسية', quantity: 8, price: 30 },
            ],
            totalAmount: 240,
            status: 'in_progress',
            priority: 'medium',
            requestedDeliveryDate: new Date(Date.now() + 86400000).toISOString(),
            createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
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
            branchId: 'branch-alkabra',
            branchName: 'رياض الخبراء',
            products: [
              { productId: 'product-2', productName: 'كيكة الشوكولاتة', quantity: 2, reason: 'منتج تالف' },
            ],
            reason: 'وصول المنتج في حالة تالفة',
            status: 'pending',
            createdAt: now,
            updatedAt: now,
          },
        ];

        set({
          users: [...sampleUsers, ...realBranchUsers],
          branches: sampleBranches,
          departments: sampleDepartments,
          chefs: sampleChefs,
          products: sampleProducts,
          orders: sampleOrders,
          tasks: sampleTasks,
          returns: sampleReturns,
          notifications: [],
          branchInventory: sampleBranchInventory,
          factoryInventory: sampleFactoryInventory,
          branchOrders: [],
          productionTasks: [],
          customers: sampleCustomers,
          sales: [],
          dailySalesReports: [],
        });

        console.log('تم تهيئة البيانات النموذجية بنجاح');
      },
    }),
    {
      name: 'aljoudia-store',
      onRehydrateStorage: () => (state) => {
        if (state) {
          // Check for all 4 real branches
          const requiredBranches = ['branch-alassiyah', 'branch-alkabra', 'branch-alqawara', 'branch-sales'];
          const existingBranches = state.branches.map(b => b.id);
          const missingBranches = requiredBranches.some(id => !existingBranches.includes(id));

          // Check for real users including alassiyah
          const requiredEmails = ['admin@aljoudia.com', 'technical@aljoudia.com', 'chef@aljoudia.com', 'alassiyah', 'alkabra', 'alqawara', 'sales2', 'accountant@aljodia.com'];
          const existingEmails = state.users.map(u => u.email);
          const missingUsers = requiredEmails.some(e => !existingEmails.includes(e));
          
          // Check for 9 departments
          const requiredDepts = ['dept_eastern', 'dept_pastries', 'dept_cakes', 'dept_bakery', 'dept_chocolate', 'dept_boxes', 'dept_basbousa', 'dept_baklava', 'dept_shaebiat'];
          const existingDepts = state.departments.map(d => d.id);
          const missingDepts = requiredDepts.some(id => !existingDepts.includes(id));

          // Check for product structure
          const hasNewProducts = state.products.some(p => p.id === 'product-10');
          
          if (state.users.length === 0 || missingUsers || missingDepts || !hasNewProducts || missingBranches) {
            state.initializeSampleData();
          }
        }
      },
    }
  )
);

// Export the store directly for compatibility
export const aljoudiaStore = useAljoudiaStore.getState();
