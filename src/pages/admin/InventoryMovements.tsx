
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import {
  ArrowUpDown, ArrowRight, Search, Plus, Truck, Factory, Package,
  CheckCircle, Clock, AlertTriangle, ArrowDown, ArrowUp, RefreshCw
} from 'lucide-react';
import { initialFactoryInventory } from '@/data/inventory';
import { useAljoudiaStore } from '@/store/aljoudiaStore';

interface InventoryMovement {
  id: string;
  type: 'production' | 'transfer_out' | 'transfer_in' | 'sale' | 'return' | 'adjustment' | 'waste';
  productId: string;
  productName: string;
  productCode: string;
  quantity: number;
  previousQty: number;
  newQty: number;
  unit: string;
  sourceType: 'factory' | 'branch';
  sourceName: string;
  destinationType?: 'factory' | 'branch';
  destinationName?: string;
  referenceId?: string;
  referenceType?: string;
  status: 'pending' | 'in_transit' | 'delivered' | 'confirmed' | 'cancelled';
  notes?: string;
  createdBy: string;
  createdAt: string;
}

interface TransferRequest {
  id: string;
  branchId: string;
  branchName: string;
  items: { productId: string; productName: string; quantity: number; unit: string }[];
  status: 'pending' | 'approved' | 'preparing' | 'in_transit' | 'delivered' | 'confirmed';
  priority: 'low' | 'medium' | 'high';
  requestedAt: string;
  approvedAt?: string;
  shippedAt?: string;
  deliveredAt?: string;
  confirmedAt?: string;
  notes?: string;
}

const generateSampleMovements = (): InventoryMovement[] => {
  const now = new Date();
  return [
    { id: 'mov_001', type: 'production', productId: 'prod_001', productName: 'شابورة حلوه', productCode: '00560', quantity: 100, previousQty: 6, newQty: 106, unit: 'قطعة', sourceType: 'factory', sourceName: 'الإنتاج', destinationType: 'factory', destinationName: 'المخزون', status: 'confirmed', createdBy: 'أحمد الشيف', createdAt: new Date(now.getTime() - 2 * 3600000).toISOString() },
    { id: 'mov_002', type: 'transfer_out', productId: 'prod_002', productName: 'كيكة الشوكولاتة', productCode: '00561', quantity: 10, previousQty: 25, newQty: 15, unit: 'قطعة', sourceType: 'factory', sourceName: 'المصنع', destinationType: 'branch', destinationName: 'فرع الرياض', status: 'in_transit', referenceId: 'TRF-001', referenceType: 'transfer', createdBy: 'مدير المخزون', createdAt: new Date(now.getTime() - 4 * 3600000).toISOString() },
    { id: 'mov_003', type: 'transfer_out', productId: 'prod_003', productName: 'بسبوسة', productCode: '00562', quantity: 5, previousQty: 15, newQty: 10, unit: 'كيلو', sourceType: 'factory', sourceName: 'المصنع', destinationType: 'branch', destinationName: 'فرع جدة', status: 'delivered', referenceId: 'TRF-002', referenceType: 'transfer', createdBy: 'مدير المخزون', createdAt: new Date(now.getTime() - 8 * 3600000).toISOString() },
    { id: 'mov_004', type: 'production', productId: 'prod_002', productName: 'كيكة الشوكولاتة', productCode: '00561', quantity: 20, previousQty: 5, newQty: 25, unit: 'قطعة', sourceType: 'factory', sourceName: 'الإنتاج', destinationType: 'factory', destinationName: 'المخزون', status: 'confirmed', createdBy: 'فاطمة الحلواني', createdAt: new Date(now.getTime() - 24 * 3600000).toISOString() },
    { id: 'mov_005', type: 'return', productId: 'prod_001', productName: 'شابورة حلوه', productCode: '00560', quantity: 3, previousQty: 103, newQty: 106, unit: 'قطعة', sourceType: 'branch', sourceName: 'فرع الدمام', destinationType: 'factory', destinationName: 'المصنع', status: 'confirmed', referenceId: 'RET-001', referenceType: 'return', createdBy: 'مدير فرع الدمام', createdAt: new Date(now.getTime() - 48 * 3600000).toISOString() },
    { id: 'mov_006', type: 'waste', productId: 'prod_003', productName: 'بسبوسة', productCode: '00562', quantity: 2, previousQty: 17, newQty: 15, unit: 'كيلو', sourceType: 'factory', sourceName: 'المصنع', status: 'confirmed', notes: 'انتهاء صلاحية', createdBy: 'أمين المخزون', createdAt: new Date(now.getTime() - 72 * 3600000).toISOString() },
  ];
};

