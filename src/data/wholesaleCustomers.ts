// ملف البيانات المركزي لعملاء الجملة والفواتير والطلبات

export type CustomerStatus = 'active' | 'inactive' | 'suspended';
export type OrderStatus = 'pending' | 'approved' | 'processing' | 'ready' | 'delivered' | 'cancelled';
export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'partial' | 'overdue' | 'cancelled';
export type ReturnStatus = 'pending' | 'approved' | 'rejected' | 'processed';
export type PaymentMethod = 'cash' | 'transfer' | 'credit' | 'cheque';

export interface WholesaleCustomer {
  id: string;
  code: string; // كود العميل
  name: string;
  companyName?: string;
  phone: string;
  email?: string;
  address?: string;
  city?: string;
  
  // الصلاحيات والإعدادات
  canReturn: boolean;
  allowedProducts: string[]; // فارغ = جميع المنتجات
  discount: number; // نسبة الخصم
  creditLimit: number; // حد الائتمان
  paymentTerms: number; // أيام السداد
  
  // الأرصدة
  currentBalance: number; // الرصيد الحالي (موجب = مستحق عليه)
  totalPurchases: number;
  totalReturns: number;
  totalPaid: number;
  
  // الحالة
  status: CustomerStatus;
  
  // بيانات الدخول
  hasPortalAccess: boolean;
  portalUsername?: string;
  portalPassword?: string;
  
  // التواريخ
  lastOrderDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WholesaleOrder {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  
  // المنتجات
  items: WholesaleOrderItem[];
  
  // الأسعار
  subtotal: number;
  discount: number;
  discountAmount: number;
  tax: number;
  taxAmount: number;
  total: number;
  
  // الحالة
  status: OrderStatus;
  priority: 'low' | 'medium' | 'high';
  
  // التسليم
  deliveryAddress?: string;
  deliveryDate?: string;
  deliveredAt?: string;
  
  // الملاحظات
  notes?: string;
  internalNotes?: string;
  
  // التتبع
  createdBy: string;
  approvedBy?: string;
  approvedAt?: string;
  
  // التواريخ
  createdAt: string;
  updatedAt: string;
}

export interface WholesaleOrderItem {
  productId: string;
  productCode: string;
  productName: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  discount: number;
  total: number;
  notes?: string;
}

export interface WholesaleInvoice {
  id: string;
  invoiceNumber: string;
  customerId: string;
  customerName: string;
  orderId?: string;
  orderNumber?: string;
  
  // المنتجات
  items: WholesaleInvoiceItem[];
  
  // الأسعار
  subtotal: number;
  discount: number;
  discountAmount: number;
  tax: number;
  taxAmount: number;
  total: number;
  
  // المدفوعات
  paidAmount: number;
  remainingAmount: number;
  
  // الحالة
  status: InvoiceStatus;
  dueDate: string;
  
  // الملاحظات
  notes?: string;
  
  // التواريخ
  createdAt: string;
  updatedAt: string;
}

export interface WholesaleInvoiceItem {
  productId: string;
  productCode: string;
  productName: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  discount: number;
  total: number;
}

export interface WholesalePayment {
  id: string;
  customerId: string;
  customerName: string;
  invoiceId?: string;
  invoiceNumber?: string;
  
  amount: number;
  method: PaymentMethod;
  reference?: string; // رقم الشيك أو التحويل
  
  notes?: string;
  
  createdBy: string;
  createdAt: string;
}

export interface WholesaleReturn {
  id: string;
  returnNumber: string;
  customerId: string;
  customerName: string;
  orderId?: string;
  orderNumber?: string;
  invoiceId?: string;
  
  // المنتجات
  items: WholesaleReturnItem[];
  
  // الأسعار
  totalAmount: number;
  
  // الحالة
  status: ReturnStatus;
  reason: string;
  
  // الملاحظات
  notes?: string;
  rejectionReason?: string;
  
  // التتبع
  createdBy: string;
  approvedBy?: string;
  approvedAt?: string;
  processedAt?: string;
  
