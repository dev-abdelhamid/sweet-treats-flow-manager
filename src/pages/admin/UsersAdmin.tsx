
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Users, Plus, Search, Edit, Trash2, Eye, Mail, User, Shield } from 'lucide-react';
import { aljoudiaStore, type User as UserType, type Branch } from '@/store/aljoudiaStore';
import { useForm } from 'react-hook-form';
import { useToast } from '@/hooks/use-toast';

const UsersAdmin = () => {
  const [users, setUsers] = useState<UserType[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserType | null>(null);
  const { toast } = useToast();

  const form = useForm<Omit<UserType, 'id' | 'createdAt' | 'updatedAt'>>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      role: 'branch_manager',
      isActive: true,
    },
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setUsers(aljoudiaStore.getUsers());
    setBranches(aljoudiaStore.getBranches());
  };

  const onSubmit = (data: Omit<UserType, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      if (editingUser) {
        aljoudiaStore.updateUser(editingUser.id, data);
        toast({
          title: "تم التحديث بنجاح",
          description: "تم تحديث بيانات المستخدم بنجاح"
        });
      } else {
        aljoudiaStore.addUser(data);
        toast({
          title: "تم الإضافة بنجاح",
          description: "تم إضافة المستخدم الجديد بنجاح"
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
    setEditingUser(null);
    setIsDialogOpen(false);
  };

  const handleEdit = (user: UserType) => {
    setEditingUser(user);
    form.reset({
      name: user.name,
      email: user.email,
      password: user.password,
      role: user.role,
      branchId: user.branchId,
      departmentId: user.departmentId,
      isActive: user.isActive,
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (userId: string) => {
    if (confirm('هل أنت متأكد من حذف هذا المستخدم؟')) {
      try {
        aljoudiaStore.deleteUser(userId);
        loadData();
        toast({
          title: "تم الحذف بنجاح",
          description: "تم حذف المستخدم بنجاح"
        });
      } catch (error) {
        toast({
          title: "خطأ",
          description: "حدث خطأ أثناء حذف المستخدم",
          variant: "destructive"
        });
      }
    }
  };

  const getRoleBadge = (role: string) => {
    const roleMap = {
      admin: { label: 'مدير النظام', className: 'bg-red-100 text-red-800' },
      technical: { label: 'مدير فني', className: 'bg-blue-100 text-blue-800' },
      chef: { label: 'شيف', className: 'bg-orange-100 text-orange-800' },
      branch_manager: { label: 'مدير فرع', className: 'bg-purple-100 text-purple-800' },
      cashier: { label: 'كاشير', className: 'bg-green-100 text-green-800' },
      sales: { label: 'موظف مبيعات', className: 'bg-teal-100 text-teal-800' },
      inventory_staff: { label: 'موظف مخزون', className: 'bg-amber-100 text-amber-800' }
    };
    return roleMap[role as keyof typeof roleMap] || roleMap.branch_manager;
  };

  const getStatusBadge = (isActive: boolean) => {
    return isActive 
      ? { label: 'نشط', className: 'bg-green-100 text-green-800' }
      : { label: 'غير نشط', className: 'bg-gray-100 text-gray-800' };
  };

  const getBranchName = (branchId?: string) => {
    if (!branchId) return 'غير محدد';
    const branch = branches.find(b => b.id === branchId);
    return branch?.name || 'غير موجود';
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const getUserStats = () => {
    return {
      totalUsers: users.length,
      activeUsers: users.filter(u => u.isActive).length,
      adminUsers: users.filter(u => u.role === 'admin').length,
      branchUsers: users.filter(u => ['branch_manager', 'cashier', 'sales', 'inventory_staff'].includes(u.role)).length,
    };
  };

  const stats = getUserStats();

  return (
    <DashboardLayout title="إدارة المستخدمين" subtitle="إدارة حسابات المستخدمين وصلاحياتهم">
      <div className="space-y-6">
        {/* الإحصائيات السريعة */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي المستخدمين</p>
                  <p className="text-2xl font-bold text-emerald-600">{stats.totalUsers}</p>
                </div>
                <Users className="w-8 h-8 text-emerald-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">المستخدمين النشطين</p>
                  <p className="text-2xl font-bold text-green-600">{stats.activeUsers}</p>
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
                  <p className="text-sm text-gray-600">مديري النظام</p>
                  <p className="text-2xl font-bold text-red-600">{stats.adminUsers}</p>
                </div>
                <Shield className="w-8 h-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">مديري الفروع</p>
                  <p className="text-2xl font-bold text-purple-600">{stats.branchUsers}</p>
                </div>
                <User className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* البحث والإضافة */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between gap-4">
              <div className="flex gap-4 flex-1">
                <div className="relative flex-1">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="البحث في المستخدمين..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pr-10"
                  />
                </div>
                
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="all">جميع الأدوار</option>
                  <option value="admin">مدير النظام</option>
                  <option value="technical">مدير فني</option>
                  <option value="chef">شيف</option>
                  <option value="branch">مدير فرع</option>
                </select>
              </div>

              {/* Dialog for adding/editing users */}
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    <Plus className="w-4 h-4 ml-2" />
                    إضافة مستخدم جديد
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>
                      {editingUser ? 'تعديل المستخدم' : 'إضافة مستخدم جديد'}
                    </DialogTitle>
                  </DialogHeader>
                  
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>الاسم</FormLabel>
                            <FormControl>
                              <Input placeholder="أدخل اسم المستخدم" {...field} />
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
                              <Input type="email" placeholder="user@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>كلمة المرور</FormLabel>
                            <FormControl>
                              <Input type="password" placeholder="أدخل كلمة المرور" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="role"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>الدور</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="اختر الدور" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="admin">مدير النظام</SelectItem>
                                <SelectItem value="technical">مدير فني</SelectItem>
                                <SelectItem value="chef">شيف</SelectItem>
                                <SelectItem value="branch_manager">مدير فرع</SelectItem>
                                <SelectItem value="cashier">كاشير</SelectItem>
                                <SelectItem value="sales">موظف مبيعات</SelectItem>
                                <SelectItem value="inventory_staff">موظف مخزون</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {['branch_manager', 'cashier', 'sales', 'inventory_staff'].includes(form.watch('role')) && (
                        <FormField
                          control={form.control}
                          name="branchId"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>الفرع</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="اختر الفرع" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {branches.filter(branch => branch.isActive).map((branch) => (
                                    <SelectItem key={branch.id} value={branch.id}>
                                      {branch.name}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      )}

                      <div className="flex gap-2 pt-4">
                        <Button type="submit" className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                          {editingUser ? 'تحديث' : 'إضافة'}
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
                  <TableHead className="text-right">الاسم</TableHead>
                  <TableHead className="text-right">البريد الإلكتروني</TableHead>
                  <TableHead className="text-right">الدور</TableHead>
                  <TableHead className="text-right">الفرع</TableHead>
                  <TableHead className="text-right">الحالة</TableHead>
                  <TableHead className="text-right">تاريخ الإنشاء</TableHead>
                  <TableHead className="text-center">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-gray-400" />
                        {user.email}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getRoleBadge(user.role).className}>
                        {getRoleBadge(user.role).label}
                      </Badge>
                    </TableCell>
                    <TableCell>{getBranchName(user.branchId)}</TableCell>
                    <TableCell>
                      <Badge className={getStatusBadge(user.isActive).className}>
                        {getStatusBadge(user.isActive).label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-gray-500">
                      {new Date(user.createdAt).toLocaleDateString('ar-SA')}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2 justify-center">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(user)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(user.id)}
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

            {filteredUsers.length === 0 && (
              <div className="text-center py-12">
                <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد مستخدمين</h3>
                <p className="text-gray-600 mb-4">لم يتم العثور على مستخدمين يطابقون البحث المحدد</p>
                <Button onClick={() => setIsDialogOpen(true)} className="bg-emerald-600 hover:bg-emerald-700">
                  <Plus className="w-4 h-4 ml-2" />
                  إضافة مستخدم جديد
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default UsersAdmin;
