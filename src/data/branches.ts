// ملف البيانات المركزي للفروع

export interface BranchData {
  id: string;
  code: string;
  name: string;
  nameEn: string;
  type: 'main' | 'branch' | 'kiosk';
  region: string;
  city: string;
  address: string;
  addressEn: string;
  
  // معلومات الاتصال
  phone: string;
  email: string;
  
  // المدير
  managerId: string;
  managerName: string;
  
  // الموقع
  coordinates: {
    lat: number;
    lng: number;
  };
  
  // أوقات العمل
  workingHours: {
    open: string;
    close: string;
  };
  workingDays: string[];
  
  // الحالة
  isActive: boolean;
  
  // الإحصائيات
  stats: {
    totalOrders: number;
    totalReturns: number;
    totalSales: number;
    avgDailySales: number;
  };
  
  // التواريخ
  createdAt: string;
  updatedAt: string;
}

export const initialBranches: BranchData[] = [
  {
    id: 'branch_001',
    code: 'RYD-01',
    name: 'فرع الرياض الرئيسي',
    nameEn: 'Riyadh Main Branch',
    type: 'main',
    region: 'الرياض',
    city: 'الرياض',
    address: 'طريق الملك فهد، حي العليا',
    addressEn: 'King Fahd Road, Olaya District',
    phone: '0112345678',
    email: 'riyadh.main@aljoodia.com',
    managerId: 'user_001',
    managerName: 'أحمد محمد',
    coordinates: {
      lat: 24.7136,
      lng: 46.6753,
    },
    workingHours: {
      open: '08:00',
      close: '23:00',
    },
    workingDays: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
    isActive: true,
    stats: {
      totalOrders: 1250,
      totalReturns: 45,
      totalSales: 125000,
      avgDailySales: 4166,
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'branch_002',
    code: 'JED-01',
    name: 'فرع جدة التجاري',
    nameEn: 'Jeddah Commercial Branch',
    type: 'branch',
    region: 'مكة المكرمة',
    city: 'جدة',
    address: 'شارع الأمير محمد بن عبدالعزيز، حي الروضة',
    addressEn: 'Prince Mohammed bin Abdulaziz Street, Al Rawda District',
    phone: '0122345678',
    email: 'jeddah.com@aljoodia.com',
    managerId: 'user_002',
    managerName: 'فاطمة علي',
    coordinates: {
      lat: 21.5433,
      lng: 39.1728,
    },
    workingHours: {
      open: '09:00',
      close: '22:00',
    },
    workingDays: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
    isActive: true,
    stats: {
      totalOrders: 980,
      totalReturns: 32,
      totalSales: 98000,
      avgDailySales: 3267,
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'branch_003',
    code: 'DMM-01',
    name: 'فرع الدمام',
    nameEn: 'Dammam Branch',
    type: 'branch',
    region: 'الشرقية',
    city: 'الدمام',
    address: 'شارع الملك سعود، حي الفيصلية',
    addressEn: 'King Saud Street, Al Faisaliyah District',
    phone: '0132345678',
    email: 'dammam@aljoodia.com',
    managerId: 'user_003',
    managerName: 'محمد عبدالله',
    coordinates: {
      lat: 26.4207,
      lng: 50.0888,
    },
    workingHours: {
      open: '08:00',
      close: '22:00',
    },
    workingDays: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
    isActive: true,
    stats: {
      totalOrders: 650,
      totalReturns: 18,
      totalSales: 65000,
      avgDailySales: 2167,
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'branch_004',
    code: 'RYD-02',
    name: 'فرع البساتين',
    nameEn: 'Al Basateen Branch',
    type: 'branch',
    region: 'الرياض',
    city: 'الرياض',
    address: 'حي البساتين، شارع الأمير سلطان',
    addressEn: 'Al Basateen District, Prince Sultan Street',
    phone: '0112345679',
    email: 'basateen@aljoodia.com',
    managerId: 'user_004',
    managerName: 'سارة خالد',
    coordinates: {
      lat: 24.7500,
      lng: 46.7000,
    },
    workingHours: {
      open: '08:00',
      close: '23:00',
    },
    workingDays: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
    isActive: true,
    stats: {
      totalOrders: 420,
      totalReturns: 12,
      totalSales: 42000,
      avgDailySales: 1400,
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];
