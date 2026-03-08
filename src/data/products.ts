// ملف البيانات المركزي للمنتجات - متوافق مع الأقسام الحقيقية

export type ProductUnit = 'piece' | 'kg' | 'gram' | 'box' | 'dozen';
export type ProductType = 'internal' | 'wholesale' | 'retail' | 'custom_ready' | 'custom_template';
export type ProductStatus = 'active' | 'inactive' | 'pending_approval' | 'rejected';

export interface ProductPricing {
  internal: number;
  wholesale: number;
  retail: number;
}

export interface ProductLimits {
  minOrder: number;
  maxOrder: number;
  minStock: number;
  maxStock: number;
}

export interface ProductData {
  id: string;
  code: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  category: string;
  departmentId: string;
  image: string;
  pricing: ProductPricing;
  allowedUnits: ProductUnit[];
  defaultUnit: ProductUnit;
  allowPartial: boolean;
  limits: ProductLimits;
  expiryDays: number;
  type: ProductType;
  status: ProductStatus;
  availableForBranches: boolean;
  availableForWholesale: boolean;
  availableForWebsite: boolean;
  createdAt: string;
  updatedAt: string;
}

// الفئات مرتبطة بالأقسام الحقيقية (EAST, PAST, CAKE, BAKE)
export const productCategories = [
  { id: 'oriental', name: 'نواشف وحلويات شرقية', nameEn: 'Eastern Sweets', departmentCode: 'EAST' },
  { id: 'cookies', name: 'بسكويت وكوكيز', nameEn: 'Cookies & Biscuits', departmentCode: 'EAST' },
  { id: 'pastries', name: 'معجنات', nameEn: 'Pastries', departmentCode: 'PAST' },
  { id: 'cakes', name: 'كيك وتورت', nameEn: 'Cakes & Tortes', departmentCode: 'CAKE' },
  { id: 'western', name: 'حلويات غربية', nameEn: 'Western Sweets', departmentCode: 'CAKE' },
  { id: 'custom', name: 'طلبات مخصصة', nameEn: 'Custom Orders', departmentCode: 'CAKE' },
  { id: 'bakery', name: 'مخبوزات', nameEn: 'Bakery', departmentCode: 'BAKE' },
  { id: 'seasonal', name: 'موسمية', nameEn: 'Seasonal', departmentCode: 'EAST' },
];

