// ملف البيانات المركزي للشيفات

export type ChefStatus = 'active' | 'inactive' | 'on_leave' | 'busy';

export interface ChefData {
  id: string;
  code: string;
  name: string;
  nameEn: string;
  email: string;
  phone: string;
  
  // القسم
  departmentId: string;
  departmentName: string;
  
  // التخصص
  specialty: string;
  specialtyEn: string;
  skills: string[];
  
  // الخبرة
  experienceYears: number;
  joinDate: string;
  
  // ساعات العمل
  workingHours: {
    start: string;
    end: string;
  };
  workingDays: string[];
  
  // الحالة
  status: ChefStatus;
  currentTaskId?: string;
  
  // الإحصائيات
  stats: {
    completedTasks: number;
    totalProductionKg: number;
    avgRating: number;
    avgTaskDuration: number; // بالدقائق
  };
  
  // التواريخ
  createdAt: string;
  updatedAt: string;
}

export const initialChefs: ChefData[] = [
  {
    id: 'chef_001',
    code: 'CHF-001',
    name: 'أحمد الشيف',
    nameEn: 'Ahmed Chef',
    email: 'ahmed.chef@aljoodia.com',
    phone: '0501234567',
    departmentId: 'dept_pastries',
    departmentName: 'الشعبيات',
    specialty: 'الشعبيات والمخبوزات التقليدية',
    specialtyEn: 'Traditional Pastries and Baked Goods',
    skills: ['شابورة', 'معمول', 'كعك', 'بسكويت تقليدي'],
    experienceYears: 8,
    joinDate: '2018-03-15',
    workingHours: {
      start: '06:00',
      end: '14:00',
    },
    workingDays: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'],
    status: 'active',
    stats: {
      completedTasks: 1250,
      totalProductionKg: 5000,
      avgRating: 4.8,
      avgTaskDuration: 45,
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'chef_002',
    code: 'CHF-002',
    name: 'فاطمة الحلواني',
    nameEn: 'Fatima Halwani',
    email: 'fatima.chef@aljoodia.com',
    phone: '0502345678',
    departmentId: 'dept_cakes',
    departmentName: 'الكيك',
    specialty: 'الكيك والتورتات',
    specialtyEn: 'Cakes and Tortes',
    skills: ['كيك زفاف', 'تورتات', 'كب كيك', 'تزيين'],
    experienceYears: 12,
    joinDate: '2015-06-20',
    workingHours: {
      start: '07:00',
      end: '15:00',
    },
    workingDays: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'],
    status: 'active',
    stats: {
      completedTasks: 2100,
      totalProductionKg: 3500,
      avgRating: 4.9,
      avgTaskDuration: 90,
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'chef_003',
    code: 'CHF-003',
    name: 'محمد الكنافاني',
    nameEn: 'Mohammed Kunafani',
    email: 'mohammed.chef@aljoodia.com',
    phone: '0503456789',
    departmentId: 'dept_oriental',
    departmentName: 'الحلويات الشرقية',
    specialty: 'الحلويات الشرقية',
    specialtyEn: 'Oriental Sweets',
    skills: ['كنافة', 'بسبوسة', 'قطايف', 'بقلاوة'],
    experienceYears: 15,
    joinDate: '2012-01-10',
    workingHours: {
      start: '05:00',
      end: '13:00',
    },
    workingDays: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'],
    status: 'active',
    stats: {
      completedTasks: 3200,
      totalProductionKg: 8000,
      avgRating: 4.95,
      avgTaskDuration: 60,
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'chef_004',
    code: 'CHF-004',
    name: 'سارة الباتيسري',
    nameEn: 'Sara Patisserie',
    email: 'sara.chef@aljoodia.com',
    phone: '0504567890',
    departmentId: 'dept_western',
    departmentName: 'الحلويات الغربية',
    specialty: 'الحلويات الغربية والديسيرت',
    specialtyEn: 'Western Desserts',
    skills: ['تيراميسو', 'إكلير', 'تارت', 'موس'],
    experienceYears: 6,
    joinDate: '2020-08-01',
    workingHours: {
      start: '08:00',
      end: '16:00',
    },
    workingDays: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'],
    status: 'active',
    stats: {
      completedTasks: 650,
      totalProductionKg: 1200,
      avgRating: 4.7,
      avgTaskDuration: 75,
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];
