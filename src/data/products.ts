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

// الأقسام تُستخدم كفئات - لا حاجة لجدول فئات منفصل
export const getDepartmentLabel = (departmentId: string, lang: 'ar' | 'en' = 'ar') => {
  const { initialDepartments } = require('./departments');
  const dept = initialDepartments.find((d: any) => d.id === departmentId);
  return lang === 'ar' ? dept?.name || departmentId : dept?.nameEn || departmentId;
};
