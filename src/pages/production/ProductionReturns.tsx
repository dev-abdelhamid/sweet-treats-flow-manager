
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, RotateCcw, Clock, CheckCircle, XCircle, Eye } from 'lucide-react';
import { aljoudiaStore, type Return, type Branch, type Product } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

const ProductionReturns = () => {
  const [returns, setReturns] = useState<Return[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setReturns(aljoudiaStore.getReturns());
    setBranches(aljoudiaStore.getBranches());
    setProducts(aljoudiaStore.getProducts());
  };

  const handleApproveReturn = (returnId: string) => {
    try {
      aljoudiaStore.updateReturnStatus(returnId, 'approved');
      toast({
        title: "تم الموافقة على الإرجاع",
        description: "تم الموافقة على طلب الإرجاع"
      });
      loadData();
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء الموافقة على الإرجاع",
        variant: "destructive"
      });
    }
  };

  const handleRejectReturn = (returnId: string) => {
    try {
      aljoudiaStore.updateReturnStatus(returnId, 'rejected');
      toast({
        title: "تم رفض الإرجاع",
        description: "تم رفض طلب الإرجاع"
      });
      loadData();
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء رفض الإرجاع",
        variant: "destructive"
      });
    }
  };

  const getBranchName = (branchId: string) => {
    const branch = branches.find(b => b.id === branchId);
    return branch?.name || 'غير محدد';
  };

  const getProductName = (productId: string) => {
    const product = products.find(p => p.id === productId);
    return product?.name || 'غير محدد';
  };

  const getStatusBadge = (status: string) => {
    const statusMap = {
      pending: { label: 'قيد المراجعة', className: 'bg-yellow-100 text-yellow-800', icon: Clock },
      approved: { label: 'موافق عليه', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      rejected: { label: 'مرفوض', className: 'bg-red-100 text-red-800', icon: XCircle }
    };
    return statusMap[status as keyof typeof statusMap] || statusMap.pending;
  };

  const filteredReturns = returns.filter(returnItem =>
    getBranchName(returnItem.branchId).toLowerCase().includes(searchTerm.toLowerCase()) ||
    returnItem.products.some(p => 
      getProductName(p.productId).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const pendingReturns = returns.filter(r => r.status === 'pending');
  const approvedReturns = returns.filter(r => r.status === 'approved');
  const rejectedReturns = returns.filter(r => r.status === 'rejected');

  return (
    <DashboardLayout title="مراجعة المرتجعات" subtitle="مراجعة والموافقة على طلبات الإرجاع">
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">طلبات جديدة</p>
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
              <CardTitle>طلبات الإرجاع</CardTitle>
              <div className="relative">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="البحث في المرتجعات..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pr-10"
                />
              </div>
            </div>
          </CardHeader>
          
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right">الفرع</TableHead>
                  <TableHead className="text-right">المنتجات</TableHead>
                  <TableHead className="text-right">تاريخ الطلب</TableHead>
                  <TableHead className="text-right">الحالة</TableHead>
                  <TableHead className="text-right">الملاحظات</TableHead>
                  <TableHead className="text-center">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredReturns.map((returnItem) => {
                  const status = getStatusBadge(returnItem.status);
                  const StatusIcon = status.icon;
                  
                  return (
                    <TableRow key={returnItem.id}>
                      <TableCell className="font-medium">
                        {getBranchName(returnItem.branchId)}
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          {returnItem.products.map((product, index) => (
                            <div key={index} className="text-sm">
                              {getProductName(product.productId)} - الكمية: {product.quantity}
                            </div>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        {new Date(returnItem.requestDate).toLocaleDateString('ar-SA')}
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
                      <TableCell>
                        <div className="flex gap-2 justify-center">
                          {returnItem.status === 'pending' && (
                            <>
                              <Button
                                size="sm"
                                className="bg-green-600 hover:bg-green-700"
                                onClick={() => handleApproveReturn(returnItem.id)}
                              >
                                موافقة
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="text-red-600 hover:text-red-700"
                                onClick={() => handleRejectReturn(returnItem.id)}
                              >
                                رفض
                              </Button>
                            </>
                          )}
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </div>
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

export default ProductionReturns;
