
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  Building2, 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Eye, 
  Phone, 
  Mail, 
  MapPin,
  User,
  TrendingUp,
  TrendingDown
} from 'lucide-react';
import { aljoudiaStore, type Branch } from '@/store/aljoudiaStore';
import { useForm } from 'react-hook-form';
import { useToast } from '@/hooks/use-toast';

const BranchesAdmin = () => {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingBranch, setEditingBranch] = useState<Branch | null>(null);
  const { toast } = useToast();

  const form = useForm<Omit<Branch, 'id' | 'totalOrders' | 'totalReturns' | 'createdAt' | 'updatedAt'>>({
    defaultValues: {
      name: '',
      location: '',
      manager: '',
      phone: '',
      email: '',
      isActive: true,
    },
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setBranches(aljoudiaStore.getBranches());
  };

  const onSubmit = (data: Omit<Branch, 'id' | 'totalOrders' | 'totalReturns' | 'createdAt' | 'updatedAt'>) => {
    try {
      if (editingBranch) {
        aljoudiaStore.updateBranch(editingBranch.id, data);
        toast({
          title: "تم التحديث بنجاح",
          description: "تم تحديث بيانات الفرع بنجاح"
        });
      } else {
        aljoudiaStore.addBranch(data);
        
        // Create user account for the branch
        aljoudiaStore.addUser({
          name: data.manager,
          email: data.email,
          password: '123456', // Default password
          role: 'branch',
          branchId: aljoudiaStore.getBranches().slice(-1)[0]?.id,
          isActive: true,
        });

        toast({
          title: "تم الإضافة بنجاح",
          description: "تم إضافة الفرع وإنشاء حساب المدير بنجاح"
        });
      }

      resetForm();
      loadData();
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء حفظ البيانات",
        variant: "destructive"
      });
    }
  };

  const resetForm = () => {
    form.reset();
    setEditingBranch(null);
    setIsDialogOpen(false);
  };

  const handleEdit = (branch: Branch) => {
    setEditingBranch(branch);
    form.reset({
      name: branch.name,
      location: branch.location,
      manager: branch.manager,
      phone: branch.phone,
      email: branch.email,
      isActive: branch.isActive,
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (branchId: string) => {
    if (confirm('هل أنت متأكد من حذف هذا الفرع؟ سيتم حذف جميع البيانات المرتبطة به.')) {
      try {
        aljoudiaStore.deleteBranch(branchId);
        
        // Delete related user accounts
        const users = aljoudiaStore.getUsers().filter(u => u.branchId === branchId);
        users.forEach(user => aljoudiaStore.deleteUser(user.id));

        loadData();
        toast({
          title: "تم الحذف بنجاح",
          description: "تم حذف الفرع وجميع البيانات المرتبطة به بنجاح"
        });
      } catch (error) {
        toast({
          title: "خطأ",
          description: "حدث خطأ أثناء حذف الفرع",
          variant: "destructive"
        });
      }
    }
  };

  const getStatusBadge = (isActive: boolean) => {
    return isActive 
      ? { label: 'نشط', className: 'bg-green-100 text-green-800' }
      : { label: 'غير نشط', className: 'bg-gray-100 text-gray-800' };
  };

  const filteredBranches = branches.filter(branch =>
    branch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    branch.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    branch.manager.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getBranchStats = () => {
    return {
      totalBranches: branches.length,
      activeBranches: branches.filter(b => b.isActive).length,
      totalOrders: branches.reduce((sum, b) => sum + b.totalOrders, 0),
      totalReturns: branches.reduce((sum, b) => sum + b.totalReturns, 0),
    };
  };

  const stats = getBranchStats();

  return (
    <DashboardLayout title="إدارة الفروع" subtitle="إدارة جميع فروع الشركة ومديريها">
      <div className="space-y-6">
        {/* الإحصائيات السريعة */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي الفروع</p>
                  <p className="text-2xl font-bold text-emerald-600">{stats.totalBranches}</p>
                </div>
                <Building2 className="w-8 h-8 text-emerald-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">الفروع النشطة</p>
                  <p className="text-2xl font-bold text-green-600">{stats.activeBranches}</p>
                </div>
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي الطلبات</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.totalOrders}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي المرتجعات</p>
                  <p className="text-2xl font-bold text-orange-600">{stats.totalReturns}</p>
                </div>
                <TrendingDown className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* البحث والإضافة */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="البحث في الفروع..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pr-10"
                  />
                </div>
              </div>

              {/* Dialog for adding/editing branches */}
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    <Plus className="w-4 h-4 ml-2" />
                    إضافة فرع جديد
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>
                      {editingBranch ? 'تعديل الفرع' : 'إضافة فرع جديد'}
                    </DialogTitle>
                  </DialogHeader>
                  
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>اسم الفرع</FormLabel>
                            <FormControl>
                              <Input placeholder="مثال: فرع الرياض الرئيسي" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="location"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>الموقع</FormLabel>
                            <FormControl>
                              <Input placeholder="العنوان التفصيلي للفرع" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="manager"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>اسم المدير</FormLabel>
                            <FormControl>
                              <Input placeholder="اسم مدير الفرع" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>رقم الهاتف</FormLabel>
                            <FormControl>
                              <Input placeholder="05xxxxxxxx" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>البريد الإلكتروني</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="branch@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="flex gap-2 pt-4">
                        <Button type="submit" className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                          {editingBranch ? 'تحديث' : 'إضافة'}
                        </Button>
                        <Button type="button" variant="outline" onClick={resetForm}>
                          إلغاء
                        </Button>
                      </div>
                    </form>
                  </Form>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right">اسم الفرع</TableHead>
                  <TableHead className="text-right">الموقع</TableHead>
                  <TableHead className="text-right">المدير</TableHead>
                  <TableHead className="text-right">التواصل</TableHead>
                  <TableHead className="text-right">إحصائيات</TableHead>
                  <TableHead className="text-right">الحالة</TableHead>
                  <TableHead className="text-right">تاريخ الإنشاء</TableHead>
                  <TableHead className="text-center">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBranches.map((branch) => (
                  <TableRow key={branch.id}>
                    <TableCell className="font-medium">{branch.name}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span className="max-w-xs truncate">{branch.location}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-400" />
                        {branch.manager}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center gap-2">
                          <Phone className="w-3 h-3 text-gray-400" />
                          {branch.phone}
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail className="w-3 h-3 text-gray-400" />
                          {branch.email}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-3 h-3 text-blue-500" />
                          <span>{branch.totalOrders} طلب</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <TrendingDown className="w-3 h-3 text-orange-500" />
                          <span>{branch.totalReturns} مرتجع</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusBadge(branch.isActive).className}>
                        {getStatusBadge(branch.isActive).label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-gray-500">
                      {new Date(branch.createdAt).toLocaleDateString('ar-SA')}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2 justify-center">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(branch)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(branch.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {filteredBranches.length === 0 && (
              <div className="text-center py-12">
                <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد فروع</h3>
                <p className="text-gray-600 mb-4">ابدأ بإضافة فرع جديد لإدارة شبكة الفروع</p>
                <Button onClick={() => setIsDialogOpen(true)} className="bg-emerald-600 hover:bg-emerald-700">
                  <Plus className="w-4 h-4 ml-2" />
                  إضافة فرع جديد
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default BranchesAdmin;
