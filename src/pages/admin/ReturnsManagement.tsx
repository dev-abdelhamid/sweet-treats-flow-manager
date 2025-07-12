
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { 
  RotateCcw, 
  Search, 
  Filter, 
  Eye, 
  CheckCircle, 
  XCircle, 
  Clock,
  TrendingDown,
  AlertTriangle,
  Package
} from 'lucide-react';
import { aljoudiaStore, type Return } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

const ReturnsManagement = () => {
  const [returns, setReturns] = useState<Return[]>([]);
  const [branches, setBranches] = useState<any[]>([]);
  const [selectedReturn, setSelectedReturn] = useState<Return | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [approvalNotes, setApprovalNotes] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setReturns(aljoudiaStore.getReturns());
    setBranches(aljoudiaStore.getBranches());
  };

  const handleApproveReturn = (returnId: string) => {
    try {
      aljoudiaStore.updateReturnStatus(returnId, 'approved');
      if (approvalNotes) {
        aljoudiaStore.updateReturn(returnId, { notes: approvalNotes });
      }
      
      // Add notification
      const returnItem = returns.find(r => r.id === returnId);
      if (returnItem) {
        aljoudiaStore.addNotification({
          userId: 'branch-' + returnItem.branchId,
          title: 'تم اعتماد المرتجع',
          message: `تم اعتماد طلب المرتجع ${returnId}`,
          type: 'success',
          isRead: false,
        });
      }

      loadData();
      setIsDialogOpen(false);
      setApprovalNotes('');
      toast({
        title: "تم الاعتماد بنجاح",
        description: "تم اعتماد طلب المرتجع بنجاح"
      });
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء اعتماد المرتجع",
        variant: "destructive"
      });
    }
  };

  const handleRejectReturn = (returnId: string) => {
    try {
      aljoudiaStore.updateReturnStatus(returnId, 'rejected');
      if (approvalNotes) {
        aljoudiaStore.updateReturn(returnId, { notes: approvalNotes });
      }

      // Add notification
      const returnItem = returns.find(r => r.id === returnId);
      if (returnItem) {
        aljoudiaStore.addNotification({
          userId: 'branch-' + returnItem.branchId,
          title: 'تم رفض المرتجع',
          message: `تم رفض طلب المرتجع ${returnId}`,
          type: 'error',
          isRead: false,
        });
      }

      loadData();
      setIsDialogOpen(false);
      setApprovalNotes('');
      toast({
        title: "تم الرفض",
        description: "تم رفض طلب المرتجع"
      });
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء رفض المرتجع",
        variant: "destructive"
      });
    }
  };

  const handleProcessReturn = (returnId: string) => {
    try {
      aljoudiaStore.updateReturnStatus(returnId, 'processed');
      loadData();
      toast({
        title: "تم المعالجة",
        description: "تم معالجة المرتجع بنجاح"
      });
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء معالجة المرتجع",
        variant: "destructive"
      });
    }
  };

  const getStatusBadge = (status: string) => {
    const statusMap = {
      pending: { label: 'في الانتظار', className: 'bg-yellow-100 text-yellow-800' },
      approved: { label: 'معتمد', className: 'bg-blue-100 text-blue-800' },
      processed: { label: 'قيد المعالجة', className: 'bg-purple-100 text-purple-800' },
      completed: { label: 'مكتمل', className: 'bg-green-100 text-green-800' },
      rejected: { label: 'مرفوض', className: 'bg-red-100 text-red-800' }
    };
    return statusMap[status as keyof typeof statusMap] || statusMap.pending;
  };

  const filteredReturns = returns.filter(returnItem => {
    const matchesSearch = 
      returnItem.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      returnItem.branchName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      returnItem.reason.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || returnItem.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getReturnsByStatus = (status: string) => {
    return returns.filter(returnItem => returnItem.status === status);
  };

  const getReturnsStats = () => {
    const totalReturns = returns.length;
    const pendingReturns = returns.filter(r => r.status === 'pending').length;
    const approvedReturns = returns.filter(r => r.status === 'approved').length;
    const processedReturns = returns.filter(r => r.status === 'processed').length;
    const completedReturns = returns.filter(r => r.status === 'completed').length;
    
    return { totalReturns, pendingReturns, approvedReturns, processedReturns, completedReturns };
  };

  const stats = getReturnsStats();

  return (
    <DashboardLayout title="إدارة المرتجعات" subtitle="متابعة ومعالجة طلبات المرتجعات من الفروع">
      <div className="space-y-6">
        {/* الإحصائيات السريعة */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي المرتجعات</p>
                  <p className="text-2xl font-bold text-emerald-600">{stats.totalReturns}</p>
                </div>
                <RotateCcw className="w-8 h-8 text-emerald-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">في الانتظار</p>
                  <p className="text-2xl font-bold text-yellow-600">{stats.pendingReturns}</p>
                </div>
                <Clock className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">معتمدة</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.approvedReturns}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">قيد المعالجة</p>
                  <p className="text-2xl font-bold text-purple-600">{stats.processedReturns}</p>
                </div>
                <Package className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">مكتملة</p>
                  <p className="text-2xl font-bold text-green-600">{stats.completedReturns}</p>
                </div>
                <TrendingDown className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="all">جميع المرتجعات</TabsTrigger>
            <TabsTrigger value="pending">في الانتظار</TabsTrigger>
            <TabsTrigger value="approved">معتمدة</TabsTrigger>
            <TabsTrigger value="processed">قيد المعالجة</TabsTrigger>
            <TabsTrigger value="completed">مكتملة</TabsTrigger>
            <TabsTrigger value="rejected">مرفوضة</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between gap-4">
                  <div className="flex-1">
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
                  
                  <div className="flex gap-2">
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="all">جميع الحالات</option>
                      <option value="pending">في الانتظار</option>
                      <option value="approved">معتمد</option>
                      <option value="processed">قيد المعالجة</option>
                      <option value="completed">مكتمل</option>
                      <option value="rejected">مرفوض</option>
                    </select>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">رقم المرتجع</TableHead>
                      <TableHead className="text-right">الفرع</TableHead>
                      <TableHead className="text-right">المنتجات</TableHead>
                      <TableHead className="text-right">السبب</TableHead>
                      <TableHead className="text-right">الحالة</TableHead>
                      <TableHead className="text-right">تاريخ الطلب</TableHead>
                      <TableHead className="text-center">الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredReturns.map((returnItem) => (
                      <TableRow key={returnItem.id}>
                        <TableCell className="font-medium">{returnItem.id}</TableCell>
                        <TableCell>{returnItem.branchName}</TableCell>
                        <TableCell>
                          <div className="max-w-xs">
                            {returnItem.products.map((product, index) => (
                              <div key={index} className="text-sm">
                                {product.productName} (الكمية: {product.quantity})
                              </div>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell className="max-w-xs truncate">{returnItem.reason}</TableCell>
                        <TableCell>
                          <Badge className={getStatusBadge(returnItem.status).className}>
                            {getStatusBadge(returnItem.status).label}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-gray-500">
                          {new Date(returnItem.createdAt).toLocaleDateString('ar-SA')}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2 justify-center">
                            <Dialog open={isDialogOpen && selectedReturn?.id === returnItem.id} 
                                    onOpenChange={(open) => {
                                      setIsDialogOpen(open);
                                      if (open) setSelectedReturn(returnItem);
                                    }}>
                              <DialogTrigger asChild>
                                <Button variant="outline" size="sm">
                                  <Eye className="w-4 h-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-2xl">
                                <DialogHeader>
                                  <DialogTitle>تفاصيل المرتجع {returnItem.id}</DialogTitle>
                                </DialogHeader>
                                
                                <div className="space-y-4">
                                  <div className="grid grid-cols-2 gap-4">
                                    <div>
                                      <label className="text-sm font-medium text-gray-700">الفرع</label>
                                      <p className="text-sm text-gray-900">{returnItem.branchName}</p>
                                    </div>
                                    <div>
                                      <label className="text-sm font-medium text-gray-700">تاريخ الطلب</label>
                                      <p className="text-sm text-gray-900">
                                        {new Date(returnItem.createdAt).toLocaleDateString('ar-SA')}
                                      </p>
                                    </div>
                                  </div>

                                  <div>
                                    <label className="text-sm font-medium text-gray-700">المنتجات المرتجعة</label>
                                    <div className="mt-2 space-y-2">
                                      {returnItem.products.map((product, index) => (
                                        <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                          <span>{product.productName}</span>
                                          <div className="text-sm text-gray-600">
                                            <span>الكمية: {product.quantity}</span>
                                            <span className="mx-2">|</span>
                                            <span>السبب: {product.reason}</span>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  </div>

                                  <div>
                                    <label className="text-sm font-medium text-gray-700">سبب الإرجاع</label>
                                    <p className="text-sm text-gray-900 mt-1">{returnItem.reason}</p>
                                  </div>

                                  {returnItem.notes && (
                                    <div>
                                      <label className="text-sm font-medium text-gray-700">ملاحظات</label>
                                      <p className="text-sm text-gray-900 mt-1">{returnItem.notes}</p>
                                    </div>
                                  )}

                                  {returnItem.status === 'pending' && (
                                    <div>
                                      <label className="text-sm font-medium text-gray-700 block mb-2">
                                        ملاحظات الاعتماد/الرفض
                                      </label>
                                      <Textarea
                                        value={approvalNotes}
                                        onChange={(e) => setApprovalNotes(e.target.value)}
                                        placeholder="أضف ملاحظات (اختياري)"
                                        rows={3}
                                      />
                                    </div>
                                  )}

                                  <div className="flex gap-2 pt-4 border-t">
                                    {returnItem.status === 'pending' && (
                                      <>
                                        <Button
                                          onClick={() => handleApproveReturn(returnItem.id)}
                                          className="bg-green-600 hover:bg-green-700 flex-1"
                                        >
                                          <CheckCircle className="w-4 h-4 ml-2" />
                                          اعتماد المرتجع
                                        </Button>
                                        <Button
                                          onClick={() => handleRejectReturn(returnItem.id)}
                                          variant="destructive"
                                          className="flex-1"
                                        >
                                          <XCircle className="w-4 h-4 ml-2" />
                                          رفض المرتجع
                                        </Button>
                                      </>
                                    )}
                                    
                                    {returnItem.status === 'approved' && (
                                      <Button
                                        onClick={() => handleProcessReturn(returnItem.id)}
                                        className="bg-purple-600 hover:bg-purple-700 flex-1"
                                      >
                                        <Package className="w-4 h-4 ml-2" />
                                        بدء المعالجة
                                      </Button>
                                    )}
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                {filteredReturns.length === 0 && (
                  <div className="text-center py-12">
                    <RotateCcw className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد مرتجعات</h3>
                    <p className="text-gray-600">لم يتم العثور على مرتجعات تطابق البحث المحدد</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* باقي التبويبات */}
          {['pending', 'approved', 'processed', 'completed', 'rejected'].map(status => (
            <TabsContent key={status} value={status} className="space-y-4">
              <Card>
                <CardContent className="p-6">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="text-right">رقم المرتجع</TableHead>
                        <TableHead className="text-right">الفرع</TableHead>
                        <TableHead className="text-right">المنتجات</TableHead>
                        <TableHead className="text-right">السبب</TableHead>
                        <TableHead className="text-right">تاريخ الطلب</TableHead>
                        <TableHead className="text-center">الإجراءات</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {getReturnsByStatus(status).map((returnItem) => (
                        <TableRow key={returnItem.id}>
                          <TableCell className="font-medium">{returnItem.id}</TableCell>
                          <TableCell>{returnItem.branchName}</TableCell>
                          <TableCell>
                            <div className="max-w-xs">
                              {returnItem.products.map((product, index) => (
                                <div key={index} className="text-sm">
                                  {product.productName} (الكمية: {product.quantity})
                                </div>
                              ))}
                            </div>
                          </TableCell>
                          <TableCell className="max-w-xs truncate">{returnItem.reason}</TableCell>
                          <TableCell className="text-gray-500">
                            {new Date(returnItem.createdAt).toLocaleDateString('ar-SA')}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2 justify-center">
                              <Button variant="outline" size="sm">
                                <Eye className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default ReturnsManagement;
