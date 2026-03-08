// ملف البيانات المركزي للشيفات - متوافق مع MongoDB الحقيقي
// كل شيف مسؤول عن قسم أو أكثر

export type ChefStatus = 'active' | 'inactive' | 'on_leave' | 'busy';

export interface ChefData {
  id: string;
  code: string;
  name: string;
  nameEn: string;
  email: string;
  phone: string;
  
  // الأقسام المسؤول عنها (مصفوفة)
  departmentIds: string[];
  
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
    avgTaskDuration: number;
  };
  
  createdAt: string;
  updatedAt: string;
}

// بيانات الشيفات الحقيقية من MongoDB
export const initialChefs: ChefData[] = [
  {
    id: 'chef_001',
    code: 'CHF-001',
    name: 'أحمد الشيف',
    nameEn: 'Ahmed Chef',
    email: 'ahmed.chef@aljoodia.com',
    phone: '0501234567',
    // مسؤول عن 5 أقسام: البسبوسة، نواشف، الشوكلاته، الشعبيات، بقلاوة
    departmentIds: ['dept_basbousa', 'dept_eastern', 'dept_chocolate', 'dept_shaebiat', 'dept_baklava'],
    specialty: 'الحلويات الشرقية والبسبوسة',
    specialtyEn: 'Eastern Sweets & Basbousa',
    skills: ['بسبوسة', 'نواشف', 'بقلاوة', 'شوكلاته', 'شعبيات'],
    experienceYears: 8,
    joinDate: '2018-03-15',
    workingHours: { start: '06:00', end: '14:00' },
    workingDays: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'],
    status: 'active',
    stats: { completedTasks: 1250, totalProductionKg: 5000, avgRating: 4.8, avgTaskDuration: 45 },
    createdAt: '2025-08-06T22:56:22.119Z',
    updatedAt: '2025-11-03T01:25:03.763Z',
  },
  {
    id: 'chef_002',
    code: 'CHF-002',
    name: 'فاطمة الحلواني',
    nameEn: 'Fatima Halwani',
    email: 'fatima.chef@aljoodia.com',
    phone: '0502345678',
    // مسؤولة عن: معجنات، الشعبيات
    departmentIds: ['dept_pastries', 'dept_shaebiat'],
    specialty: 'المعجنات والفطائر',
    specialtyEn: 'Pastries',
    skills: ['فطائر', 'معجنات', 'شعبيات'],
    experienceYears: 12,
    joinDate: '2015-06-20',
    workingHours: { start: '07:00', end: '15:00' },
    workingDays: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'],
    status: 'active',
    stats: { completedTasks: 2100, totalProductionKg: 3500, avgRating: 4.9, avgTaskDuration: 90 },
    createdAt: '2025-08-06T22:56:22.120Z',
    updatedAt: '2025-11-03T02:42:12.840Z',
  },
  {
    id: 'chef_003',
    code: 'CHF-003',
    name: 'محمد الكنافاني',
    nameEn: 'Mohammed Kunafani',
    email: 'mohammed.chef@aljoodia.com',
    phone: '0503456789',
    // مسؤول عن: كيك وتورت
    departmentIds: ['dept_cakes'],
    specialty: 'الكيك والتورتات',
    specialtyEn: 'Cakes and Tortes',
    skills: ['كيك زفاف', 'تورتات', 'كب كيك', 'تزيين'],
    experienceYears: 15,
    joinDate: '2012-01-10',
    workingHours: { start: '05:00', end: '13:00' },
    workingDays: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'],
    status: 'active',
    stats: { completedTasks: 3200, totalProductionKg: 8000, avgRating: 4.95, avgTaskDuration: 60 },
    createdAt: '2025-08-06T22:56:22.120Z',
    updatedAt: '2025-11-03T04:48:18.453Z',
  },
  {
    id: 'chef_004',
    code: 'CHF-004',
    name: 'سارة الباتيسري',
    nameEn: 'Sara Patisserie',
    email: 'sara.chef@aljoodia.com',
    phone: '0504567890',
    // مسؤولة عن: مخبوزات (+ أي قسم إضافي)
    departmentIds: ['dept_bakery'],
    specialty: 'المخبوزات والخبز',
    specialtyEn: 'Bakery',
    skills: ['خبز عربي', 'صامولي', 'مخبوزات'],
    experienceYears: 6,
    joinDate: '2020-08-01',
    workingHours: { start: '04:00', end: '12:00' },
    workingDays: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'],
    status: 'active',
    stats: { completedTasks: 650, totalProductionKg: 1200, avgRating: 4.7, avgTaskDuration: 75 },
    createdAt: '2025-10-14T21:47:46.451Z',
    updatedAt: '2025-11-04T12:45:11.504Z',
  },
];

// Helper: find chefs responsible for a department
export const getChefsForDepartment = (departmentId: string): ChefData[] => {
  return initialChefs.filter(c => c.departmentIds.includes(departmentId) && c.status === 'active');
};