const generateSampleTransfers = (): TransferRequest[] => {
  const now = new Date();
  return [
    { id: 'trf_001', branchId: 'br_001', branchName: 'فرع الرياض', items: [{ productId: 'prod_002', productName: 'كيكة الشوكولاتة', quantity: 10, unit: 'قطعة' }, { productId: 'prod_001', productName: 'شابورة حلوه', quantity: 30, unit: 'قطعة' }], status: 'in_transit', priority: 'high', requestedAt: new Date(now.getTime() - 5 * 3600000).toISOString(), approvedAt: new Date(now.getTime() - 4 * 3600000).toISOString(), shippedAt: new Date(now.getTime() - 3 * 3600000).toISOString() },
    { id: 'trf_002', branchId: 'br_002', branchName: 'فرع جدة', items: [{ productId: 'prod_003', productName: 'بسبوسة', quantity: 5, unit: 'كيلو' }], status: 'delivered', priority: 'medium', requestedAt: new Date(now.getTime() - 10 * 3600000).toISOString(), approvedAt: new Date(now.getTime() - 9 * 3600000).toISOString(), shippedAt: new Date(now.getTime() - 8 * 3600000).toISOString(), deliveredAt: new Date(now.getTime() - 2 * 3600000).toISOString() },
    { id: 'trf_003', branchId: 'br_003', branchName: 'فرع الدمام', items: [{ productId: 'prod_001', productName: 'شابورة حلوه', quantity: 50, unit: 'قطعة' }, { productId: 'prod_002', productName: 'كيكة الشوكولاتة', quantity: 15, unit: 'قطعة' }], status: 'pending', priority: 'high', requestedAt: new Date(now.getTime() - 1 * 3600000).toISOString() },
  ];
};

