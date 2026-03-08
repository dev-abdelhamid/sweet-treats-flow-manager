
import React, { useState, useMemo } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { 
  Package, Truck, Building2, CheckCircle, Printer, 
  ClipboardList, MapPin, Phone, Calendar, Box
} from 'lucide-react';
import { useAljoudiaStore, type BranchOrder } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';
import { getProductImage } from '@/utils/productImages';

const PackingShipping = () => {
  const { toast } = useToast();
  const branchOrders = useAljoudiaStore(s => s.branchOrders);
  const branches = useAljoudiaStore(s => s.branches);
  const updateBranchOrderStatus = useAljoudiaStore(s => s.updateBranchOrderStatus);
  const addNotification = useAljoudiaStore(s => s.addNotification);

  const [selectedManifest, setSelectedManifest] = useState<string | null>(null);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  // Only show ready orders
  const readyOrders = useMemo(() => 
    branchOrders.filter(o => o.status === 'ready')
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()),
    [branchOrders]
  );

  // Group by branch
  const groupedByBranch = useMemo(() => {
    const groups: Record<string, BranchOrder[]> = {};
    readyOrders.forEach(order => {
      if (!groups[order.branchId]) groups[order.branchId] = [];
      groups[order.branchId].push(order);
    });
    return groups;
  }, [readyOrders]);

  const handleMarkShipped = (orderId: string) => {
    // In real app, this would change to a "shipped" status; for now mark as delivered pending branch confirm
    const order = branchOrders.find(o => o.id === orderId);
    if (!order) return;
    
    addNotification({
      userId: order.branchId,
      title: 'شحنة في الطريق',
      message: `الطلب ${orderId.slice(0, 8)} تم شحنه - يرجى تأكيد الاستلام`,
      type: 'info',
      isRead: false,
    });
    
    toast({ title: 'تم الشحن', description: `الطلب ${orderId.slice(0, 8)} في الطريق للفرع` });
  };

  const toggleItem = (key: string) => {
    setCheckedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const selectedOrder = selectedManifest ? branchOrders.find(o => o.id === selectedManifest) : null;
  const selectedBranch = selectedOrder ? branches.find(b => b.id === selectedOrder.branchId) : null;

  const totalItems = readyOrders.reduce((sum, o) => sum + o.items.reduce((s, i) => s + i.requestedQuantity, 0), 0);

  return (
    <DashboardLayout title="التعبئة والشحن" subtitle="تجهيز الطلبات الجاهزة وطباعة بوليصات الشحن">
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Package className="w-7 h-7 mx-auto mb-1 text-emerald-600" />
              <p className="text-2xl font-bold text-emerald-800">{readyOrders.length}</p>
              <p className="text-xs text-muted-foreground">طلبات جاهزة</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Building2 className="w-7 h-7 mx-auto mb-1 text-blue-600" />
              <p className="text-2xl font-bold text-blue-800">{Object.keys(groupedByBranch).length}</p>
              <p className="text-xs text-muted-foreground">فروع تنتظر</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Box className="w-7 h-7 mx-auto mb-1 text-orange-600" />
              <p className="text-2xl font-bold text-orange-800">{totalItems}</p>
              <p className="text-xs text-muted-foreground">إجمالي المنتجات</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Truck className="w-7 h-7 mx-auto mb-1 text-purple-600" />
              <p className="text-2xl font-bold text-purple-800">{branchOrders.filter(o => o.status === 'delivered').length}</p>
              <p className="text-xs text-muted-foreground">تم الشحن اليوم</p>
            </CardContent>
          </Card>
        </div>

        {readyOrders.length === 0 ? (
          <Card className="p-12 text-center">
            <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-500 opacity-50" />
            <h3 className="text-lg font-semibold">لا توجد طلبات جاهزة للشحن</h3>
            <p className="text-muted-foreground">جميع الطلبات تم شحنها</p>
          </Card>
        ) : (
          /* Grouped by branch */
          Object.entries(groupedByBranch).map(([branchId, orders]) => {
            const branch = branches.find(b => b.id === branchId);
            const branchTotalItems = orders.reduce((sum, o) => sum + o.items.reduce((s, i) => s + i.requestedQuantity, 0), 0);
            
            return (
              <Card key={branchId} className="border-blue-200">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <Building2 className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <CardTitle className="text-base">{branch?.name || branchId}</CardTitle>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{branch?.location}</span>
                          <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{branch?.phone}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-blue-100 text-blue-800">{orders.length} طلب | {branchTotalItems} منتج</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {orders.map(order => (
                      <div key={order.id} className="border rounded-lg p-3">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-medium text-sm">{order.id.slice(0, 8)}</span>
                            {order.priority === 'high' && <Badge className="bg-red-500 text-white text-xs">عاجل</Badge>}
                            <span className="text-xs text-muted-foreground">
                              <Calendar className="w-3 h-3 inline ml-1" />
                              {new Date(order.createdAt).toLocaleDateString('ar-SA')}
                            </span>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={() => {
                              setSelectedManifest(order.id);
                              setCheckedItems({});
                            }}>
                              <Printer className="w-4 h-4 ml-1" />بوليصة
                            </Button>
                            <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => handleMarkShipped(order.id)}>
                              <Truck className="w-4 h-4 ml-1" />شحن
                            </Button>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                          {order.items.map((item, i) => (
                            <div key={i} className="flex items-center gap-2 p-2 bg-muted/50 rounded text-sm">
                              <img src={getProductImage(item.productId)} alt="" className="w-8 h-8 rounded object-cover" />
                              <div className="flex-1 min-w-0">
                                <p className="font-medium truncate">{item.productName}</p>
                                <p className="text-xs text-muted-foreground">{item.requestedQuantity} وحدة</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}

        {/* Shipping Manifest Dialog */}
        <Dialog open={!!selectedManifest} onOpenChange={() => setSelectedManifest(null)}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <ClipboardList className="w-5 h-5" />
                بوليصة شحن - {selectedOrder?.id.slice(0, 8)}
              </DialogTitle>
            </DialogHeader>
            {selectedOrder && selectedBranch && (
              <div className="space-y-4 print:text-black" id="shipping-manifest">
                <div className="text-center border-b pb-3">
                  <h2 className="text-xl font-bold">حلويات الجودية</h2>
                  <p className="text-sm text-muted-foreground">بوليصة شحن رقم: {selectedOrder.id.slice(0, 8)}</p>
                  <p className="text-sm text-muted-foreground">{new Date().toLocaleDateString('ar-SA')} - {new Date().toLocaleTimeString('ar-SA')}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-medium text-muted-foreground">الفرع:</p>
                    <p className="font-bold">{selectedBranch.name}</p>
                    <p>{selectedBranch.location}</p>
                    <p>{selectedBranch.phone}</p>
                  </div>
                  <div>
                    <p className="font-medium text-muted-foreground">الأولوية:</p>
                    <p className={selectedOrder.priority === 'high' ? 'text-red-600 font-bold' : ''}>
                      {selectedOrder.priority === 'high' ? 'عاجل' : selectedOrder.priority === 'medium' ? 'متوسط' : 'عادي'}
                    </p>
                  </div>
                </div>

                <Separator />

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-8">✓</TableHead>
                      <TableHead>المنتج</TableHead>
                      <TableHead className="text-center">الكمية</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedOrder.items.map((item, i) => {
                      const key = `${selectedOrder.id}-${item.productId}`;
                      return (
                        <TableRow key={i}>
                          <TableCell>
                            <Checkbox checked={checkedItems[key] || false} onCheckedChange={() => toggleItem(key)} />
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <img src={getProductImage(item.productId)} alt="" className="w-6 h-6 rounded object-cover" />
                              <span className="font-medium text-sm">{item.productName}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-center font-bold">{item.requestedQuantity}</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>

                {selectedOrder.notes && (
                  <div className="p-2 bg-yellow-50 rounded text-sm">
                    <strong>ملاحظات:</strong> {selectedOrder.notes}
                  </div>
                )}

                <div className="border-t pt-3 text-sm text-muted-foreground">
                  <p>توقيع المسؤول: _______________</p>
                  <p className="mt-2">توقيع السائق: _______________</p>
                  <p className="mt-2">توقيع المستلم: _______________</p>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button onClick={() => window.print()}>
                <Printer className="w-4 h-4 ml-1" />طباعة البوليصة
              </Button>
              <Button variant="outline" onClick={() => setSelectedManifest(null)}>إغلاق</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default PackingShipping;
