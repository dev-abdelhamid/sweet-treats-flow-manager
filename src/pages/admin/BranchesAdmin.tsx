import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { 
  Building2, Plus, Search, Edit, Trash2, Eye, Phone, Mail, MapPin,
  User, TrendingUp, TrendingDown, Users, UserPlus, Settings, Star, 
  Package, ShoppingCart, Calendar, Clock
} from 'lucide-react';
import { realBranches, type RealBranch } from '@/data/realBranches';
import { useAljoudiaStore } from '@/store/aljoudiaStore';
import { getRoleName, getRoleColor, type EmployeeRole } from '@/data/employees';
import { useToast } from '@/hooks/use-toast';

// أدوار الفروع المتاحة
const branchRoles = ['branch_manager', 'cashier', 'sales', 'inventory_staff'] as const;
type BranchRole = typeof branchRoles[number];

const BranchesAdmin = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('branches');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEmployeeDialogOpen, setIsEmployeeDialogOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState<any>(null);
  const [editingEmployee, setEditingEmployee] = useState<any>(null);
  const { toast } = useToast();

  // Store
  const { users, addUser, updateUser, deleteUser, branches, addBranch, updateBranch, deleteBranch } = useAljoudiaStore();
  const employees = users.filter(u => branchRoles.includes(u.role as BranchRole));

  // Initialize branches if empty
  useEffect(() => {
    if (branches.length === 0) {
      realBranches.forEach(branch => {
        addBranch({
          ...branch,
          location: branch.city,
          manager: '',
          email: '',
        });
      });
    }
  }, [branches.length, addBranch]);

  // Branch Form
  const [branchForm, setBranchForm] = useState({
    name: '',
    city: '',
    address: '',
    phone: '',
    isActive: true,
  });

  const handleOpenAddBranch = () => {
    setSelectedBranch(null);
    setBranchForm({ name: '', city: '', address: '', phone: '', isActive: true });
    setIsDialogOpen(true);
  };

  const handleOpenEditBranch = (branch: any) => {
    setSelectedBranch(branch);
    setBranchForm({
      name: branch.name || '',
      city: branch.city || branch.location || '',
      address: branch.address || '',
      phone: branch.phone || '',
      isActive: branch.isActive !== false,
    });
    setIsDialogOpen(true);
  };

  const handleSaveBranch = () => {
    if (!branchForm.name || !branchForm.city) {
      toast({ title: 'خطأ', description: 'يرجى ملء الحقول المطلوبة', variant: 'destructive' });
      return;
    }
    if (selectedBranch) {
      updateBranch(selectedBranch.id, {
        name: branchForm.name,
        city: branchForm.city,
        location: branchForm.city,
        address: branchForm.address,
        phone: branchForm.phone,
        isActive: branchForm.isActive,
      });
      toast({ title: 'تم التحديث', description: 'تم تحديث بيانات الفرع بنجاح' });
    } else {
      addBranch({
        name: branchForm.name,
        city: branchForm.city,
        location: branchForm.city,
        address: branchForm.address,
        phone: branchForm.phone,
        isActive: branchForm.isActive,
        manager: '',
        email: '',
        image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800&h=400&fit=crop', // default image
      });
      toast({ title: 'تمت الإضافة', description: 'تم إضافة الفرع بنجاح' });
    }
    setIsDialogOpen(false);
  };

  const handleDeleteBranch = (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا الفرع؟')) {
      deleteBranch(id);
      toast({ title: 'تم الحذف', description: 'تم حذف الفرع' });
    }
  };

  // نموذج الموظف
  const [employeeForm, setEmployeeForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'cashier' as BranchRole,
    branchId: '',
  });

  const handleOpenAddEmployee = () => {
    setEditingEmployee(null);
    setEmployeeForm({ name: '', email: '', password: '', role: 'cashier', branchId: '' });
    setIsEmployeeDialogOpen(true);
  };

  const handleOpenEditEmployee = (emp: any) => {
    setEditingEmployee(emp);
    setEmployeeForm({
      name: emp.name,
      email: emp.email,
      password: '',
      role: emp.role,
      branchId: emp.branchId || '',
    });
    setIsEmployeeDialogOpen(true);
  };

  const handleSaveEmployee = () => {
    if (!employeeForm.name || !employeeForm.email || !employeeForm.branchId) {
      toast({ title: 'خطأ', description: 'يرجى ملء جميع الحقول المطلوبة', variant: 'destructive' });
      return;
    }
    if (editingEmployee) {
      updateUser(editingEmployee.id, {
        name: employeeForm.name,
        email: employeeForm.email,
        role: employeeForm.role as any,
        branchId: employeeForm.branchId,
        ...(employeeForm.password && { password: employeeForm.password }),
      });
      toast({ title: 'تم التحديث', description: 'تم تحديث بيانات الموظف' });
    } else {
      addUser({
        name: employeeForm.name,
        email: employeeForm.email,
        password: employeeForm.password || '123456',
        role: employeeForm.role as any,
        branchId: employeeForm.branchId,
        isActive: true,
      });
      toast({ title: 'تمت الإضافة', description: 'تم إضافة الموظف بنجاح' });
    }
    setIsEmployeeDialogOpen(false);
  };

  const handleDeleteEmployee = (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا الموظف؟')) {
      deleteUser(id);
      toast({ title: 'تم الحذف', description: 'تم حذف الموظف' });
    }
  };

  const getStatusBadge = (isActive: boolean) => {
    return isActive 
      ? { label: 'نشط', className: 'bg-green-100 text-green-800' }
      : { label: 'غير نشط', className: 'bg-gray-100 text-gray-800' };
  };

  const filteredBranches = branches.filter(branch =>
    branch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (branch.city && branch.city.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    totalBranches: realBranches.length,
    activeBranches: realBranches.filter(b => b.isActive).length,
    totalEmployees: employees.length,
    managers: employees.filter(e => e.role === 'branch_manager').length,
  };

  return (
    <DashboardLayout title="إدارة الفروع" subtitle="إدارة جميع فروع الشركة ومديريها وموظفيها">
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="border-primary/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">إجمالي الفروع</p>
                  <p className="text-2xl font-bold text-primary">{stats.totalBranches}</p>
                </div>
                <Building2 className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-green-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">الفروع النشطة</p>
                  <p className="text-2xl font-bold text-green-600">{stats.activeBranches}</p>
                </div>
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">إجمالي الموظفين</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.totalEmployees}</p>
                </div>
                <Users className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-amber-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">المديرين</p>
                  <p className="text-2xl font-bold text-amber-600">{stats.managers}</p>
                </div>
                <User className="w-8 h-8 text-amber-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-2 w-full max-w-md">
            <TabsTrigger value="branches" className="gap-2">
              <Building2 className="w-4 h-4" />
              الفروع
            </TabsTrigger>
            <TabsTrigger value="employees" className="gap-2">
              <Users className="w-4 h-4" />
              الموظفين
            </TabsTrigger>
          </TabsList>

          {/* Branches Tab */}
          <TabsContent value="branches">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        placeholder="البحث في الفروع..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pr-10"
                      />
                    </div>
                  </div>
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" onClick={handleOpenAddBranch}>
                    <Plus className="w-4 h-4 ml-2" />
                    إضافة فرع جديد
                  </Button>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredBranches.map((branch) => (
                    <Card key={branch.id} className={`overflow-hidden hover:shadow-lg transition-all ${branch.isMain ? 'ring-2 ring-primary/30' : ''}`}>
                      <div className="aspect-video overflow-hidden relative">
                        <img
                          src={branch.image}
                          alt={branch.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        {branch.isMain && (
                          <Badge className="absolute top-2 left-2 bg-primary">الرئيسي</Badge>
                        )}
                        <Badge className={`absolute top-2 right-2 ${branch.isActive ? 'bg-green-500' : 'bg-red-500'}`}>
                          {branch.isActive ? 'نشط' : 'غير نشط'}
                        </Badge>
                        <div className="absolute bottom-2 left-2 flex items-center gap-1 text-white">
                          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                          <span className="text-sm font-medium">{branch.rating}</span>
                          <span className="text-xs text-white/70">({branch.reviews})</span>
                        </div>
                      </div>
                      
                      <CardContent className="p-4">
                        <h3 className="font-bold text-foreground mb-2">{branch.name}</h3>
                        <div className="space-y-2 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-primary" />
                            <span>{branch.city} - {branch.address}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-primary" />
                            <span dir="ltr">{branch.phone}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-primary" />
                            <span className="text-xs">{branch.workingHours.weekdays}</span>
                          </div>
                        </div>
                        
                        <div className="flex gap-2 mt-4">
                          <Link to={`/branches/${branch.id}`} className="flex-1">
                            <Button variant="outline" size="sm" className="w-full gap-2">
                              <Eye className="w-4 h-4" />
                              عرض
                            </Button>
                          </Link>
                          <Button variant="outline" size="sm" className="gap-2" onClick={() => handleOpenEditBranch(branch)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="gap-2 text-destructive hover:text-destructive/90" onClick={() => handleDeleteBranch(branch.id)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Employees Tab */}
          <TabsContent value="employees">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        placeholder="البحث في الموظفين..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pr-10"
                      />
                    </div>
                  </div>
                  <Button className="bg-primary hover:bg-primary/90" onClick={handleOpenAddEmployee}>
                    <UserPlus className="w-4 h-4 ml-2" />
                    إضافة موظف
                  </Button>
                </div>
              </CardHeader>
              
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">الاسم</TableHead>
                      <TableHead className="text-right">الفرع</TableHead>
                      <TableHead className="text-right">الوظيفة</TableHead>
                      <TableHead className="text-right">التواصل</TableHead>
                      <TableHead className="text-right">الحالة</TableHead>
                      <TableHead className="text-right">تاريخ التعيين</TableHead>
                      <TableHead className="text-center">الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredEmployees.map((employee) => {
                      const branch = realBranches.find(b => b.id === employee.branchId);
                      return (
                        <TableRow key={employee.id}>
                          <TableCell className="font-medium">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                <User className="w-4 h-4 text-primary" />
                              </div>
                              {employee.name}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Building2 className="w-4 h-4 text-muted-foreground" />
                              {branch?.name || employee.branchId}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={getRoleColor(employee.role as EmployeeRole)}>
                              {getRoleName(employee.role as EmployeeRole)}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1 text-sm">
                              <div className="flex items-center gap-2">
                                <Mail className="w-3 h-3 text-muted-foreground" />
                                {employee.email}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusBadge(employee.isActive).className}>
                              {getStatusBadge(employee.isActive).label}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {new Date(employee.createdAt).toLocaleDateString('ar-SA')}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2 justify-center">
                              <Button variant="outline" size="sm" onClick={() => handleOpenEditEmployee(employee)}>
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button variant="outline" size="sm" className="text-destructive" onClick={() => handleDeleteEmployee(employee.id)}>
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>

                {filteredEmployees.length === 0 && (
                  <div className="text-center py-12">
                    <Users className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">لا يوجد موظفين</h3>
                    <p className="text-muted-foreground mb-4">ابدأ بإضافة موظف جديد</p>
                    <Button className="bg-primary hover:bg-primary/90" onClick={handleOpenAddEmployee}>
                      <UserPlus className="w-4 h-4 ml-2" />
                      إضافة موظف
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Dialog إضافة/تعديل فرع */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{selectedBranch ? 'تعديل الفرع' : 'إضافة فرع جديد'}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>اسم الفرع *</Label>
                <Input
                  value={branchForm.name}
                  onChange={(e) => setBranchForm({ ...branchForm, name: e.target.value })}
                  placeholder="اسم الفرع"
                />
              </div>
              <div className="space-y-2">
                <Label>المدينة *</Label>
                <Input
                  value={branchForm.city}
                  onChange={(e) => setBranchForm({ ...branchForm, city: e.target.value })}
                  placeholder="المدينة"
                />
              </div>
              <div className="space-y-2">
                <Label>العنوان</Label>
                <Input
                  value={branchForm.address}
                  onChange={(e) => setBranchForm({ ...branchForm, address: e.target.value })}
                  placeholder="العنوان"
                />
              </div>
              <div className="space-y-2">
                <Label>رقم الهاتف</Label>
                <Input
                  value={branchForm.phone}
                  onChange={(e) => setBranchForm({ ...branchForm, phone: e.target.value })}
                  placeholder="رقم الهاتف"
                />
              </div>
              <div className="space-y-2 flex items-center gap-2">
                <input 
                  type="checkbox" 
                  checked={branchForm.isActive} 
                  onChange={(e) => setBranchForm({ ...branchForm, isActive: e.target.checked })}
                  id="isActiveBranch"
                />
                <Label htmlFor="isActiveBranch">فرع نشط</Label>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>إلغاء</Button>
              <Button onClick={handleSaveBranch}>{selectedBranch ? 'تحديث' : 'إضافة'}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Dialog إضافة/تعديل موظف */}
        <Dialog open={isEmployeeDialogOpen} onOpenChange={setIsEmployeeDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingEmployee ? 'تعديل الموظف' : 'إضافة موظف جديد'}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>الاسم *</Label>
                <Input
                  value={employeeForm.name}
                  onChange={(e) => setEmployeeForm({ ...employeeForm, name: e.target.value })}
                  placeholder="اسم الموظف"
                />
              </div>
              <div className="space-y-2">
                <Label>البريد الإلكتروني *</Label>
                <Input
                  type="email"
                  value={employeeForm.email}
                  onChange={(e) => setEmployeeForm({ ...employeeForm, email: e.target.value })}
                  placeholder="email@example.com"
                />
              </div>
              <div className="space-y-2">
                <Label>{editingEmployee ? 'كلمة المرور الجديدة (اختياري)' : 'كلمة المرور'}</Label>
                <Input
                  type="password"
                  value={employeeForm.password}
                  onChange={(e) => setEmployeeForm({ ...employeeForm, password: e.target.value })}
                  placeholder={editingEmployee ? 'اتركها فارغة للإبقاء على القديمة' : 'كلمة المرور'}
                />
              </div>
              <div className="space-y-2">
                <Label>الوظيفة *</Label>
                <Select value={employeeForm.role} onValueChange={(v) => setEmployeeForm({ ...employeeForm, role: v as BranchRole })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="branch_manager">مدير فرع</SelectItem>
                    <SelectItem value="cashier">كاشير</SelectItem>
                    <SelectItem value="sales">موظف مبيعات</SelectItem>
                    <SelectItem value="inventory_staff">موظف مخزون</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>الفرع *</Label>
                <Select value={employeeForm.branchId} onValueChange={(v) => setEmployeeForm({ ...employeeForm, branchId: v })}>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر الفرع" />
                  </SelectTrigger>
                  <SelectContent>
                    {realBranches.map(branch => (
                      <SelectItem key={branch.id} value={branch.id}>{branch.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEmployeeDialogOpen(false)}>إلغاء</Button>
              <Button onClick={handleSaveEmployee}>{editingEmployee ? 'تحديث' : 'إضافة'}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default BranchesAdmin;
