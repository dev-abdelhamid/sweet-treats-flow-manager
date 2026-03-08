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
  createdAt: string;
  updatedAt: string;
}

export const initialDepartments: DepartmentData[] = [
  {
    id: 'dept_eastern',
    code: 'EAST',
    name: 'نواشف',
    nameEn: 'Eastern',
    description: 'قسم النواشف والحلويات الشرقية',
    descriptionEn: 'Eastern sweets',
    icon: 'Cookie',
    color: '#8B4513',
    isActive: true,
    createdAt: '2025-08-06T22:56:19.728Z',
    updatedAt: '2025-10-12T13:35:19.643Z',
  },
  {
    id: 'dept_pastries',
    code: 'PAST',
    name: 'معجنات',
    nameEn: 'Pastries',
    description: 'قسم المعجنات والفطائر',
    descriptionEn: 'Pastries',
    icon: 'Croissant',
    color: '#D6A772',
    isActive: true,
    createdAt: '2025-08-06T22:56:19.729Z',
    updatedAt: '2025-09-23T08:41:23.711Z',
  },
  {
    id: 'dept_cakes',
    code: 'CAKE',
    name: 'كيك وتورت',
    nameEn: 'CAKE',
    description: 'قسم الكيك والتورتات',
    descriptionEn: 'Cakes and tortes',
    icon: 'Cake',
    color: '#A47148',
    isActive: true,
    createdAt: '2025-08-06T22:56:19.729Z',
    updatedAt: '2025-09-23T08:41:14.019Z',
  },
  {
    id: 'dept_bakery',
    code: 'BAKE',
    name: 'مخبوزات',
    nameEn: 'Bakery',
    description: 'قسم المخبوزات والخبز',
    descriptionEn: 'Bakery items',
    icon: 'Wheat',
    color: '#CD853F',
    isActive: true,
    createdAt: '2025-08-06T22:56:19.729Z',
    updatedAt: '2025-09-23T08:41:32.157Z',
  },
  {
    id: 'dept_chocolate',
    code: 'CHOCOLATE',
    name: 'الشوكلاته',
    nameEn: 'Chocolate',
    description: 'قسم الشوكلاته والحلويات',
    descriptionEn: 'Chocolate items',
    icon: 'Candy',
    color: '#5C3317',
    isActive: true,
    createdAt: '2025-08-06T22:56:19.729Z',
    updatedAt: '2025-08-06T22:56:19.729Z',
  },
  {
    id: 'dept_boxes',
    code: 'Boxes',
    name: 'العلب',
    nameEn: 'Boxes',
    description: 'قسم العلب والتغليف',
    descriptionEn: 'Boxes items',
    icon: 'Package',
    color: '#8B6914',
    isActive: true,
    createdAt: '2025-08-06T22:56:19.729Z',
    updatedAt: '2025-08-06T22:56:19.729Z',
  },
  {
    id: 'dept_basbousa',
    code: 'Basbousa',
    name: 'البسبوسة',
    nameEn: 'Basbousa',
    description: 'قسم البسبوسة بأنواعها',
    descriptionEn: 'Basbousa items',
    icon: 'ChefHat',
    color: '#DAA520',
    isActive: true,
    createdAt: '2025-08-06T22:56:19.729Z',
    updatedAt: '2025-08-06T22:56:19.729Z',
  },
  {
    id: 'dept_baklava',
    code: 'BAKLAVA',
    name: 'بقلاوة',
    nameEn: 'Baklava',
    description: 'قسم البقلاوة بأنواعها',
    descriptionEn: 'Baklava items',
    icon: 'Layers',
    color: '#B8860B',
    isActive: true,
    createdAt: '2025-08-06T22:56:19.729Z',
    updatedAt: '2025-08-06T22:56:19.729Z',
  },
  {
    id: 'dept_shaebiat',
    code: 'alshaebiaat',
    name: 'الشعبيات',
    nameEn: 'Savory',
    description: 'قسم الشعبيات والمأكولات التراثية',
    descriptionEn: 'Savory items',
    icon: 'UtensilsCrossed',
    color: '#A0522D',
    isActive: true,
    createdAt: '2025-08-06T22:56:19.729Z',
    updatedAt: '2025-08-06T22:56:19.729Z',
  },
];

// Helper to get department by code
export const getDepartmentByCode = (code: string) => initialDepartments.find(d => d.code === code);
export const getDepartmentById = (id: string) => initialDepartments.find(d => d.id === id);
