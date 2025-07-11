import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  RotateCcw, 
  Search, 
  Eye, 
  CheckCircle, 
  XCircle,
  AlertTriangle,
  Package,
  TrendingDown,
  FileText,
  Building2,
  Calendar
} from 'lucide-react';
import { aljoudiaStore, type Return } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

const ReturnsManagement = () => {
  const [returns, setReturns] = useState<Return[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [branchFilter, setBranchFilter] = useState('all');
  const [selectedReturn, setSelectedReturn] = useState<Return | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [reviewNotes, setReviewNotes] = useState('');
  const { toast } = useToast();

  const branches = aljoudiaStore.getBranches();
  const products = aljoudiaStore.getProducts();

  useEffect(() => {
    loadReturns();
  }, []);

  const loadReturns = () => {
    setReturns(aljoudiaStore.getReturns());
  };

  const handleApproveReturn = (returnId: string) => {
    try {
      const returnItem = returns.find(r => r.id === returnId);
      if (!returnItem) return;

      aljoudiaStore.updateReturnStatus(returnId, 'approved');
      aljoudiaStore.addNotification({
        userId: returnItem.branchId,
        title: 'تم اعتماد طلب الإرجاع',
        message: `تم اعتماد طلب الإرجاع ${returnItem.id}`,
        type: 'success',
        isRead: false
      });

      toast({
        title: "تم اعتماد طلب الإرجاع",
        description: "تم إشعار الفرع بالاعتماد"
      });

      loadReturns();
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء اعتماد طلب الإرجاع",
        variant: "destructive"
      });
    }
  };

  const handleRejectReturn = (returnId: string) => {
    try {
      const returnItem = returns.find(r => r.id === returnId);
      if (!returnItem) return;

      aljoudiaStore.updateReturnStatus(returnId, 'rejected');
      aljoudiaStore.addNotification({
        userId: returnItem.branchId,
        title: 'تم رفض طلب الإرجاع',
        message: `تم رفض طلب الإرجاع ${returnItem.id}`,
        type: 'error',
        isRead: false
      });

      toast({
        title: "تم رفض طلب الإرجاع",
        description: "تم إشعار الفرع بالرفض"
      });

      loadReturns();
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء رفض طلب الإرجاع",
        variant: "destructive"
      });
    }
  };

  const handleViewDetails = (returnItem: Return) => {
    setSelectedReturn(returnItem);
    setIsDialogOpen(true);
  };

  const getStatusBadge = (status: string) => {
    const statusMap = {
      pending: { label: 'في الانتظار', className: 'bg-yellow-100 text-yellow-800' },
      approved: { label: 'معتمد', className: 'bg-green-100 text-green-800' },
      rejected: { label: 'مرفوض', className: 'bg-red-100 text-red-800' },
      processing: { label: 'قيد المعالجة', className: 'bg-blue-100 text-blue-800' }
    };
    return statusMap[status as keyof typeof statusMap] || statusMap.pending;
  };

  const getReasonBadge = (reason: string) => {
    const reasonMap = {
      quality: 'مشكلة في الجودة',
      damaged: 'تلف أثناء النقل',
      wrong_item: 'منتج خاطئ',
      expired: 'انتهاء الصلاحية',
      customer_complaint: 'شكوى العميل',
      other: 'أسباب أخرى'
    };
    return reasonMap[reason as keyof typeof reasonMap] || reason;
  };

  const getReturnsByStatus = (status: string) => {
    return returns.filter(r => r.status === status);
  };

  const getTotalValue = (status?: string) => {
    const targetReturns = status ? getReturnsByStatus(status) : returns;
    return targetReturns.reduce((sum, r) => {
      return sum + r.totalAmount;
    }, 0);
  };

  const filteredReturns = returns.filter(returnItem => {
    const branch = branches.find(b => b.id === returnItem.branchId);
    const firstProduct = returnItem.products[0];
    
    const matchesSearch = 
      returnItem.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      branch?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (firstProduct && firstProduct.productName.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = statusFilter === 'all' || returnItem.status === statusFilter;
    const matchesBranch = branchFilter === 'all' || returnItem.branchId === branchFilter;
    
    return matchesSearch && matchesStatus && matchesBranch;
  });

  const stats = [
    {
      title: 'إجمالي المرتجعات',
      value: returns.length,
      subValue: `${getTotalValue()} ر.س`,
      icon: RotateCcw,
      color: 'blue'
    },
    {
      title: 'في الانتظار',
      value: getReturnsByStatus('pending').length,
      subValue: `${getTotalValue('pending')} ر.س`,
      icon: AlertTriangle,
      color: 'yellow'
    },
    {
      title: 'معتمدة',
      value: getReturnsByStatus('approved').length,
      subValue: `${getTotalValue('approved')} ر.س`,
      icon: CheckCircle,
      color: 'green'
    },
    {
      title: 'مرفوضة',
      value: getReturnsByStatus('rejected').length,
      subValue: `${getTotalValue('rejected')} ر.س`,
      icon: XCircle,
      color: 'red'
    }
  ];

  return (
    <DashboardLayout title="إدارة المرتجعات" subtitle="متابعة ومعالجة طلبات الإرجاع من الفروع">
      <div className="space-y-6" dir="rtl">
        {/* الإحصائيات */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">{stat.title}</p>
                      <p className={`text-2xl font-bold text-${stat.color}-600`}>{stat.value}</p>
                      <p className="text-xs text-gray-500">{stat.subValue}</p>
                    </div>
                    <Icon className={`w-8 h-8 text-${stat.color}-600`} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="all">جميع المرتجعات</TabsTrigger>
            <TabsTrigger value="pending">في الانتظار</TabsTrigger>
            <TabsTrigger value="processing">قيد المعالجة</TabsTrigger>
            <TabsTrigger value="approved">معتمدة</TabsTrigger>
            <TabsTrigger value="rejected">مرفوضة</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        placeholder="البحث في المرتجعات..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Select value={branchFilter} onValueChange={setBranchFilter}>
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="جميع الفروع" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">جميع الفروع</SelectItem>
                        {branches.map(branch => (
                          <SelectItem key={branch.id} value={branch.id}>{branch.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="جميع الحالات" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">جميع الحالات</SelectItem>
                        <SelectItem value="pending">في الانتظار</SelectItem>
                        <SelectItem value="processing">قيد المعالجة</SelectItem>
                        <SelectItem value="approved">معتمد</SelectItem>
                        <SelectItem value="rejected">مرفوض</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">رقم المرتجع</TableHead>
                      <TableHead className="text-right">الفرع</TableHead>
                      <TableHead className="text-right">المنتج</TableHead>
                      <TableHead className="text-right">الكمية</TableHead>
                      <TableHead className="text-right">السبب</TableHead>
                      <TableHead className="text-right">التاريخ</TableHead>
                      <TableHead className="text-right">الحالة</TableHead>
                      <TableHead className="text-center">الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredReturns.map((returnItem) => {
                      const branch = branches.find(b => b.id === returnItem.branchId);
                      const firstProduct = returnItem.products[0];
                      
                      return (
                        <TableRow key={returnItem.id}>
                          <TableCell className="font-medium">{returnItem.id}</TableCell>
                          <TableCell>{branch?.name}</TableCell>
                          <TableCell>{firstProduct?.productName || 'غير محدد'}</TableCell>
                          <TableCell>{firstProduct?.quantity || 0}</TableCell>
                          <TableCell>
                            <Badge variant="outline">
                              {getReasonBadge(returnItem.reason)}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {new Date(returnItem.createdAt).toLocaleDateString('ar-SA')}
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusBadge(returnItem.status).className}>
                              {getStatusBadge(returnItem.status).label}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex justify-center gap-1">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleViewDetails(returnItem)}
                              >
                                <Eye className="w-4 h-4" />
                              </Button>
                              
                              {returnItem.status === 'pending' && (
                                <>
                                  <Button
                                    size="sm"
                                    className="bg-green-600 hover:bg-green-700"
                                    onClick={() => handleApproveReturn(returnItem.id)}
                                  >
                                    <CheckCircle className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="text-red-600 hover:text-red-700"
                                    onClick={() => handleRejectReturn(returnItem.id)}
                                  >
                                    <XCircle className="w-4 h-4" />
                                  </Button>
                                </>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>

                {filteredReturns.length === 0 && (
                  <div className="text-center py-12">
                    <RotateCcw className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد مرتجعات</h3>
                    <p className="text-gray-600">لم يتم العثور على مرتجعات تطابق البحث الحالي</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* باقي التبويبات */}
          {['pending', 'processing', 'approved', 'rejected'].map(status => (
            <TabsContent key={status} value={status} className="space-y-4">
              <Card>
                <CardContent className="p-6">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="text-right">رقم المرتجع</TableHead>
                        <TableHead className="text-right">الفرع</TableHead>
                        <TableHead className="text-right">المنتج</TableHead>
                        <TableHead className="text-right">الكمية</TableHead>
                        <TableHead className="text-right">السبب</TableHead>
                        <TableHead className="text-right">التاريخ</TableHead>
                        <TableHead className="text-center">الإجراءات</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {getReturnsByStatus(status).map((returnItem) => {
                        const branch = branches.find(b => b.id === returnItem.branchId);
                        const firstProduct = returnItem.products[0];
                        
                        return (
                          <TableRow key={returnItem.id}>
                            <TableCell className="font-medium">{returnItem.id}</TableCell>
                            <TableCell>{branch?.name}</TableCell>
                            <TableCell>{firstProduct?.productName || 'غير محدد'}</TableCell>
                            <TableCell>{firstProduct?.quantity || 0}</TableCell>
                            <TableCell>
                              <Badge variant="outline">
                                {getReasonBadge(returnItem.reason)}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              {new Date(returnItem.createdAt).toLocaleDateString('ar-SA')}
                            </TableCell>
                            <TableCell>
                              <div className="flex justify-center">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleViewDetails(returnItem)}
                                >
                                  <Eye className="w-4 h-4 ml-1" />
                                  عرض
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
            </TabsContent>
          ))}
        </Tabs>

        {/* نافذة تفاصيل المرتجع */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-2xl" dir="rtl">
            <DialogHeader>
              <DialogTitle>تفاصيل المرتجع</DialogTitle>
            </DialogHeader>
            
            {selectedReturn && (
              <div className="space-y-6">
                {/* معلومات أساسية */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">رقم المرتجع:</label>
                    <p className="text-lg font-semibold">{selectedReturn.id}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">الحالة:</label>
                    <Badge className={getStatusBadge(selectedReturn.status).className}>
                      {getStatusBadge(selectedReturn.status).label}
                    </Badge>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">الفرع:</label>
                    <p>{branches.find(b => b.id === selectedReturn.branchId)?.name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">التاريخ:</label>
                    <p>{new Date(selectedReturn.createdAt).toLocaleDateString('ar-SA')}</p>
                  </div>
                </div>

                {/* المنتجات */}
                <div>
                  <label className="text-sm font-medium text-gray-700">المنتجات:</label>
                  <div className="mt-2 space-y-2">
                    {selectedReturn.products.map((product, index) => (
                      <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span>{product.productName}</span>
                        <span>الكمية: {product.quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* السبب والملاحظات */}
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">سبب الإرجاع:</label>
                    <Badge variant="outline" className="mt-1">
                      {getReasonBadge(selectedReturn.reason)}
                    </Badge>
                  </div>
                  
                  {selectedReturn.notes && (
                    <div>
                      <label className="text-sm font-medium text-gray-700">ملاحظات الفرع:</label>
                      <p className="mt-1 p-3 bg-gray-50 rounded-lg">{selectedReturn.notes}</p>
                    </div>
                  )}
                </div>

                {/* إجراءات */}
                {selectedReturn.status === 'pending' && (
                  <div className="flex gap-4 pt-4 border-t">
                    <Button
                      className="flex-1 bg-green-600 hover:bg-green-700"
                      onClick={() => {
                        handleApproveReturn(selectedReturn.id);
                        setIsDialogOpen(false);
                      }}
                    >
                      <CheckCircle className="w-4 h-4 ml-2" />
                      اعتماد المرتجع
                    </Button>
                    <Button
                      className="flex-1"
                      variant="outline"
                      onClick={() => {
                        handleRejectReturn(selectedReturn.id);
                        setIsDialogOpen(false);
                      }}
                    >
                      <XCircle className="w-4 h-4 ml-2" />
                      رفض المرتجع
                    </Button>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default ReturnsManagement;
