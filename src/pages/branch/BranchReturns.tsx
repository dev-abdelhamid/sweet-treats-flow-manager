
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { RotateCcw, Plus, Search, Clock, CheckCircle, XCircle } from 'lucide-react';
import { aljoudiaStore, type Return, type Product } from '@/store/aljoudiaStore';
import { useForm } from 'react-hook-form';
import { useToast } from '@/hooks/use-toast';

const BranchReturns = () => {
  const [returns, setReturns] = useState<Return[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

  const form = useForm<{
    products: { productId: string; quantity: number; reason: string }[];
    notes?: string;
  }>({
    defaultValues: {
      products: [{ productId: '', quantity: 1, reason: '' }],
      notes: '',
    },
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const allReturns = aljoudiaStore.getReturns();
    setReturns(allReturns.filter(r => r.branchId === currentUser.branchId));
    setProducts(aljoudiaStore.getProducts());
  };

  const onSubmit = (data: any) => {
    try {
      aljoudiaStore.addReturn({
        branchId: currentUser.branchId,
        products: data.products,
        status: 'pending',
        requestDate: new Date().toISOString(),
        notes: data.notes,
      });

      toast({
        title: "تم إرسال طلب الإرجاع",
        description: "تم إرسال طلب الإرجاع بنجاح وسيتم مراجعته"
      });

      form.reset();
      setIsDialogOpen(false);
      loadData();
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء إرسال طلب الإرجاع",
        variant: "destructive"
      });
    }
  };

  const getStatusBadge = (status: string) => {
    const statusMap = {
      pending: { label: 'قيد المراجعة', className: 'bg-yellow-100 text-yellow-800', icon: Clock },
      approved: { label: 'موافق عليه', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      rejected: { label: 'مرفوض', className: 'bg-red-100 text-red-800', icon: XCircle }
    };
    return statusMap[status as keyof typeof statusMap] || statusMap.pending;
  };

  const getProductName = (productId: string) => {
    const product = products.find(p => p.id === productId);
    return product?.name || 'غير محدد';
  };

  const filteredReturns = returns.filter(returnItem =>
    returnItem.products.some(p => 
      getProductName(p.productId).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <DashboardLayout title="إرجاع المنتجات" subtitle="إدارة طلبات إرجاع المنتجات">
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">طلبات الإرجاع</p>
                  <p className="text-2xl font-bold text-orange-600">{returns.length}</p>
                </div>
                <RotateCcw className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">قيد المراجعة</p>
                  <p className="text-2xl font-bold text-yellow-600">
                    {returns.filter(r => r.status === 'pending').length}
                  </p>
                </div>
                <Clock className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">تم الموافقة</p>
                  <p className="text-2xl font-bold text-green-600">
                    {returns.filter(r => r.status === 'approved').length}
                  </p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>طلبات الإرجاع</CardTitle>
              <div className="flex gap-4">
                <div className="relative">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="البحث في طلبات الإرجاع..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pr-10"
                  />
                </div>
                
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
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
                    
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                          control={form.control}
                          name="products.0.productId"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>المنتج</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="اختر المنتج" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {products.map((product) => (
                                    <SelectItem key={product.id} value={product.id}>
                                      {product.name}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="products.0.quantity"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>الكمية</FormLabel>
                              <FormControl>
                                <Input 
                                  type="number" 
                                  placeholder="1" 
                                  {...field}
                                  onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="products.0.reason"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>سبب الإرجاع</FormLabel>
                              <FormControl>
                                <Input placeholder="اذكر سبب الإرجاع" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="notes"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>ملاحظات إضافية</FormLabel>
                              <FormControl>
                                <Textarea 
                                  placeholder="أي ملاحظات إضافية..."
                                  rows={3}
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <div className="flex gap-2 pt-4">
                          <Button type="submit" className="flex-1 bg-orange-600 hover:bg-orange-700">
                            إرسال طلب الإرجاع
                          </Button>
                          <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                            إلغاء
                          </Button>
                        </div>
                      </form>
                    </Form>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </CardHeader>
          
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right">المنتجات</TableHead>
                  <TableHead className="text-right">تاريخ الطلب</TableHead>
                  <TableHead className="text-right">الحالة</TableHead>
                  <TableHead className="text-right">الملاحظات</TableHead>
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
