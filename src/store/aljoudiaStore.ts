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
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

interface AljoudiaState {
  users: User[];
  chefs: Chef[];
  departments: Department[];
  products: Product[];
  orders: Order[];
  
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
  deleteOrder: (id: string) => boolean;
}

class AljoudiaStore implements AljoudiaState {
  users: User[] = [];
  chefs: Chef[] = [];
  departments: Department[] = [];
  products: Product[] = [];
  orders: Order[] = [];

  constructor() {
    this.loadFromStorage();
  }

  private saveToStorage = () => {
    localStorage.setItem('aljoudiaStore', JSON.stringify({
      users: this.users,
      chefs: this.chefs,
      departments: this.departments,
      products: this.products,
      orders: this.orders,
    }));
  };

  private loadFromStorage = () => {
    const storedData = localStorage.getItem('aljoudiaStore');
    if (storedData) {
      const { users, chefs, departments, products, orders } = JSON.parse(storedData);
      this.users = users || [];
      this.chefs = chefs || [];
      this.departments = departments || [];
      this.products = products || [];
      this.orders = orders || [];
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

  deleteOrder = (id: string): boolean => {
    const index = this.orders.findIndex(order => order.id === id);
    if (index === -1) return false;

    this.orders.splice(index, 1);
    this.saveToStorage();
    return true;
  };
}

export const aljoudiaStore = new AljoudiaStore();
