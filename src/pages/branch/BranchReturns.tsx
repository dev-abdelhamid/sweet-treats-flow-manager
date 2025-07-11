
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Plus, RotateCcw, Clock, CheckCircle, XCircle } from 'lucide-react';
import { aljoudiaStore, type Return, type Product } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

const BranchReturns = () => {
  const [returns, setReturns] = useState<Return[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newReturn, setNewReturn] = useState({
    productId: '',
    quantity: 1,
    reason: '',
    notes: ''
  });
  const { toast } = useToast();

  // Get current user from localStorage
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    // Filter returns for current branch
    const allReturns = aljoudiaStore.getReturns();
    const branchReturns = allReturns.filter(ret => ret.branchId === currentUser.branchId);
    setReturns(branchReturns);
    setProducts(aljoudiaStore.getProducts());
  };

  const handleAddReturn = () => {
    if (!newReturn.productId || !newReturn.reason) {
      toast({
        title: "خطأ",
        description: "يرجى ملء جميع الحقول المطلوبة",
        variant: "destructive"
      });
      return;
    }

    const product = products.find(p => p.id === newReturn.productId);
    if (!product) return;

    const returnData = {
      branchId: currentUser.branchId || '',
      branchName: 'فرع الرياض الرئيسي', // This should come from branch data
      products: [{
        productId: newReturn.productId,
        productName: product.name,
        quantity: newReturn.quantity,
        price: product.price,
        totalPrice: product.price * newReturn.quantity
      }],
      totalAmount: product.price * newReturn.quantity,
      reason: newReturn.reason,
      status: 'pending' as const,
      notes: newReturn.notes
    };

    try {
      aljoudiaStore.addReturn(returnData);
      toast({
        title: "تم إرسال طلب الإرجاع",
        description: "سيتم مراجعة طلبك من قبل إدارة الإنتاج"
      });
      
      setNewReturn({
        productId: '',
        quantity: 1,
        reason: '',
        notes: ''
      });
      setShowAddDialog(false);
      loadData();
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء إرسال طلب الإرجاع",
        variant: "destructive"
      });
    }
  };

  const getProductName = (productId: string) => {
    const product = products.find(p => p.id === productId);
    return product?.name || 'غير محدد';
  };

  const getStatusBadge = (status: string) => {
    const statusMap = {
      pending: { label: 'قيد المراجعة', className: 'bg-yellow-100 text-yellow-800', icon: Clock },
      approved: { label: 'موافق عليه', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      rejected: { label: 'مرفوض', className: 'bg-red-100 text-red-800', icon: XCircle },
      processed: { label: 'تم المعالجة', className: 'bg-blue-100 text-blue-800', icon: CheckCircle }
    };
    return statusMap[status as keyof typeof statusMap] || statusMap.pending;
  };

  const filteredReturns = returns.filter(returnItem =>
    returnItem.products.some(p => 
      getProductName(p.productId).toLowerCase().includes(searchTerm.toLowerCase())
    ) || returnItem.reason.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const pendingReturns = returns.filter(r => r.status === 'pending');
  const approvedReturns = returns.filter(r => r.status === 'approved');
  const rejectedReturns = returns.filter(r => r.status === 'rejected');

  return (
    <DashboardLayout title="إدارة المرتجعات" subtitle="تسجيل ومتابعة طلبات الإرجاع">
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">طلبات قيد المراجعة</p>
                  <p className="text-2xl font-bold text-yellow-600">{pendingReturns.length}</p>
                </div>
                <Clock className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">موافق عليها</p>
                  <p className="text-2xl font-bold text-green-600">{approvedReturns.length}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">مرفوضة</p>
                  <p className="text-2xl font-bold text-red-600">{rejectedReturns.length}</p>
                </div>
                <XCircle className="w-8 h-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي المرتجعات</p>
                  <p className="text-2xl font-bold text-orange-600">{returns.length}</p>
                </div>
                <RotateCcw className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>سجل المرتجعات</CardTitle>
              <div className="flex gap-4">
                <div className="relative">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="البحث في المرتجعات..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pr-10"
                  />
                </div>
                <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
                  <DialogTrigger asChild>
                    <Button className="bg-orange-600 hover:bg-orange-700">
                      <Plus className="w-4 h-4 ml-2" />
                      طلب إرجاع جديد
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>طلب إرجاع جديد</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium">المنتج</label>
                        <Select
                          value={newReturn.productId}
                          onValueChange={(value) => setNewReturn({...newReturn, productId: value})}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="اختر المنتج" />
                          </SelectTrigger>
                          <SelectContent>
                            {products.map(product => (
                              <SelectItem key={product.id} value={product.id}>
                                {product.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <label className="text-sm font-medium">الكمية</label>
                        <Input
                          type="number"
                          min="1"
                          value={newReturn.quantity}
                          onChange={(e) => setNewReturn({...newReturn, quantity: parseInt(e.target.value) || 1})}
                        />
                      </div>
                      
                      <div>
                        <label className="text-sm font-medium">سبب الإرجاع</label>
                        <Select
                          value={newReturn.reason}
                          onValueChange={(value) => setNewReturn({...newReturn, reason: value})}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="اختر السبب" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="تالف">منتج تالف</SelectItem>
                            <SelectItem value="منتهي الصلاحية">منتهي الصلاحية</SelectItem>
                            <SelectItem value="غير مطابق للمواصفات">غير مطابق للمواصفات</SelectItem>
                            <SelectItem value="زيادة في الكمية">زيادة في الكمية</SelectItem>
                            <SelectItem value="أخرى">أخرى</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <label className="text-sm font-medium">ملاحظات إضافية</label>
                        <Textarea
                          value={newReturn.notes}
                          onChange={(e) => setNewReturn({...newReturn, notes: e.target.value})}
                          placeholder="أدخل أي ملاحظات إضافية..."
                        />
                      </div>
                      
                      <div className="flex gap-2">
                        <Button onClick={handleAddReturn} className="flex-1">
                          إرسال الطلب
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => setShowAddDialog(false)}
                          className="flex-1"
                        >
                          إلغاء
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </CardHeader>
          
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right">المنتج</TableHead>
                  <TableHead className="text-right">الكمية</TableHead>
                  <TableHead className="text-right">السبب</TableHead>
                  <TableHead className="text-right">تاريخ الطلب</TableHead>
                  <TableHead className="text-right">الحالة</TableHead>
                  <TableHead className="text-right">ملاحظات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredReturns.map((returnItem) => {
                  const status = getStatusBadge(returnItem.status);
                  const StatusIcon = status.icon;
                  
                  return (
                    <TableRow key={returnItem.id}>
                      <TableCell>
                        <div className="space-y-1">
                          {returnItem.products.map((product, index) => (
                            <div key={index} className="font-medium">
                              {getProductName(product.productId)}
                            </div>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        {returnItem.products.reduce((sum, p) => sum + p.quantity, 0)}
                      </TableCell>
                      <TableCell>{returnItem.reason}</TableCell>
                      <TableCell>
                        {new Date(returnItem.createdAt).toLocaleDateString('ar-SA')}
                      </TableCell>
                      <TableCell>
                        <Badge className={status.className}>
                          <StatusIcon className="w-3 h-3 ml-1" />
                          {status.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="max-w-xs truncate">
                        {returnItem.notes || '-'}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default BranchReturns;
