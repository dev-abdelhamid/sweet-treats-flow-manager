// ملف البيانات المركزي للأقسام - متوافق مع MongoDB الحقيقي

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
    id: 'dept_eastern',
    code: 'EAST',
    name: 'نواشف',
    nameEn: 'Eastern',
    description: 'قسم إنتاج النواشف والحلويات الشرقية',
    descriptionEn: 'Eastern sweets and dry pastries department',
    icon: 'Cookie',
    color: '#8B4513',
    isActive: true,
    workingHours: {
      start: '05:00',
      end: '13:00',
    },
    productCategories: ['oriental', 'cookies'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'dept_pastries',
    code: 'PAST',
    name: 'معجنات',
    nameEn: 'Pastries',
    description: 'قسم إنتاج المعجنات والفطائر',
    descriptionEn: 'Pastries and pies production department',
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
    name: 'كيك وتورت',
    nameEn: 'CAKE',
    description: 'قسم إنتاج الكيك والتورتات',
    descriptionEn: 'Cakes and tortes production department',
    icon: 'Cake',
    color: '#A47148',
    isActive: true,
    workingHours: {
      start: '07:00',
      end: '15:00',
    },
    productCategories: ['cakes', 'custom', 'western'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'dept_bakery',
    code: 'BAKE',
    name: 'مخبوزات',
    nameEn: 'Bakery',
    description: 'قسم إنتاج المخبوزات والخبز',
    descriptionEn: 'Bakery items production department',
    icon: 'Wheat',
    color: '#CD853F',
    isActive: true,
    workingHours: {
      start: '04:00',
      end: '12:00',
    },
    productCategories: ['bakery'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];
