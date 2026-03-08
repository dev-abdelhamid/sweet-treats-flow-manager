// ملف البيانات المركزي للمنتجات
// الأقسام هي الفئات - لا يوجد فئات منفصلة

export type ProductUnit = 'piece' | 'kg' | 'tray';
export type ProductStatus = 'active' | 'inactive';

export interface ProductPricing {
  retail: number;
  branch: number;
  wholesale: number;
}

export const productUnits = [
  { value: 'piece', label: 'قطعة', labelEn: 'Piece' },
  { value: 'kg', label: 'كيلو', labelEn: 'Kilo' },
  { value: 'tray', label: 'صينية', labelEn: 'Tray' },
];

import { initialDepartments } from './departments';

// الأقسام تُستخدم كفئات
export const productCategories = initialDepartments.map(d => ({
  id: d.id,
  name: d.name,
  nameEn: d.nameEn,
  departmentCode: d.code,
}));

// Backward-compatible ProductData type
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
  price: number;
  priceInternal?: number;
  priceWholesale?: number;
  pricing: { internal: number; wholesale: number; retail: number };
  defaultUnit: string;
  unit?: string;
  unitEn?: string;
  isActive: boolean;
  status: string;
  availableForBranches: boolean;
  availableForWholesale: boolean;
  availableForWebsite: boolean;
  limits: { minOrder: number; maxOrder: number; minStock: number; maxStock: number };
  expiryDays: number;
  preparationTime?: number;
  createdAt: string;
  updatedAt: string;
}

// Empty array - all products come from Zustand store now
export const initialProducts: ProductData[] = [];
