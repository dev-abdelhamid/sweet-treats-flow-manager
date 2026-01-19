// ملف البيانات المركزي للأقسام

export interface DepartmentData {
  id: string;
  code: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  icon: string;
  color: string;
  isActive: boolean;
  workingHours: {
    start: string;
    end: string;
  };
  productCategories: string[]; // الفئات المرتبطة بهذا القسم
  createdAt: string;
  updatedAt: string;
}

export const initialDepartments: DepartmentData[] = [
  {
    id: 'dept_pastries',
    code: 'PAST',
    name: 'الشعبيات',
    nameEn: 'Pastries',
    description: 'قسم إنتاج الشعبيات والمخبوزات التقليدية',
    descriptionEn: 'Traditional pastries and baked goods department',
    icon: 'Croissant',
    color: '#D6A772',
    isActive: true,
    workingHours: {
      start: '06:00',
      end: '14:00',
    },
    productCategories: ['pastries'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'dept_cakes',
    code: 'CAKE',
    name: 'الكيك',
    nameEn: 'Cakes',
    description: 'قسم إنتاج الكيك والتورتات',
    descriptionEn: 'Cakes and tortes production department',
    icon: 'Cake',
    color: '#A47148',
    isActive: true,
    workingHours: {
      start: '07:00',
      end: '15:00',
    },
    productCategories: ['cakes', 'custom'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'dept_oriental',
    code: 'ORIE',
    name: 'الحلويات الشرقية',
    nameEn: 'Oriental Sweets',
    description: 'قسم إنتاج الحلويات الشرقية التقليدية',
    descriptionEn: 'Traditional oriental sweets department',
    icon: 'Cookie',
    color: '#8B4513',
    isActive: true,
    workingHours: {
      start: '05:00',
      end: '13:00',
    },
    productCategories: ['oriental'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'dept_western',
    code: 'WEST',
    name: 'الحلويات الغربية',
    nameEn: 'Western Sweets',
    description: 'قسم إنتاج الحلويات الغربية والديسيرت',
    descriptionEn: 'Western desserts and sweets department',
    icon: 'IceCream',
    color: '#DEB887',
    isActive: true,
    workingHours: {
      start: '08:00',
      end: '16:00',
    },
    productCategories: ['western'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'dept_cookies',
    code: 'COOK',
    name: 'البسكويت',
    nameEn: 'Cookies',
    description: 'قسم إنتاج البسكويت والكوكيز',
    descriptionEn: 'Cookies and biscuits department',
    icon: 'Cookie',
    color: '#CD853F',
    isActive: true,
    workingHours: {
      start: '06:00',
      end: '14:00',
    },
    productCategories: ['cookies'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];
