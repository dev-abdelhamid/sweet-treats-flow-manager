
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Users, 
  Package, 
  Search,
  Settings,
  ChefHat,
  Building
} from 'lucide-react';
import { aljoudiaStore, type Department, type Chef } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

const DepartmentsManagement = () => {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [chefs, setChefs] = useState<Chef[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    isActive: true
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
      if (isEditMode && selectedDepartment) {
        aljoudiaStore.updateDepartment(selectedDepartment.id, {
          ...formData,
          updatedAt: new Date().toISOString()
        });
        toast({
          title: "تم تحديث القسم بنجاح",
          description: `تم تحديث قسم ${formData.name}`
        });
      } else {
        aljoudiaStore.addDepartment({
          name: formData.name,
          description: formData.description,
          isActive: formData.isActive,
          chefs: []
        });
        toast({
          title: "تم إضافة القسم بنجاح",
          description: `تم إضافة قسم ${formData.name}`
        });
      }
      
      resetForm();
      setIsDialogOpen(false);
      loadData();
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء حفظ البيانات",
        variant: "destructive"
      });
    }
  };

  const handleEdit = (department: Department) => {
    setSelectedDepartment(department);
    setFormData({
      name: department.name,
      description: department.description || '',
      isActive: department.isActive
    });
    setIsEditMode(true);
    setIsDialogOpen(true);
  };

  const handleDelete = (departmentId: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا القسم؟')) {
      try {
        aljoudiaStore.deleteDepartment(departmentId);
        toast({
          title: "تم حذف القسم",
          description: "تم حذف القسم بنجاح"
        });
        loadData();
      } catch (error) {
        toast({
          title: "خطأ",
          description: "حدث خطأ أثناء حذف القسم",
          variant: "destructive"
        });
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      isActive: true
    });
    setSelectedDepartment(null);
    setIsEditMode(false);
  };

  const handleAssignChef = (departmentId: string, chefId: string) => {
    try {
      aljoudiaStore.assignChefToDepartment(chefId, departmentId);
      toast({
        title: "تم تخصيص الشيف بنجاح",
        description: "تم تحديث تخصيص الشيف للقسم"
      });
      loadData();
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء تخصيص الشيف",
        variant: "destructive"
      });
    }
  };

  const filteredDepartments = departments.filter(department =>
    department.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (department.description && department.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getDepartmentChefs = (departmentId: string) => {
    return chefs.filter(chef => chef.departmentId === departmentId);
  };

  const getAvailableChefs = () => {
    return chefs.filter(chef => !chef.departmentId);
  };

  const getDepartmentStats = (departmentId: string) => {
    const products = aljoudiaStore.getProducts().filter(p => p.departmentId === departmentId);
    const tasks = aljoudiaStore.getTasks().filter(t => t.departmentId === departmentId);
    const departmentChefs = getDepartmentChefs(departmentId);
    
    return {
      productsCount: products.length,
      tasksCount: tasks.length,
      chefsCount: departmentChefs.length,
      activeTasks: tasks.filter(t => t.status === 'in_progress').length
    };
  };

  return (
    <DashboardLayout title="إدارة الأقسام" subtitle="إدارة أقسام المصنع والشيفات">
      <div className="space-y-6" dir="rtl">
        {/* الإحصائيات */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي الأقسام</p>
                  <p className="text-2xl font-bold text-blue-600">{departments.length}</p>
                </div>
                <Building className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">الأقسام النشطة</p>
                  <p className="text-2xl font-bold text-green-600">
                    {departments.filter(d => d.isActive).length}
                  </p>
                </div>
                <Settings className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي الشيفات</p>
                  <p className="text-2xl font-bold text-purple-600">{chefs.length}</p>
                </div>
                <ChefHat className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">شيفات غير مخصصة</p>
                  <p className="text-2xl font-bold text-orange-600">
                    {getAvailableChefs().length}
                  </p>
                </div>
                <Users className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* البحث والإضافة */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="البحث في الأقسام..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button 
                    className="bg-blue-600 hover:bg-blue-700"
                    onClick={() => {
                      resetForm();
                      setIsDialogOpen(true);
                    }}
                  >
                    <Plus className="w-4 h-4 ml-2" />
                    إضافة قسم جديد
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md" dir="rtl">
                  <DialogHeader>
                    <DialogTitle>
                      {isEditMode ? 'تعديل القسم' : 'إضافة قسم جديد'}
                    </DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">
                        اسم القسم *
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
                        placeholder="وصف القسم وتخصصاته..."
                        rows={3}
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">
                        الحالة
                      </label>
                      <Select 
                        value={formData.isActive ? 'active' : 'inactive'}
                        onValueChange={(value) => setFormData({...formData, isActive: value === 'active'})}
                      >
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
                      <Button type="submit" className="flex-1">
                        {isEditMode ? 'تحديث' : 'إضافة'}
                      </Button>
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={() => setIsDialogOpen(false)}
                      >
                        إلغاء
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>

        {/* قائمة الأقسام */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredDepartments.map((department) => {
            const stats = getDepartmentStats(department.id);
            const departmentChefs = getDepartmentChefs(department.id);
            
            return (
              <Card key={department.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Building className="w-5 h-5 text-blue-600" />
                        {department.name}
                      </CardTitle>
                      <p className="text-sm text-gray-600 mt-1">
                        {department.description || 'لا يوجد وصف'}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge 
                        className={department.isActive 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                        }
                      >
                        {department.isActive ? 'نشط' : 'غير نشط'}
                      </Badge>
                      <div className="flex gap-1">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(department)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-red-600 hover:text-red-700"
                          onClick={() => handleDelete(department.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  {/* إحصائيات القسم */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <Package className="w-6 h-6 text-blue-600 mx-auto mb-1" />
                      <p className="text-sm text-gray-600">المنتجات</p>
                      <p className="text-lg font-bold text-blue-600">{stats.productsCount}</p>
                    </div>
                    <div className="text-center p-3 bg-purple-50 rounded-lg">
                      <Users className="w-6 h-6 text-purple-600 mx-auto mb-1" />
                      <p className="text-sm text-gray-600">الشيفات</p>
                      <p className="text-lg font-bold text-purple-600">{stats.chefsCount}</p>
                    </div>
                  </div>
                  
                  {/* الشيفات المخصصة */}
                  <div className="space-y-3">
                    <h4 className="font-medium text-gray-700">الشيفات المخصصة:</h4>
                    {departmentChefs.length > 0 ? (
                      <div className="space-y-2">
                        {departmentChefs.map(chef => (
                          <div key={chef.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                            <div className="flex items-center gap-2">
                              <ChefHat className="w-4 h-4 text-purple-600" />
                              <span className="font-medium">{chef.name}</span>
                            </div>
                            <Badge className="bg-purple-100 text-purple-800">
                              {chef.specialization}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-gray-500">لا يوجد شيفات مخصصة لهذا القسم</p>
                    )}
                    
                    {/* تخصيص شيف جديد */}
                    {getAvailableChefs().length > 0 && (
                      <div className="flex gap-2 pt-2">
                        <Select onValueChange={(chefId) => handleAssignChef(department.id, chefId)}>
                          <SelectTrigger className="flex-1">
                            <SelectValue placeholder="تخصيص شيف للقسم" />
                          </SelectTrigger>
                          <SelectContent>
                            {getAvailableChefs().map(chef => (
                              <SelectItem key={chef.id} value={chef.id}>
                                {chef.name} - {chef.specialization}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {filteredDepartments.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <Building className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد أقسام</h3>
              <p className="text-gray-600 mb-6">لم يتم العثور على أقسام تطابق البحث الحالي</p>
              <Button 
                onClick={() => {
                  setSearchTerm('');
                  resetForm();
                  setIsDialogOpen(true);
                }}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Plus className="w-4 h-4 ml-2" />
                إضافة القسم الأول
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
};

export default DepartmentsManagement;
