
// خدمات التخزين المحلي
export interface Product {
  id: string;
  name: string;
  price: number;
  unit: string;
  category: string;
  image?: string;
  description?: string;
  isActive: boolean;
  createdAt: string;
}

export interface Branch {
  id: string;
  name: string;
  location: string;
  manager: string;
  phone: string;
  email: string;
  status: 'active' | 'inactive';
  image?: string;
  createdAt: string;
}

export interface Order {
  id: string;
  branchId: string;
  products: {
    productId: string;
    quantity: number;
    requestedQuantity: number;
  }[];
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  requestedBy: string;
  reviewedBy?: string;
  assignedChef?: string;
  createdAt: string;
  reviewedAt?: string;
}

export interface User {
  id: string;
  email: string;
  userType: 'admin' | 'technical' | 'chef' | 'branch';
  name: string;
  branchId?: string;
}

export interface Chef {
  id: string;
  name: string;
  email: string;
  specialties: string[];
  isActive: boolean;
  createdAt: string;
}

export interface DailyReport {
  id: string;
  date: string;
  branchId: string;
  products: {
    productId: string;
    sent: number;
    sold: number;
    returned: number;
    remaining: number;
    totalValue: number;
  }[];
  createdAt: string;
}

// خدمات المنتجات
export const productService = {
  getAll: (): Product[] => {
    const products = localStorage.getItem('products');
    return products ? JSON.parse(products) : [];
  },

  create: (product: Omit<Product, 'id' | 'createdAt'>): Product => {
    const products = productService.getAll();
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    products.push(newProduct);
    localStorage.setItem('products', JSON.stringify(products));
    return newProduct;
  },

  update: (id: string, updates: Partial<Product>): Product | null => {
    const products = productService.getAll();
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return null;
    
    products[index] = { ...products[index], ...updates };
    localStorage.setItem('products', JSON.stringify(products));
    return products[index];
  },

  delete: (id: string): boolean => {
    const products = productService.getAll();
    const filtered = products.filter(p => p.id !== id);
    localStorage.setItem('products', JSON.stringify(filtered));
    return filtered.length < products.length;
  }
};

