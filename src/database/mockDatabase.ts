// قاعدة بيانات محلية مؤقتة لمحاكاة العمليات
// يمكن استبدالها بقاعدة بيانات حقيقية لاحقاً

import { 
  User, 
  Branch, 
  Department, 
  Chef, 
  Product, 
  Order, 
  Task, 
  Return, 
  Notification 
} from '@/store/aljoudiaStore';

class MockDatabase {
  private users: User[] = [];
  private branches: Branch[] = [];
  private departments: Department[] = [];
  private chefs: Chef[] = [];
  private products: Product[] = [];
  private orders: Order[] = [];
  private tasks: Task[] = [];
  private returns: Return[] = [];
  private notifications: Notification[] = [];

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    // تهيئة البيانات النموذجية
    const now = new Date().toISOString();

    // المستخدمون
    this.users = [
      {
        id: 'user-1',
        name: 'أحمد محمد - الإدارة العامة',
        email: 'admin@aljoudia.com',
        password: '123456',
        role: 'admin',
        isActive: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 'user-2',
        name: 'سارة علي - الإنتاج',
        email: 'production@aljoudia.com',
        password: '123456',
        role: 'technical',
        isActive: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 'user-3',
        name: 'محمد الأحمد - شيف',
        email: 'chef@aljoudia.com',
        password: '123456',
        role: 'chef',
        departmentId: 'dept-1',
        isActive: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 'user-4',
        name: 'خالد السعد - فرع الرياض',
        email: 'riyadh@aljoudia.com',
        password: '123456',
        role: 'branch',
        branchId: 'branch-1',
        isActive: true,
        createdAt: now,
        updatedAt: now,
      },
    ];

    // الفروع
    this.branches = [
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

    // الأقسام
    this.departments = [
      {
        id: 'dept-1',
        name: 'قسم الكيك',
        description: 'قسم متخصص في إنتاج جميع أنواع الكيك',
        chefs: ['chef-1'],
        status: 'active',
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 'dept-2',
        name: 'قسم الحلويات الشرقية',
        description: 'قسم متخصص في الحلويات الشرقية التقليدية',
        chefs: ['chef-2'],
        status: 'active',
        createdAt: now,
        updatedAt: now,
      },
    ];

    // الشيفات
    this.chefs = [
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

    // المنتجات
    this.products = [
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
      {
        id: 'product-3',
        name: 'كنافة نابلسية',
        category: 'حلويات شرقية',
        price: 120,
        description: 'كنافة نابلسية أصلية بالجبن والقشطة',
        departmentId: 'dept-2',
        isActive: true,
        createdAt: now,
        updatedAt: now,
      },
    ];

    console.log('تم تهيئة قاعدة البيانات المؤقتة');
  }

  // طرق CRUD عامة
  create<T extends { id: string; createdAt: string; updatedAt: string }>(
    collection: T[], 
    item: Omit<T, 'id' | 'createdAt' | 'updatedAt'>
  ): T {
    const newItem = {
      ...item,
      id: this.generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    } as unknown as T;
    
    collection.push(newItem);
    return newItem;
  }

  findById<T extends { id: string }>(collection: T[], id: string): T | undefined {
    return collection.find(item => item.id === id);
  }

  findAll<T>(collection: T[]): T[] {
    return [...collection];
  }

  update<T extends { id: string; updatedAt: string }>(
    collection: T[], 
    id: string, 
    updates: Partial<T>
  ): T | undefined {
    const index = collection.findIndex(item => item.id === id);
    if (index === -1) return undefined;
    
    collection[index] = {
      ...collection[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    
    return collection[index];
  }

  delete<T extends { id: string }>(collection: T[], id: string): boolean {
    const index = collection.findIndex(item => item.id === id);
    if (index === -1) return false;
    
    collection.splice(index, 1);
    return true;
  }

  private generateId(): string {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  }

  // Getters للمجموعات
  get usersCollection() { return this.users; }
  get branchesCollection() { return this.branches; }
  get departmentsCollection() { return this.departments; }
  get chefsCollection() { return this.chefs; }
  get productsCollection() { return this.products; }
  get ordersCollection() { return this.orders; }
  get tasksCollection() { return this.tasks; }
  get returnsCollection() { return this.returns; }
  get notificationsCollection() { return this.notifications; }
}

export const mockDatabase = new MockDatabase();
