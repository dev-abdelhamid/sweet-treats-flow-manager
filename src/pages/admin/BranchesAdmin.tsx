import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Building2, Plus, Search, Edit, Trash2, Eye, Phone, Mail, MapPin,
  User, TrendingUp, TrendingDown, Users, UserPlus, Settings, Star, 
  Package, ShoppingCart, Calendar, Clock
} from 'lucide-react';
import { realBranches, type RealBranch } from '@/data/realBranches';
import { useForm } from 'react-hook-form';
import { useToast } from '@/hooks/use-toast';

interface BranchEmployee {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'manager' | 'cashier' | 'sales' | 'inventory';
  branchId: string;
  isActive: boolean;
  createdAt: string;
}

const BranchesAdmin = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('branches');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEmployeeDialogOpen, setIsEmployeeDialogOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState<RealBranch | null>(null);
  const { toast } = useToast();

  // Mock employees data
  const [employees] = useState<BranchEmployee[]>([
    { id: 'e1', name: 'أحمد محمد', email: 'ahmed@aljodia.com', phone: '0551173350', role: 'manager', branchId: 'alassiyah', isActive: true, createdAt: '2024-01-15' },
    { id: 'e2', name: 'سارة علي', email: 'sara@aljodia.com', phone: '0559798101', role: 'cashier', branchId: 'alkabra', isActive: true, createdAt: '2024-02-20' },
    { id: 'e3', name: 'خالد عبدالله', email: 'khalid@aljodia.com', phone: '0550495255', role: 'sales', branchId: 'alqawara', isActive: true, createdAt: '2024-03-10' },
    { id: 'e4', name: 'نورة السالم', email: 'noura@aljodia.com', phone: '0553810099', role: 'manager', branchId: 'sales', isActive: true, createdAt: '2024-01-01' },
  ]);

  const form = useForm({
    defaultValues: {
      name: '',
      nameEn: '',
      address: '',
      city: '',
      phone: '',
      email: '',
    },
  });

  const employeeForm = useForm({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      role: 'cashier' as const,
      branchId: '',
    },
  });

  const getStatusBadge = (isActive: boolean) => {
    return isActive 
      ? { label: 'نشط', className: 'bg-green-100 text-green-800' }
      : { label: 'غير نشط', className: 'bg-gray-100 text-gray-800' };
  };

  const getRoleBadge = (role: string) => {
    const roles: Record<string, { label: string; className: string }> = {
      manager: { label: 'مدير فرع', className: 'bg-purple-100 text-purple-800' },
      cashier: { label: 'كاشير', className: 'bg-blue-100 text-blue-800' },
      sales: { label: 'مبيعات', className: 'bg-green-100 text-green-800' },
      inventory: { label: 'مخزون', className: 'bg-yellow-100 text-yellow-800' },
    };
    return roles[role] || { label: role, className: 'bg-gray-100 text-gray-800' };
  };

  const filteredBranches = realBranches.filter(branch =>
    branch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    branch.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    totalBranches: realBranches.length,
    activeBranches: realBranches.filter(b => b.isActive).length,
    totalEmployees: employees.length,
    activeEmployees: employees.filter(e => e.isActive).length,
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
                  <p className="text-2xl font-bold text-amber-600">
                    {employees.filter(e => e.role === 'manager').length}
                  </p>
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
                  <Button className="bg-primary hover:bg-primary/90">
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
                          <Button variant="outline" size="sm" className="gap-2">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="gap-2 text-red-600 hover:text-red-700">
                            <Settings className="w-4 h-4" />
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
                  <Button className="bg-primary hover:bg-primary/90">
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
                            <Badge className={getRoleBadge(employee.role).className}>
                              {getRoleBadge(employee.role).label}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1 text-sm">
                              <div className="flex items-center gap-2">
                                <Phone className="w-3 h-3 text-muted-foreground" />
                                <span dir="ltr">{employee.phone}</span>
                              </div>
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
                              <Button variant="outline" size="sm">
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button variant="outline" size="sm">
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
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
                    <Button className="bg-primary hover:bg-primary/90">
                      <UserPlus className="w-4 h-4 ml-2" />
                      إضافة موظف
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default BranchesAdmin;