  // التواريخ
  createdAt: string;
  updatedAt: string;
}

export interface WholesaleReturnItem {
  productId: string;
  productCode: string;
  productName: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  total: number;
  reason: string;
  condition: 'good' | 'damaged' | 'expired';
}

// بيانات أولية للعملاء
export const initialWholesaleCustomers: WholesaleCustomer[] = [
  {
    id: 'wc_001',
    code: 'WC001',
    name: 'محمد أحمد العتيبي',
    companyName: 'شركة الخليج للتجارة',
    phone: '0501234567',
    email: 'info@gulf-trade.com',
    address: 'شارع الملك فهد، حي العليا',
    city: 'الرياض',
    canReturn: true,
    allowedProducts: [],
    discount: 15,
    creditLimit: 50000,
    paymentTerms: 30,
    currentBalance: 12000,
    totalPurchases: 250000,
    totalReturns: 5000,
    totalPaid: 233000,
    status: 'active',
    hasPortalAccess: true,
    portalUsername: 'gulf_trade',
    portalPassword: '123456',
    lastOrderDate: new Date().toISOString(),
    createdAt: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'wc_002',
    code: 'WC002',
    name: 'عبدالله سعود المالكي',
    companyName: 'مؤسسة النجاح للتموين',
    phone: '0559876543',
    email: 'sales@najah.com',
    address: 'شارع الأمير سلطان',
    city: 'جدة',
    canReturn: false,
    allowedProducts: ['prod_001', 'prod_002', 'prod_003'],
    discount: 10,
    creditLimit: 30000,
    paymentTerms: 15,
    currentBalance: 5000,
    totalPurchases: 120000,
    totalReturns: 0,
    totalPaid: 115000,
    status: 'active',
    hasPortalAccess: true,
    portalUsername: 'najah_foods',
    portalPassword: '123456',
    lastOrderDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'wc_003',
    code: 'WC003',
    name: 'خالد عبدالرحمن الشمري',
    companyName: 'سوبر ماركت الأمل',
    phone: '0534567890',
    email: 'amal@supermarket.com',
    address: 'شارع الخليج',
    city: 'الدمام',
    canReturn: true,
    allowedProducts: [],
    discount: 12,
    creditLimit: 40000,
    paymentTerms: 21,
    currentBalance: 8500,
    totalPurchases: 180000,
    totalReturns: 3000,
    totalPaid: 168500,
    status: 'active',
    hasPortalAccess: false,
    lastOrderDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 270 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// بيانات أولية للطلبات
export const initialWholesaleOrders: WholesaleOrder[] = [
  {
    id: 'wo_001',
    orderNumber: 'WO-2024-001',
    customerId: 'wc_001',
    customerName: 'شركة الخليج للتجارة',
    items: [
      { productId: 'prod_001', productCode: '00560', productName: 'شابورة حلوه', quantity: 100, unit: 'قطعة', unitPrice: 10, discount: 15, total: 850 },
      { productId: 'prod_002', productCode: '00561', productName: 'كيكة الشوكولاتة', quantity: 20, unit: 'قطعة', unitPrice: 55, discount: 15, total: 935 },
    ],
    subtotal: 2100,
    discount: 15,
    discountAmount: 315,
    tax: 15,
    taxAmount: 267.75,
    total: 2052.75,
    status: 'delivered',
    priority: 'medium',
    deliveryAddress: 'شارع الملك فهد، حي العليا، الرياض',
    deliveryDate: new Date().toISOString(),
    deliveredAt: new Date().toISOString(),
    notes: 'التسليم في الصباح الباكر',
    createdBy: 'admin',
    approvedBy: 'admin',
    approvedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'wo_002',
    orderNumber: 'WO-2024-002',
    customerId: 'wc_002',
    customerName: 'مؤسسة النجاح للتموين',
    items: [
      { productId: 'prod_003', productCode: '00562', productName: 'بسبوسة', quantity: 50, unit: 'كيلو', unitPrice: 25, discount: 10, total: 1125 },
    ],
    subtotal: 1250,
    discount: 10,
    discountAmount: 125,
    tax: 15,
    taxAmount: 168.75,
    total: 1293.75,
    status: 'processing',
    priority: 'high',
    deliveryAddress: 'شارع الأمير سلطان، جدة',
    deliveryDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    createdBy: 'admin',
    approvedBy: 'admin',
    approvedAt: new Date().toISOString(),
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'wo_003',
    orderNumber: 'WO-2024-003',
    customerId: 'wc_003',
    customerName: 'سوبر ماركت الأمل',
    items: [
      { productId: 'prod_004', productCode: '00563', productName: 'كنافة نابلسية', quantity: 30, unit: 'كيلو', unitPrice: 40, discount: 12, total: 1056 },
      { productId: 'prod_005', productCode: '00564', productName: 'تيراميسو', quantity: 15, unit: 'قطعة', unitPrice: 45, discount: 12, total: 594 },
    ],
    subtotal: 1875,
    discount: 12,
    discountAmount: 225,
    tax: 15,
    taxAmount: 247.5,
    total: 1897.5,
    status: 'pending',
    priority: 'medium',
    deliveryAddress: 'شارع الخليج، الدمام',
    deliveryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    createdBy: 'admin',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// بيانات أولية للفواتير
export const initialWholesaleInvoices: WholesaleInvoice[] = [
  {
    id: 'winv_001',
    invoiceNumber: 'INV-2024-001',
    customerId: 'wc_001',
    customerName: 'شركة الخليج للتجارة',
    orderId: 'wo_001',
    orderNumber: 'WO-2024-001',
    items: [
      { productId: 'prod_001', productCode: '00560', productName: 'شابورة حلوه', quantity: 100, unit: 'قطعة', unitPrice: 10, discount: 15, total: 850 },
      { productId: 'prod_002', productCode: '00561', productName: 'كيكة الشوكولاتة', quantity: 20, unit: 'قطعة', unitPrice: 55, discount: 15, total: 935 },
    ],
    subtotal: 2100,
    discount: 15,
    discountAmount: 315,
    tax: 15,
    taxAmount: 267.75,
    total: 2052.75,
    paidAmount: 1052.75,
    remainingAmount: 1000,
    status: 'partial',
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// بيانات أولية للمدفوعات
export const initialWholesalePayments: WholesalePayment[] = [
  {
    id: 'wpay_001',
    customerId: 'wc_001',
    customerName: 'شركة الخليج للتجارة',
    invoiceId: 'winv_001',
    invoiceNumber: 'INV-2024-001',
    amount: 1052.75,
    method: 'transfer',
    reference: 'TRN-123456',
    notes: 'دفعة أولى',
    createdBy: 'admin',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
];

// بيانات أولية للمرتجعات
export const initialWholesaleReturns: WholesaleReturn[] = [
  {
    id: 'wret_001',
    returnNumber: 'RET-2024-001',
    customerId: 'wc_001',
    customerName: 'شركة الخليج للتجارة',
    orderId: 'wo_001',
    orderNumber: 'WO-2024-001',
    items: [
      { productId: 'prod_001', productCode: '00560', productName: 'شابورة حلوه', quantity: 10, unit: 'قطعة', unitPrice: 10, total: 100, reason: 'منتهي الصلاحية', condition: 'expired' },
    ],
    totalAmount: 100,
    status: 'approved',
    reason: 'منتجات منتهية الصلاحية',
    createdBy: 'wc_001',
    approvedBy: 'admin',
    approvedAt: new Date().toISOString(),
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// دوال مساعدة
export const generateOrderNumber = (): string => {
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `WO-${year}-${random}`;
};

export const generateInvoiceNumber = (): string => {
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `INV-${year}-${random}`;
};

export const generateReturnNumber = (): string => {
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `RET-${year}-${random}`;
};

export const generateCustomerCode = (): string => {
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `WC${random}`;
};

export const calculateOrderTotal = (items: WholesaleOrderItem[], discount: number, tax: number): {
  subtotal: number;
  discountAmount: number;
  taxAmount: number;
  total: number;
} => {
  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  const discountAmount = subtotal * (discount / 100);
  const afterDiscount = subtotal - discountAmount;
  const taxAmount = afterDiscount * (tax / 100);
  const total = afterDiscount + taxAmount;
  
  return { subtotal, discountAmount, taxAmount, total };
};