export const initialProducts: ProductData[] = [
  {
    id: 'prod_001',
    code: '00560',
    name: 'شابورة حلوه',
    nameEn: 'Sweet Shabura',
    description: 'شابورة حلوة مقرمشة بالسمسم',
    descriptionEn: 'Crispy sweet shabura with sesame',
    category: 'bakery',
    departmentId: 'dept_bakery',
    image: '/placeholder.svg',
    pricing: { internal: 8, wholesale: 10, retail: 15 },
    allowedUnits: ['piece', 'box', 'dozen'],
    defaultUnit: 'piece',
    allowPartial: false,
    limits: { minOrder: 1, maxOrder: 500, minStock: 10, maxStock: 500 },
    expiryDays: 30,
    type: 'internal',
    status: 'active',
    availableForBranches: true,
    availableForWholesale: true,
    availableForWebsite: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod_002',
    code: '00561',
    name: 'كيكة الشوكولاتة',
    nameEn: 'Chocolate Cake',
    description: 'كيكة شوكولاتة فاخرة',
    descriptionEn: 'Premium chocolate cake',
    category: 'cakes',
    departmentId: 'dept_cakes',
    image: '/placeholder.svg',
    pricing: { internal: 45, wholesale: 55, retail: 75 },
    allowedUnits: ['piece', 'kg'],
    defaultUnit: 'piece',
    allowPartial: true,
    limits: { minOrder: 1, maxOrder: 50, minStock: 5, maxStock: 100 },
    expiryDays: 5,
    type: 'internal',
    status: 'active',
    availableForBranches: true,
    availableForWholesale: true,
    availableForWebsite: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod_003',
    code: '00562',
    name: 'بسبوسة',
    nameEn: 'Basbousa',
    description: 'بسبوسة بالقشطة',
    descriptionEn: 'Basbousa with cream',
    category: 'oriental',
    departmentId: 'dept_eastern',
    image: '/placeholder.svg',
    pricing: { internal: 20, wholesale: 25, retail: 35 },
    allowedUnits: ['piece', 'kg', 'gram'],
    defaultUnit: 'kg',
    allowPartial: true,
    limits: { minOrder: 0.5, maxOrder: 20, minStock: 5, maxStock: 50 },
    expiryDays: 7,
    type: 'internal',
    status: 'active',
    availableForBranches: true,
    availableForWholesale: true,
    availableForWebsite: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod_004',
    code: '00563',
    name: 'كنافة نابلسية',
    nameEn: 'Nablus Kunafa',
    description: 'كنافة نابلسية بالجبن',
    descriptionEn: 'Nablus kunafa with cheese',
    category: 'oriental',
    departmentId: 'dept_eastern',
    image: '/placeholder.svg',
    pricing: { internal: 30, wholesale: 40, retail: 55 },
    allowedUnits: ['piece', 'kg'],
    defaultUnit: 'kg',
    allowPartial: true,
    limits: { minOrder: 0.5, maxOrder: 15, minStock: 3, maxStock: 30 },
    expiryDays: 3,
    type: 'internal',
    status: 'active',
    availableForBranches: true,
    availableForWholesale: true,
    availableForWebsite: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod_005',
    code: '00564',
    name: 'تيراميسو',
    nameEn: 'Tiramisu',
    description: 'تيراميسو إيطالي أصلي',
    descriptionEn: 'Authentic Italian tiramisu',
    category: 'western',
    departmentId: 'dept_cakes',
    image: '/placeholder.svg',
    pricing: { internal: 35, wholesale: 45, retail: 60 },
    allowedUnits: ['piece', 'box'],
    defaultUnit: 'piece',
    allowPartial: false,
    limits: { minOrder: 1, maxOrder: 30, minStock: 5, maxStock: 50 },
    expiryDays: 4,
    type: 'internal',
    status: 'active',
    availableForBranches: true,
    availableForWholesale: false,
    availableForWebsite: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod_006',
    code: '00565',
    name: 'فطيرة جبن',
    nameEn: 'Cheese Pastry',
    description: 'فطيرة جبن طازجة',
    descriptionEn: 'Fresh cheese pastry',
    category: 'pastries',
    departmentId: 'dept_pastries',
    image: '/placeholder.svg',
    pricing: { internal: 5, wholesale: 7, retail: 10 },
    allowedUnits: ['piece', 'dozen', 'box'],
    defaultUnit: 'piece',
    allowPartial: false,
    limits: { minOrder: 1, maxOrder: 200, minStock: 20, maxStock: 300 },
    expiryDays: 2,
    type: 'internal',
    status: 'active',
    availableForBranches: true,
    availableForWholesale: true,
    availableForWebsite: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod_007',
    code: '00566',
    name: 'خبز عربي',
    nameEn: 'Arabic Bread',
    description: 'خبز عربي طازج',
    descriptionEn: 'Fresh Arabic bread',
    category: 'bakery',
    departmentId: 'dept_bakery',
    image: '/placeholder.svg',
    pricing: { internal: 2, wholesale: 3, retail: 5 },
    allowedUnits: ['piece', 'dozen', 'box'],
    defaultUnit: 'piece',
    allowPartial: false,
    limits: { minOrder: 1, maxOrder: 1000, minStock: 50, maxStock: 1000 },
    expiryDays: 1,
    type: 'internal',
    status: 'active',
    availableForBranches: true,
    availableForWholesale: true,
    availableForWebsite: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// قوالب المنتجات المخصصة
export interface CustomProductTemplate {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  category: string;
  basePrice: number;
  options: {
    sizes: { name: string; priceMultiplier: number }[];
    flavors: { name: string; extraPrice: number }[];
    decorations: { name: string; extraPrice: number }[];
    toppings: { name: string; extraPrice: number }[];
  };
  estimatedProductionHours: number;
  departmentId: string;
}

export const customProductTemplates: CustomProductTemplate[] = [
  {
    id: 'template_001',
    name: 'كيكة عيد ميلاد مخصصة',
    nameEn: 'Custom Birthday Cake',
    description: 'كيكة عيد ميلاد قابلة للتخصيص بالكامل',
    category: 'custom',
    basePrice: 100,
    options: {
      sizes: [
        { name: 'صغير (4 أشخاص)', priceMultiplier: 1 },
        { name: 'متوسط (8 أشخاص)', priceMultiplier: 1.5 },
        { name: 'كبير (12 شخص)', priceMultiplier: 2 },
        { name: 'عائلي (20 شخص)', priceMultiplier: 3 },
      ],
      flavors: [
        { name: 'فانيلا', extraPrice: 0 },
        { name: 'شوكولاتة', extraPrice: 10 },
        { name: 'ريد فيلفت', extraPrice: 20 },
        { name: 'كراميل', extraPrice: 15 },
      ],
      decorations: [
        { name: 'بدون', extraPrice: 0 },
        { name: 'زهور كريمة', extraPrice: 30 },
        { name: 'شخصيات كرتونية', extraPrice: 50 },
        { name: 'طباعة صورة', extraPrice: 40 },
      ],
      toppings: [
        { name: 'بدون', extraPrice: 0 },
        { name: 'فواكه طازجة', extraPrice: 25 },
        { name: 'شوكولاتة مزينة', extraPrice: 20 },
        { name: 'مكسرات', extraPrice: 30 },
      ],
    },
    estimatedProductionHours: 4,
    departmentId: 'dept_cakes',
  },
  {
    id: 'template_002',
    name: 'كيكة زفاف مخصصة',
    nameEn: 'Custom Wedding Cake',
    description: 'كيكة زفاف فاخرة متعددة الطبقات',
    category: 'custom',
    basePrice: 500,
    options: {
      sizes: [
        { name: 'طبقتين (30 شخص)', priceMultiplier: 1 },
        { name: '3 طبقات (50 شخص)', priceMultiplier: 1.5 },
        { name: '4 طبقات (80 شخص)', priceMultiplier: 2 },
        { name: '5 طبقات (120 شخص)', priceMultiplier: 2.5 },
      ],
      flavors: [
        { name: 'فانيلا كلاسيك', extraPrice: 0 },
        { name: 'شوكولاتة بلجيكية', extraPrice: 100 },
        { name: 'ليمون', extraPrice: 50 },
        { name: 'فراولة', extraPrice: 75 },
      ],
      decorations: [
        { name: 'كلاسيكية', extraPrice: 0 },
        { name: 'زهور طبيعية', extraPrice: 200 },
        { name: 'زهور سكرية', extraPrice: 150 },
        { name: 'ذهبية', extraPrice: 300 },
      ],
      toppings: [
        { name: 'بدون', extraPrice: 0 },
        { name: 'توبر مخصص', extraPrice: 50 },
        { name: 'شرائط ساتان', extraPrice: 30 },
      ],
    },
    estimatedProductionHours: 12,
    departmentId: 'dept_cakes',
  },
];