const InventoryMovements = () => {
  const { toast } = useToast();
  const [movements, setMovements] = useState<InventoryMovement[]>(generateSampleMovements);
  const [transfers, setTransfers] = useState<TransferRequest[]>(generateSampleTransfers);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [showTransferDialog, setShowTransferDialog] = useState(false);
  const [newTransfer, setNewTransfer] = useState({ branchName: '', productName: '', quantity: '', unit: 'قطعة', priority: 'medium' as TransferRequest['priority'], notes: '' });

  const getTypeLabel = (type: string) => {
    const map: Record<string, { label: string; cls: string; icon: React.ReactNode }> = {
      production: { label: 'إنتاج', cls: 'bg-green-100 text-green-800', icon: <Factory className="w-3 h-3" /> },
      transfer_out: { label: 'تحويل صادر', cls: 'bg-blue-100 text-blue-800', icon: <ArrowUp className="w-3 h-3" /> },
      transfer_in: { label: 'تحويل وارد', cls: 'bg-purple-100 text-purple-800', icon: <ArrowDown className="w-3 h-3" /> },
      sale: { label: 'بيع', cls: 'bg-orange-100 text-orange-800', icon: <Package className="w-3 h-3" /> },
      return: { label: 'مرتجع', cls: 'bg-yellow-100 text-yellow-800', icon: <RefreshCw className="w-3 h-3" /> },
      adjustment: { label: 'تسوية', cls: 'bg-gray-100 text-gray-800', icon: <ArrowUpDown className="w-3 h-3" /> },
      waste: { label: 'هالك', cls: 'bg-red-100 text-red-800', icon: <AlertTriangle className="w-3 h-3" /> },
    };
    return map[type] || { label: type, cls: 'bg-gray-100 text-gray-800', icon: null };
  };

  const getTransferStatusBadge = (status: string) => {
    const map: Record<string, { label: string; cls: string }> = {
      pending: { label: 'قيد الانتظار', cls: 'bg-yellow-100 text-yellow-800' },
      approved: { label: 'معتمد', cls: 'bg-blue-100 text-blue-800' },
      preparing: { label: 'قيد التجهيز', cls: 'bg-purple-100 text-purple-800' },
      in_transit: { label: 'في الطريق', cls: 'bg-orange-100 text-orange-800' },
      delivered: { label: 'تم التسليم', cls: 'bg-green-100 text-green-800' },
      confirmed: { label: 'مؤكد', cls: 'bg-emerald-100 text-emerald-800' },
    };
    return map[status] || { label: status, cls: '' };
  };

  const handleApproveTransfer = (id: string) => {
    setTransfers(prev => prev.map(t => t.id === id ? { ...t, status: 'approved' as const, approvedAt: new Date().toISOString() } : t));
    toast({ title: 'تم اعتماد التحويل' });
  };

  const handleShipTransfer = (id: string) => {
    const transfer = transfers.find(t => t.id === id);
    if (!transfer) return;
    setTransfers(prev => prev.map(t => t.id === id ? { ...t, status: 'in_transit' as const, shippedAt: new Date().toISOString() } : t));
    // Add movement records
    transfer.items.forEach(item => {
      const mov: InventoryMovement = {
        id: `mov_${Date.now()}_${item.productId}`,
        type: 'transfer_out', productId: item.productId, productName: item.productName,
        productCode: '', quantity: item.quantity, previousQty: 0, newQty: 0, unit: item.unit,
        sourceType: 'factory', sourceName: 'المصنع', destinationType: 'branch', destinationName: transfer.branchName,
        referenceId: id, referenceType: 'transfer', status: 'in_transit',
        createdBy: 'مدير المخزون', createdAt: new Date().toISOString(),
      };
      setMovements(prev => [mov, ...prev]);
    });
    toast({ title: 'تم شحن التحويل', description: `إلى ${transfer.branchName}` });
  };

  const handleConfirmDelivery = (id: string) => {
    setTransfers(prev => prev.map(t => t.id === id ? { ...t, status: 'confirmed' as const, confirmedAt: new Date().toISOString() } : t));
    // Update movements
    setMovements(prev => prev.map(m => m.referenceId === id ? { ...m, status: 'confirmed' as const } : m));
    toast({ title: 'تم تأكيد الاستلام', description: 'تم تحديث المخزون تلقائياً' });
  };

  const handleCreateTransfer = () => {
    if (!newTransfer.branchName || !newTransfer.productName || !newTransfer.quantity) {
      toast({ title: 'خطأ', description: 'يرجى ملء جميع الحقول', variant: 'destructive' });
      return;
    }
    const tr: TransferRequest = {
      id: `trf_${Date.now()}`, branchId: `br_new`, branchName: newTransfer.branchName,
      items: [{ productId: `prod_new`, productName: newTransfer.productName, quantity: parseInt(newTransfer.quantity), unit: newTransfer.unit }],
      status: 'pending', priority: newTransfer.priority,
      requestedAt: new Date().toISOString(), notes: newTransfer.notes,
    };
    setTransfers(prev => [tr, ...prev]);
    setShowTransferDialog(false);
    setNewTransfer({ branchName: '', productName: '', quantity: '', unit: 'قطعة', priority: 'medium', notes: '' });
    toast({ title: 'تم إنشاء طلب التحويل' });
  };

  const filteredMovements = movements.filter(m => {
    const matchesSearch = m.productName.includes(searchTerm) || m.productCode.includes(searchTerm);
    const matchesType = filterType === 'all' || m.type === filterType;
    return matchesSearch && matchesType;
  });

  const stats = {
    totalMovements: movements.length,
    production: movements.filter(m => m.type === 'production').length,
    transfers: movements.filter(m => m.type === 'transfer_out').length,
    pendingTransfers: transfers.filter(t => t.status === 'pending').length,
    inTransit: transfers.filter(t => t.status === 'in_transit').length,
    awaitingConfirmation: transfers.filter(t => t.status === 'delivered').length,
  };

  return (
    <DashboardLayout title="حركة المخزون" subtitle="تتبع جميع حركات المخزون والتحويلات بين المصنع والفروع">
      <div className="space-y-6">
        {/* الإحصائيات */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          <Card><CardContent className="p-4 text-center">
            <ArrowUpDown className="w-7 h-7 mx-auto mb-1 text-blue-500" />
            <p className="text-xl font-bold">{stats.totalMovements}</p>
            <p className="text-xs text-muted-foreground">إجمالي الحركات</p>
          </CardContent></Card>
          <Card><CardContent className="p-4 text-center">
            <Factory className="w-7 h-7 mx-auto mb-1 text-green-500" />
            <p className="text-xl font-bold text-green-600">{stats.production}</p>
            <p className="text-xs text-muted-foreground">إنتاج</p>
          </CardContent></Card>
          <Card><CardContent className="p-4 text-center">
            <Truck className="w-7 h-7 mx-auto mb-1 text-blue-500" />
            <p className="text-xl font-bold text-blue-600">{stats.transfers}</p>
            <p className="text-xs text-muted-foreground">تحويلات</p>
          </CardContent></Card>
          <Card><CardContent className="p-4 text-center">
            <Clock className="w-7 h-7 mx-auto mb-1 text-yellow-500" />
            <p className="text-xl font-bold text-yellow-600">{stats.pendingTransfers}</p>
            <p className="text-xs text-muted-foreground">بانتظار الاعتماد</p>
          </CardContent></Card>
          <Card><CardContent className="p-4 text-center">
            <Truck className="w-7 h-7 mx-auto mb-1 text-orange-500" />
            <p className="text-xl font-bold text-orange-600">{stats.inTransit}</p>
            <p className="text-xs text-muted-foreground">في الطريق</p>
          </CardContent></Card>
          <Card><CardContent className="p-4 text-center">
            <AlertTriangle className="w-7 h-7 mx-auto mb-1 text-purple-500" />
            <p className="text-xl font-bold text-purple-600">{stats.awaitingConfirmation}</p>
            <p className="text-xs text-muted-foreground">بانتظار التأكيد</p>
          </CardContent></Card>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button onClick={() => setShowTransferDialog(true)}>
            <Plus className="w-4 h-4 ml-2" />طلب تحويل جديد
          </Button>
        </div>

        <Tabs defaultValue="transfers" className="space-y-4">
          <TabsList>
            <TabsTrigger value="transfers">
              التحويلات
              {stats.pendingTransfers > 0 && <Badge className="mr-2 bg-red-500 text-white text-xs">{stats.pendingTransfers}</Badge>}
            </TabsTrigger>
            <TabsTrigger value="log">سجل الحركات</TabsTrigger>
          </TabsList>

          {/* التحويلات */}
          <TabsContent value="transfers" className="space-y-4">
            {transfers.map(transfer => {
              const statusInfo = getTransferStatusBadge(transfer.status);
              return (
                <Card key={transfer.id}>
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <Truck className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-bold">{transfer.branchName}</h3>
                          <p className="text-sm text-muted-foreground">
                            {transfer.items.length} منتج • {new Date(transfer.requestedAt).toLocaleDateString('ar-SA')}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={transfer.priority === 'high' ? 'bg-red-500 text-white' : transfer.priority === 'medium' ? 'bg-orange-500 text-white' : 'bg-gray-400 text-white'}>
                          {transfer.priority === 'high' ? 'عالي' : transfer.priority === 'medium' ? 'متوسط' : 'منخفض'}
                        </Badge>
                        <Badge className={statusInfo.cls}>{statusInfo.label}</Badge>
                      </div>
                    </div>

                    {/* المنتجات */}
                    <div className="bg-muted/50 rounded-lg p-3 mb-4">
                      {transfer.items.map((item, i) => (
                        <div key={i} className="flex items-center justify-between py-1">
                          <span className="font-medium">{item.productName}</span>
                          <span className="text-sm">{item.quantity} {item.unit}</span>
                        </div>
                      ))}
                    </div>

                    {/* Timeline */}
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                      <span className={transfer.requestedAt ? 'text-green-600 font-medium' : ''}>طلب</span>
                      <ArrowRight className="w-3 h-3" />
                      <span className={transfer.approvedAt ? 'text-green-600 font-medium' : ''}>اعتماد</span>
                      <ArrowRight className="w-3 h-3" />
                      <span className={transfer.shippedAt ? 'text-green-600 font-medium' : ''}>شحن</span>
                      <ArrowRight className="w-3 h-3" />
                      <span className={transfer.deliveredAt ? 'text-green-600 font-medium' : ''}>تسليم</span>
                      <ArrowRight className="w-3 h-3" />
                      <span className={transfer.confirmedAt ? 'text-green-600 font-medium' : ''}>تأكيد</span>
                    </div>

                    {/* الإجراءات */}
                    <div className="flex gap-2">
                      {transfer.status === 'pending' && (
                        <Button size="sm" onClick={() => handleApproveTransfer(transfer.id)}>
                          <CheckCircle className="w-4 h-4 ml-1" />اعتماد
                        </Button>
                      )}
                      {transfer.status === 'approved' && (
                        <Button size="sm" onClick={() => handleShipTransfer(transfer.id)}>
                          <Truck className="w-4 h-4 ml-1" />شحن
                        </Button>
                      )}
                      {transfer.status === 'delivered' && (
                        <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => handleConfirmDelivery(transfer.id)}>
                          <CheckCircle className="w-4 h-4 ml-1" />تأكيد الاستلام
                        </Button>
                      )}
                      {transfer.status === 'in_transit' && (
                        <Button size="sm" variant="outline" onClick={() => {
                          setTransfers(prev => prev.map(t => t.id === transfer.id ? { ...t, status: 'delivered' as const, deliveredAt: new Date().toISOString() } : t));
                          toast({ title: 'تم تحديث حالة التسليم' });
                        }}>
                          <Package className="w-4 h-4 ml-1" />تم التوصيل
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </TabsContent>

          {/* سجل الحركات */}
          <TabsContent value="log" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input placeholder="بحث..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pr-9" />
                  </div>
                  <Select value={filterType} onValueChange={setFilterType}>
                    <SelectTrigger className="w-40"><SelectValue placeholder="النوع" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">جميع الأنواع</SelectItem>
                      <SelectItem value="production">إنتاج</SelectItem>
                      <SelectItem value="transfer_out">تحويل صادر</SelectItem>
                      <SelectItem value="transfer_in">تحويل وارد</SelectItem>
                      <SelectItem value="sale">بيع</SelectItem>
                      <SelectItem value="return">مرتجع</SelectItem>
                      <SelectItem value="waste">هالك</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>التاريخ</TableHead>
                      <TableHead>المنتج</TableHead>
                      <TableHead>نوع الحركة</TableHead>
                      <TableHead>الكمية</TableHead>
                      <TableHead>من</TableHead>
                      <TableHead>إلى</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>بواسطة</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredMovements.map(m => {
                      const typeInfo = getTypeLabel(m.type);
                      return (
                        <TableRow key={m.id}>
                          <TableCell className="text-sm">
                            {new Date(m.createdAt).toLocaleDateString('ar-SA')}
                            <br />
                            <span className="text-xs text-muted-foreground">
                              {new Date(m.createdAt).toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </TableCell>
                          <TableCell className="font-medium">{m.productName}</TableCell>
                          <TableCell>
                            <Badge className={typeInfo.cls}>
                              {typeInfo.icon}
                              <span className="mr-1">{typeInfo.label}</span>
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <span className={m.type === 'production' || m.type === 'return' || m.type === 'transfer_in' ? 'text-green-600 font-bold' : 'text-red-600 font-bold'}>
                              {m.type === 'production' || m.type === 'return' || m.type === 'transfer_in' ? '+' : '-'}{m.quantity} {m.unit}
                            </span>
                          </TableCell>
                          <TableCell>{m.sourceName}</TableCell>
                          <TableCell>{m.destinationName || '-'}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className={m.status === 'confirmed' ? 'border-green-300 text-green-700' : m.status === 'in_transit' ? 'border-orange-300 text-orange-700' : ''}>
                              {m.status === 'confirmed' ? 'مؤكد' : m.status === 'in_transit' ? 'في الطريق' : m.status === 'delivered' ? 'تم التسليم' : 'معلق'}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">{m.createdBy}</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Dialog تحويل جديد */}
      <Dialog open={showTransferDialog} onOpenChange={setShowTransferDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>طلب تحويل جديد</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div><Label>الفرع *</Label>
              <Select value={newTransfer.branchName} onValueChange={v => setNewTransfer({...newTransfer, branchName: v})}>
                <SelectTrigger><SelectValue placeholder="اختر الفرع" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="فرع الرياض">فرع الرياض</SelectItem>
                  <SelectItem value="فرع جدة">فرع جدة</SelectItem>
                  <SelectItem value="فرع الدمام">فرع الدمام</SelectItem>
                  <SelectItem value="فرع مكة">فرع مكة</SelectItem>
                  <SelectItem value="فرع المدينة">فرع المدينة</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div><Label>المنتج *</Label>
              <Select value={newTransfer.productName} onValueChange={v => setNewTransfer({...newTransfer, productName: v})}>
                <SelectTrigger><SelectValue placeholder="اختر المنتج" /></SelectTrigger>
                <SelectContent>
                  {initialFactoryInventory.map(p => (
                    <SelectItem key={p.id} value={p.productName}>{p.productName} (متاح: {p.availableQuantity})</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label>الكمية *</Label><Input type="number" value={newTransfer.quantity} onChange={e => setNewTransfer({...newTransfer, quantity: e.target.value})} /></div>
              <div><Label>الأولوية</Label>
                <Select value={newTransfer.priority} onValueChange={(v: TransferRequest['priority']) => setNewTransfer({...newTransfer, priority: v})}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">منخفض</SelectItem>
                    <SelectItem value="medium">متوسط</SelectItem>
                    <SelectItem value="high">عالي</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div><Label>ملاحظات</Label><Textarea value={newTransfer.notes} onChange={e => setNewTransfer({...newTransfer, notes: e.target.value})} /></div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowTransferDialog(false)}>إلغاء</Button>
            <Button onClick={handleCreateTransfer}>إنشاء التحويل</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default InventoryMovements;
