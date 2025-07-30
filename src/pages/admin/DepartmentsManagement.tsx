
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  Factory, 
  Plus, 
  Edit, 
  Trash2, 
  Users, 
  ChefHat,
  Settings
} from 'lucide-react';
import { aljoudiaStore, type Department, type Chef } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

const DepartmentsManagement = () => {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [chefs, setChefs] = useState<Chef[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingDepartment, setEditingDepartment] = useState<Department | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    chefId: '',
    chefs: [] as string[],
    status: 'active' as 'active' | 'inactive'
  });
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setDepartments(aljoudiaStore.getDepartments());
    setChefs(aljoudiaStore.getChefs());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (editingDepartment) {
        aljoudiaStore.updateDepartment(editingDepartment.id, formData);
        toast({
          title: "تم التحديث بنجاح",
          description: "تم تحديث بيانات القسم بنجاح"
        });
      } else {
        aljoudiaStore.addDepartment(formData);
        toast({
          title: "تم الإضافة بنجاح",
          description: "تم إضافة القسم الجديد بنجاح"
        });
      }
      
      // Assign chef to department if selected
      if (formData.chefId) {
        const departmentId = editingDepartment?.id || aljoudiaStore.getDepartments().slice(-1)[0]?.id;
        if (departmentId) {
          aljoudiaStore.assignChefToDepartment(formData.chefId, departmentId);
        }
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
    setFormData({
      name: '',
      description: '',
      chefId: '',
      chefs: [],
      status: 'active'
    });
    setEditingDepartment(null);
    setIsDialogOpen(false);
  };

  const handleEdit = (department: Department) => {
    setEditingDepartment(department);
    setFormData({
      name: department.name,
      description: department.description,
      chefId: department.chefId || '',
      chefs: department.chefs || [],
      status: department.status
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (departmentId: string) => {
    if (confirm('هل أنت متأكد من حذف هذا القسم؟')) {
      try {
        aljoudiaStore.deleteDepartment(departmentId);
        loadData();
        toast({
          title: "تم الحذف بنجاح",
          description: "تم حذف القسم بنجاح"
        });
      } catch (error) {
        toast({
          title: "خطأ",
          description: "حدث خطأ أثناء حذف القسم",
          variant: "destructive"
        });
      }
    }
  };

  const getChefName = (chefId?: string) => {
    if (!chefId) return 'غير محدد';
    const chef = chefs.find(c => c.id === chefId);
    return chef?.name || 'غير موجود';
  };

  return (
    <DashboardLayout title="إدارة الأقسام" subtitle="إدارة وتنظيم أقسام الإنتاج">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Card className="p-4">
              <div className="flex items-center gap-3">
                <Factory className="w-6 h-6 text-judia-primary" />
                <div>
                  <p className="text-sm text-gray-600">إجمالي الأقسام</p>
                  <p className="text-2xl font-bold text-judia-primary">{departments.length}</p>
                </div>
              </div>
            </Card>
            
            <Card className="p-4">
              <div className="flex items-center gap-3">
                <ChefHat className="w-6 h-6 text-judia-secondary" />
                <div>
                  <p className="text-sm text-gray-600">الشيفات المخصصة</p>
                  <p className="text-2xl font-bold text-judia-secondary">
                    {departments.filter(d => d.chefId).length}
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Dialog for adding/editing departments */}
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-judia-primary hover:bg-judia-primary/90">
                <Plus className="w-4 h-4 ml-2" />
                إضافة قسم جديد
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>
                  {editingDepartment ? 'تعديل القسم' : 'إضافة قسم جديد'}
                </DialogTitle>
              </DialogHeader>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Form fields */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    اسم القسم
                  </label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="مثال: قسم الكيك"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    الوصف
                  </label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    placeholder="وصف مختصر عن القسم وما يقوم بإنتاجه"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    الشيف المسؤول
                  </label>
                  <Select value={formData.chefId} onValueChange={(value) => setFormData({...formData, chefId: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر الشيف المسؤول" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="no-chef">بدون شيف محدد</SelectItem>
                      {chefs.filter(chef => chef.status === 'active').map((chef) => (
                        <SelectItem key={chef.id} value={chef.id}>
                          {chef.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    الحالة
                  </label>
                  <Select value={formData.status} onValueChange={(value: 'active' | 'inactive') => setFormData({...formData, status: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">نشط</SelectItem>
                      <SelectItem value="inactive">غير نشط</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button type="submit" className="flex-1 bg-judia-primary hover:bg-judia-primary/90">
                    {editingDepartment ? 'تحديث' : 'إضافة'}
                  </Button>
                  <Button type="button" variant="outline" onClick={resetForm}>
                    إلغاء
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Departments Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5" />
              قائمة الأقسام
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right">اسم القسم</TableHead>
                  <TableHead className="text-right">الوصف</TableHead>
                  <TableHead className="text-right">الشيف المسؤول</TableHead>
                  <TableHead className="text-right">الحالة</TableHead>
                  <TableHead className="text-right">تاريخ الإنشاء</TableHead>
                  <TableHead className="text-center">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {departments.map((department) => (
                  <TableRow key={department.id}>
                    <TableCell className="font-medium">{department.name}</TableCell>
                    <TableCell className="text-gray-600 max-w-xs truncate">
                      {department.description}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <ChefHat className="w-4 h-4 text-gray-400" />
                        {getChefName(department.chefId)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={department.status === 'active' ? 'default' : 'secondary'}
                        className={department.status === 'active' ? 'bg-green-100 text-green-800' : ''}
                      >
                        {department.status === 'active' ? 'نشط' : 'غير نشط'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-gray-500">
                      {new Date(department.createdAt).toLocaleDateString('ar-SA')}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2 justify-center">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(department)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(department.id)}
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

            {departments.length === 0 && (
              <div className="text-center py-12">
                <Factory className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد أقسام</h3>
                <p className="text-gray-600 mb-4">ابدأ بإضافة قسم جديد لتنظيم عمليات الإنتاج</p>
                <Button onClick={() => setIsDialogOpen(true)} className="bg-judia-primary hover:bg-judia-primary/90">
                  <Plus className="w-4 h-4 ml-2" />
                  إضافة قسم جديد
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default DepartmentsManagement;