// خدمات الفروع
export const branchService = {
  getAll: (): Branch[] => {
    const branches = localStorage.getItem('branches');
    return branches ? JSON.parse(branches) : [];
  },

  create: (branch: Omit<Branch, 'id' | 'createdAt'>): Branch => {
    const branches = branchService.getAll();
    const newBranch: Branch = {
      ...branch,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    branches.push(newBranch);
    localStorage.setItem('branches', JSON.stringify(branches));
    return newBranch;
  },

  update: (id: string, updates: Partial<Branch>): Branch | null => {
    const branches = branchService.getAll();
    const index = branches.findIndex(b => b.id === id);
    if (index === -1) return null;
    
    branches[index] = { ...branches[index], ...updates };
    localStorage.setItem('branches', JSON.stringify(branches));
    return branches[index];
  }
};

// خدمات الطلبات
export const orderService = {
  getAll: (): Order[] => {
    const orders = localStorage.getItem('orders');
    return orders ? JSON.parse(orders) : [];
  },

  create: (order: Omit<Order, 'id' | 'createdAt'>): Order => {
    const orders = orderService.getAll();
    const newOrder: Order = {
      ...order,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    orders.push(newOrder);
    localStorage.setItem('orders', JSON.stringify(orders));
    return newOrder;
  },

  update: (id: string, updates: Partial<Order>): Order | null => {
    const orders = orderService.getAll();
    const index = orders.findIndex(o => o.id === id);
    if (index === -1) return null;
    
    orders[index] = { ...orders[index], ...updates };
    localStorage.setItem('orders', JSON.stringify(orders));
    return orders[index];
  },

  getByBranch: (branchId: string): Order[] => {
    return orderService.getAll().filter(order => order.branchId === branchId);
  },

  getByStatus: (status: Order['status']): Order[] => {
    return orderService.getAll().filter(order => order.status === status);
  }
};

// خدمات الشيفات
export const chefService = {
  getAll: (): Chef[] => {
    const chefs = localStorage.getItem('chefs');
    return chefs ? JSON.parse(chefs) : [];
  },

  create: (chef: Omit<Chef, 'id' | 'createdAt'>): Chef => {
    const chefs = chefService.getAll();
    const newChef: Chef = {
      ...chef,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    chefs.push(newChef);
    localStorage.setItem('chefs', JSON.stringify(chefs));
    return newChef;
  },

  update: (id: string, updates: Partial<Chef>): Chef | null => {
    const chefs = chefService.getAll();
    const index = chefs.findIndex(c => c.id === id);
    if (index === -1) return null;
    
    chefs[index] = { ...chefs[index], ...updates };
    localStorage.setItem('chefs', JSON.stringify(chefs));
    return chefs[index];
  }
};

// خدمات التقارير
export const reportService = {
  getAll: (): DailyReport[] => {
    const reports = localStorage.getItem('reports');
    return reports ? JSON.parse(reports) : [];
  },

  create: (report: Omit<DailyReport, 'id' | 'createdAt'>): DailyReport => {
    const reports = reportService.getAll();
    const newReport: DailyReport = {
      ...report,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    reports.push(newReport);
    localStorage.setItem('reports', JSON.stringify(reports));
    return newReport;
  },

  getByBranch: (branchId: string): DailyReport[] => {
    return reportService.getAll().filter(report => report.branchId === branchId);
  },

  getByDate: (date: string): DailyReport[] => {
    return reportService.getAll().filter(report => report.date === date);
  }
};

// تهيئة البيانات التجريبية
export const initializeData = () => {
  // تهيئة المنتجات
  if (productService.getAll().length === 0) {
    const sampleProducts = [
      {
        name: 'كيك الشوكولاتة الفاخر',
        price: 45,
        unit: 'قطعة',
        category: 'كيك',
        description: 'كيك شوكولاتة فاخر بطبقات متعددة مع كريمة الشوكولاتة الأصلية',
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
        isActive: true
      },
      {
        name: 'تارت الفراولة الطازجة',
        price: 35,
        unit: 'قطعة',
        category: 'تارت',
        description: 'تارت مقرمش مع كريمة الفانيليا وقطع الفراولة الطازجة',
        image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400',
        isActive: true
      },
      {
        name: 'ماكرون ملون متنوع',
        price: 55,
        unit: 'علبة 12 قطعة',
        category: 'ماكرون',
        description: 'ماكرون فرنسي أصلي بألوان ونكهات متنوعة',
        image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400',
        isActive: true
      }
    ];

    sampleProducts.forEach(product => productService.create(product));
  }

  // تهيئة الفروع
  if (branchService.getAll().length === 0) {
    const sampleBranches = [
      {
        name: 'فرع الرياض الرئيسي',
        location: 'شارع الملك فهد، الرياض',
        manager: 'أحمد محمد',
        phone: '+966501234567',
        email: 'riyadh@branches.com',
        status: 'active' as const,
        image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=400'
      },
      {
        name: 'فرع جدة التجاري',
        location: 'طريق الأمير محمد بن عبدالعزيز، جدة',
        manager: 'فاطمة أحمد',
        phone: '+966501234568',
        email: 'jeddah@branches.com',
        status: 'active' as const,
        image: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=400'
      },
      {
        name: 'فرع الدمام الشرقي',
        location: 'شارع الملك عبدالعزيز، الدمام',
        manager: 'محمد علي',
        phone: '+966501234569',
        email: 'dammam@branches.com',
        status: 'active' as const,
        image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400'
      }
    ];

    sampleBranches.forEach(branch => branchService.create(branch));
  }

  // تهيئة الشيفات
  if (chefService.getAll().length === 0) {
    const sampleChefs = [
      {
        name: 'أحمد الشيف',
        email: 'chef1@branches.com',
        specialties: ['كيك', 'تارت'],
        isActive: true
      },
      {
        name: 'فاطمة الماهرة',
        email: 'chef2@branches.com',
        specialties: ['ماكرون', 'كب كيك'],
        isActive: true
      },
      {
        name: 'محمد الخباز',
        email: 'chef3@branches.com',
        specialties: ['معمول', 'بسكويت'],
        isActive: true
      }
    ];

    sampleChefs.forEach(chef => chefService.create(chef));
  }
};
