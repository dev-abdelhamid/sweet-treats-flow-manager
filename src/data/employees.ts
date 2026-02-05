 // ملف بيانات الموظفين والأدوار
 
 export type EmployeeRole = 
   | 'admin'           // مدير النظام
   | 'technical'       // المدير الفني / مدير الإنتاج
   | 'chef'            // شيف
   | 'branch_manager'  // مدير فرع
   | 'cashier'         // كاشير
   | 'sales'           // موظف مبيعات
   | 'inventory_staff' // موظف مخزون
   | 'wholesale';      // عميل جملة
 
 export interface EmployeeData {
   id: string;
   name: string;
   email: string;
   phone: string;
   password: string;
   role: EmployeeRole;
   branchId?: string;
   departmentId?: string;
   permissions: string[];
   isActive: boolean;
   hireDate: string;
   salary?: number;
   createdAt: string;
   updatedAt: string;
 }
 
 export interface RoleDefinition {
   id: EmployeeRole;
   name: string;
   nameEn: string;
   description: string;
   permissions: string[];
   color: string;
 }
 
 // تعريف الأدوار والصلاحيات
 export const roleDefinitions: RoleDefinition[] = [
   {
     id: 'admin',
     name: 'مدير النظام',
     nameEn: 'System Admin',
     description: 'صلاحيات كاملة على النظام',
     permissions: ['*'],
     color: 'bg-red-100 text-red-800'
   },
   {
     id: 'technical',
     name: 'المدير الفني',
     nameEn: 'Technical Manager',
     description: 'إدارة الإنتاج والشيفات والمخزون',
     permissions: [
       'production.view', 'production.manage', 'production.approve',
       'orders.view', 'orders.approve', 'orders.assign',
       'chefs.view', 'chefs.manage',
       'inventory.view', 'inventory.manage',
       'reports.view'
     ],
     color: 'bg-blue-100 text-blue-800'
   },
   {
     id: 'chef',
     name: 'شيف',
     nameEn: 'Chef',
     description: 'تنفيذ الطلبات والمهام',
     permissions: [
       'orders.view', 'orders.complete',
       'tasks.view', 'tasks.accept', 'tasks.complete',
       'inventory.view'
     ],
     color: 'bg-orange-100 text-orange-800'
   },
   {
     id: 'branch_manager',
     name: 'مدير فرع',
     nameEn: 'Branch Manager',
     description: 'إدارة كاملة للفرع',
     permissions: [
       'branch.manage',
       'orders.create', 'orders.view', 'orders.edit',
       'inventory.view', 'inventory.manage',
       'employees.view', 'employees.manage',
       'sales.view', 'sales.create',
       'returns.create', 'returns.view',
       'customers.view', 'customers.manage',
       'reports.view'
     ],
     color: 'bg-purple-100 text-purple-800'
   },
   {
     id: 'cashier',
     name: 'كاشير',
     nameEn: 'Cashier',
     description: 'نقاط البيع والمبيعات',
     permissions: [
       'sales.create', 'sales.view',
       'products.view',
       'customers.view', 'customers.create'
     ],
     color: 'bg-green-100 text-green-800'
   },
   {
     id: 'sales',
     name: 'موظف مبيعات',
     nameEn: 'Sales Staff',
     description: 'خدمة العملاء والمبيعات',
     permissions: [
       'sales.create', 'sales.view',
       'products.view',
       'customers.view', 'customers.create',
       'orders.create'
     ],
     color: 'bg-teal-100 text-teal-800'
   },
   {
     id: 'inventory_staff',
     name: 'موظف مخزون',
     nameEn: 'Inventory Staff',
     description: 'إدارة المخزون والاستلام',
     permissions: [
       'inventory.view', 'inventory.manage',
       'products.view',
       'transfers.view', 'transfers.receive'
     ],
     color: 'bg-amber-100 text-amber-800'
   },
   {
     id: 'wholesale',
     name: 'عميل جملة',
     nameEn: 'Wholesale Customer',
     description: 'طلب منتجات الجملة',
     permissions: [
       'wholesale.order', 'wholesale.view',
       'products.view'
     ],
     color: 'bg-indigo-100 text-indigo-800'
   }
 ];
 
 // بيانات الموظفين الأولية
 export const initialEmployees: EmployeeData[] = [
   // مدراء النظام
   {
     id: 'emp_001',
     name: 'أحمد الإداري',
     email: 'admin@aljodia.com',
     phone: '0500000001',
     password: 'admin123',
     role: 'admin',
     permissions: ['*'],
     isActive: true,
     hireDate: '2020-01-01',
     createdAt: new Date().toISOString(),
     updatedAt: new Date().toISOString()
   },
   // المدير الفني
   {
     id: 'emp_002',
     name: 'خالد التقني',
     email: 'technical@aljodia.com',
     phone: '0500000002',
     password: 'tech123',
     role: 'technical',
     permissions: roleDefinitions.find(r => r.id === 'technical')?.permissions || [],
     isActive: true,
     hireDate: '2021-03-15',
     createdAt: new Date().toISOString(),
     updatedAt: new Date().toISOString()
   },
   // مدراء الفروع
   {
     id: 'emp_003',
     name: 'محمد الأسياح',
     email: 'manager.alasyah@aljodia.com',
     phone: '0551173350',
     password: 'branch123',
     role: 'branch_manager',
     branchId: 'alassiyah',
     permissions: roleDefinitions.find(r => r.id === 'branch_manager')?.permissions || [],
     isActive: true,
     hireDate: '2022-01-10',
     createdAt: new Date().toISOString(),
     updatedAt: new Date().toISOString()
   },
   {
     id: 'emp_004',
     name: 'سعد الخبراء',
     email: 'manager.alkabra@aljodia.com',
     phone: '0559798101',
     password: 'branch123',
     role: 'branch_manager',
     branchId: 'alkabra',
     permissions: roleDefinitions.find(r => r.id === 'branch_manager')?.permissions || [],
     isActive: true,
     hireDate: '2022-02-20',
     createdAt: new Date().toISOString(),
     updatedAt: new Date().toISOString()
   },
   // كاشيرات
   {
     id: 'emp_005',
     name: 'سارة الكاشير',
     email: 'cashier1@aljodia.com',
     phone: '0550000005',
     password: 'cashier123',
     role: 'cashier',
     branchId: 'alassiyah',
     permissions: roleDefinitions.find(r => r.id === 'cashier')?.permissions || [],
     isActive: true,
     hireDate: '2023-06-01',
     salary: 4500,
     createdAt: new Date().toISOString(),
     updatedAt: new Date().toISOString()
   },
   {
     id: 'emp_006',
     name: 'نورة الكاشير',
     email: 'cashier2@aljodia.com',
     phone: '0550000006',
     password: 'cashier123',
     role: 'cashier',
     branchId: 'alkabra',
     permissions: roleDefinitions.find(r => r.id === 'cashier')?.permissions || [],
     isActive: true,
     hireDate: '2023-07-15',
     salary: 4500,
     createdAt: new Date().toISOString(),
     updatedAt: new Date().toISOString()
   },
   // موظفي مبيعات
   {
     id: 'emp_007',
     name: 'فهد المبيعات',
     email: 'sales1@aljodia.com',
     phone: '0550000007',
     password: 'sales123',
     role: 'sales',
     branchId: 'alassiyah',
     permissions: roleDefinitions.find(r => r.id === 'sales')?.permissions || [],
     isActive: true,
     hireDate: '2023-04-01',
     salary: 5000,
     createdAt: new Date().toISOString(),
     updatedAt: new Date().toISOString()
   },
   // موظفي مخزون
   {
     id: 'emp_008',
     name: 'علي المخزون',
     email: 'inventory1@aljodia.com',
     phone: '0550000008',
     password: 'inventory123',
     role: 'inventory_staff',
     branchId: 'alassiyah',
     permissions: roleDefinitions.find(r => r.id === 'inventory_staff')?.permissions || [],
     isActive: true,
     hireDate: '2023-05-01',
     salary: 4000,
     createdAt: new Date().toISOString(),
     updatedAt: new Date().toISOString()
   },
   // الشيفات
   {
     id: 'emp_009',
     name: 'عبدالله الشيف',
     email: 'chef1@aljodia.com',
     phone: '0550000009',
     password: 'chef123',
     role: 'chef',
     departmentId: 'dept_cakes',
     permissions: roleDefinitions.find(r => r.id === 'chef')?.permissions || [],
     isActive: true,
     hireDate: '2021-01-01',
     salary: 8000,
     createdAt: new Date().toISOString(),
     updatedAt: new Date().toISOString()
   },
   {
     id: 'emp_010',
     name: 'ياسر الشيف',
     email: 'chef2@aljodia.com',
     phone: '0550000010',
     password: 'chef123',
     role: 'chef',
     departmentId: 'dept_oriental',
     permissions: roleDefinitions.find(r => r.id === 'chef')?.permissions || [],
     isActive: true,
     hireDate: '2021-06-15',
     salary: 7500,
     createdAt: new Date().toISOString(),
     updatedAt: new Date().toISOString()
   }
 ];
 
 // دالة للحصول على اسم الدور
 export const getRoleName = (role: EmployeeRole): string => {
   return roleDefinitions.find(r => r.id === role)?.name || role;
 };
 
 // دالة للحصول على لون الدور
 export const getRoleColor = (role: EmployeeRole): string => {
   return roleDefinitions.find(r => r.id === role)?.color || 'bg-gray-100 text-gray-800';
 };
 
 // دالة للتحقق من الصلاحية
 export const hasPermission = (userPermissions: string[], requiredPermission: string): boolean => {
   if (userPermissions.includes('*')) return true;
   return userPermissions.includes(requiredPermission);
 };