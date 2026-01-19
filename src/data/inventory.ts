// ملف البيانات المركزي للمخزون

export type InventoryStatus = 'in_stock' | 'low_stock' | 'out_of_stock' | 'reserved';
export type MovementType = 'production' | 'sale' | 'return' | 'transfer' | 'adjustment' | 'waste';

export interface FactoryInventoryItem {
  id: string;
  productId: string;
  productCode: string;
  productName: string;
  departmentId: string;
  
  // الكميات
  currentQuantity: number;
  reservedQuantity: number; // محجوز للطلبات
  availableQuantity: number; // متاح للبيع
  
  // الحدود
  minStock: number;
  maxStock: number;
  reorderPoint: number; // نقطة إعادة الطلب
  
  // الوحدة
  unit: string;
  
  // الحالة
  status: InventoryStatus;
  
  // التكلفة
  unitCost: number;
  totalValue: number;
  
  // التواريخ
  lastProductionDate: string;
  lastMovementDate: string;
  updatedAt: string;
}

export interface BranchInventoryItem {
  id: string;
  branchId: string;
  branchName: string;
  productId: string;
  productCode: string;
  productName: string;
  
  // الكميات
  currentQuantity: number;
  soldQuantity: number;
  returnedQuantity: number;
  
  // الحدود
  minStock: number;
  maxStock: number;
  
  // الوحدة
  unit: string;
  
  // الحالة
  status: InventoryStatus;
  
  // التواريخ
  lastReceivedDate: string;
  lastSaleDate: string;
  updatedAt: string;
}

export interface InventoryMovement {
  id: string;
  type: MovementType;
  
  // المصدر والوجهة
  sourceType: 'factory' | 'branch' | 'external';
  sourceId: string;
  sourceName: string;
  destinationType?: 'factory' | 'branch' | 'external';
  destinationId?: string;
  destinationName?: string;
  
  // المنتج
  productId: string;
  productCode: string;
  productName: string;
  
  // الكميات
  quantity: number;
  previousQuantity: number;
  newQuantity: number;
  unit: string;
  
  // المرجع
  referenceType?: 'order' | 'return' | 'production' | 'manual';
  referenceId?: string;
  
  // التفاصيل
  reason: string;
  notes?: string;
  
  // المستخدم
  createdBy: string;
  createdByName: string;
  
  // التاريخ
  createdAt: string;
}

export interface ProductionRequest {
  id: string;
  productId: string;
  productCode: string;
  productName: string;
  departmentId: string;
  departmentName: string;
  
  // الكميات
  requestedQuantity: number;
  producedQuantity: number;
  unit: string;
  
  // الحالة
  status: 'pending' | 'approved' | 'in_progress' | 'completed' | 'rejected';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  
  // التواريخ
  requestedDate: string;
  dueDate: string;
  startedAt?: string;
  completedAt?: string;
  
  // التفاصيل
  reason: string;
  notes?: string;
  rejectionReason?: string;
  
  // الشيف المعين
  assignedChefId?: string;
  assignedChefName?: string;
  
  // المستخدم
  requestedBy: string;
  requestedByName: string;
  approvedBy?: string;
  approvedByName?: string;
  
  // التواريخ
  createdAt: string;
  updatedAt: string;
}

// بيانات أولية للمخزون
export const initialFactoryInventory: FactoryInventoryItem[] = [
  {
    id: 'inv_001',
    productId: 'prod_001',
    productCode: '00560',
    productName: 'شابورة حلوه',
    departmentId: 'dept_pastries',
    currentQuantity: 6,
    reservedQuantity: 0,
    availableQuantity: 6,
    minStock: 10,
    maxStock: 500,
    reorderPoint: 20,
    unit: 'قطعة',
    status: 'low_stock',
    unitCost: 5,
    totalValue: 30,
    lastProductionDate: new Date().toISOString(),
    lastMovementDate: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'inv_002',
    productId: 'prod_002',
    productCode: '00561',
    productName: 'كيكة الشوكولاتة',
    departmentId: 'dept_cakes',
    currentQuantity: 25,
    reservedQuantity: 5,
    availableQuantity: 20,
    minStock: 5,
    maxStock: 100,
    reorderPoint: 10,
    unit: 'قطعة',
    status: 'in_stock',
    unitCost: 30,
    totalValue: 750,
    lastProductionDate: new Date().toISOString(),
    lastMovementDate: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'inv_003',
    productId: 'prod_003',
    productCode: '00562',
    productName: 'بسبوسة',
    departmentId: 'dept_oriental',
    currentQuantity: 15,
    reservedQuantity: 3,
    availableQuantity: 12,
    minStock: 5,
    maxStock: 50,
    reorderPoint: 10,
    unit: 'كيلو',
    status: 'in_stock',
    unitCost: 15,
    totalValue: 225,
    lastProductionDate: new Date().toISOString(),
    lastMovementDate: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const initialProductionRequests: ProductionRequest[] = [
  {
    id: 'preq_001',
    productId: 'prod_001',
    productCode: '00560',
    productName: 'شابورة حلوه',
    departmentId: 'dept_pastries',
    departmentName: 'الشعبيات',
    requestedQuantity: 50,
    producedQuantity: 0,
    unit: 'قطعة',
    status: 'pending',
    priority: 'high',
    requestedDate: new Date().toISOString(),
    dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    reason: 'المخزون منخفض - أقل من الحد الأدنى',
    requestedBy: 'system',
    requestedByName: 'النظام التلقائي',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];
