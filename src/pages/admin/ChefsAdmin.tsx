
import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { ChefHat, Plus, Search, Edit, Trash2, Eye, Phone, Mail, Clock, User } from 'lucide-react';
import { aljoudiaStore, type Chef, type Department } from '@/store/aljoudiaStore';
import { useForm } from 'react-hook-form';
import { useToast } from '@/hooks/use-toast';

const ChefsAdmin = () => {
  const [chefs, setChefs] = useState<Chef[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingChef, setEditingChef] = useState<Chef | null>(null);
  const { toast } = useToast();

  const form = useForm<Omit<Chef, 'id' | 'createdAt' | 'updatedAt'>>({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      specialization: '',
      experience: 0,
      status: 'active',
      workingHours: '08:00 - 16:00',
      completedOrders: 0,
      avgRating: 5.0,
    },
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setChefs(aljoudiaStore.getChefs());
    setDepartments(aljoudiaStore.getDepartments());
  };

  const onSubmit = (data: Omit<Chef, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      if (editingChef) {
        aljoudiaStore.updateChef(editingChef.id, data);
        toast({
          title: "تم التحديث بنجاح",
          description: "تم تحديث بيانات الشيف بنجاح"
        });
      } else {
        aljoudiaStore.addChef(data);
        toast({
          title: "تم الإضافة بنجاح",
          description: "تم إضافة الشيف الجديد بنجاح"
        });
      }
      
      // Assign chef to department if selected
      if (data.departmentId) {
        const newChefId = editingChef?.id || aljoudiaStore.getChefs().slice(-1)[0]?.id;
        if (newChefId) {
          aljoudiaStore.assignChefToDepartment(newChefId, data.departmentId);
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
    form.reset();
    setEditingChef(null);
    setIsDialogOpen(false);
  };

  const handleEdit = (chef: Chef) => {
    setEditingChef(chef);
    form.reset({
      name: chef.name,
      email: chef.email,
      phone: chef.phone,
      specialization: chef.specialization,
      experience: chef.experience,
      departmentId: chef.departmentId,
      status: chef.status,
      workingHours: chef.workingHours,
      completedOrders: chef.completedOrders,
      avgRating: chef.avgRating,
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (chefId: string) => {
    if (confirm('هل أنت متأكد من حذف هذا الشيف؟')) {
      try {
        aljoudiaStore.deleteChef(chefId);
        loadData();
        toast({
          title: "تم الحذف بنجاح",
          description: "تم حذف الشيف بنجاح"
        });
      } catch (error) {
        toast({
          title: "خطأ",
          description: "حدث خطأ أثناء حذف الشيف",
          variant: "destructive"
        });
      }
    }
  };

  const getStatusBadge = (status: string) => {
    const statusMap = {
      active: { label: 'نشط', className: 'bg-green-100 text-green-800' },
      inactive: { label: 'غير نشط', className: 'bg-red-100 text-red-800' },
      on_leave: { label: 'في إجازة', className: 'bg-yellow-100 text-yellow-800' }
    };
    return statusMap[status as keyof typeof statusMap] || statusMap.active;
  };

  const getExperienceLevel = (years: number) => {
    if (years >= 10) return { label: 'خبير', className: 'bg-purple-100 text-purple-800' };
    if (years >= 5) return { label: 'متقدم', className: 'bg-blue-100 text-blue-800' };
    return { label: 'مبتدئ', className: 'bg-orange-100 text-orange-800' };
  };

  const getDepartmentName = (departmentId?: string) => {
    if (!departmentId) return 'غير محدد';
    const department = departments.find(d => d.id === departmentId);
    return department?.name || 'غير موجود';
  };

  const filteredChefs = chefs.filter(chef =>
    chef.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    chef.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
    chef.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout title="إدارة الشيفات" subtitle="عرض وإدارة جميع الشيفات في النظام">
      <div className="space-y-6">
        {/* الإحصائيات السريعة */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي الشيفات</p>
                  <p className="text-2xl font-bold text-emerald-600">{chefs.length}</p>
                </div>
                <ChefHat className="w-8 h-8 text-emerald-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">الشيفات النشطة</p>
                  <p className="text-2xl font-bold text-green-600">
                    {chefs.filter(c => c.status === 'active').length}
                  </p>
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
                  <p className="text-sm text-gray-600">الطلبات المكتملة</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {chefs.reduce((sum, c) => sum + c.completedOrders, 0)}
                  </p>
                </div>
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">متوسط التقييم</p>
                  <p className="text-2xl font-bold text-yellow-600">
                    {chefs.length > 0 ? (chefs.reduce((sum, c) => sum + c.avgRating, 0) / chefs.length).toFixed(1) : '0.0'}
                  </p>
                </div>
                <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                </div>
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
                    placeholder="البحث في الشيفات..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pr-10"
                  />
                </div>
              </div>

              {/* Dialog for adding/editing chefs */}
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    <Plus className="w-4 h-4 ml-2" />
                    إضافة شيف جديد
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>
                      {editingChef ? 'تعديل الشيف' : 'إضافة شيف جديد'}
                    </DialogTitle>
                  </DialogHeader>
                  
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>اسم الشيف</FormLabel>
                            <FormControl>
                              <Input placeholder="أدخل اسم الشيف" {...field} />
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
                              <Input type="email" placeholder="chef@example.com" {...field} />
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
                        name="specialization"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>التخصص</FormLabel>
                            <FormControl>
                              <Input placeholder="مثال: حلويات شرقية" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="experience"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>سنوات الخبرة</FormLabel>
                            <FormControl>
                              <Input 
                                type="number" 
                                placeholder="0" 
                                {...field}
                                onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="departmentId"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>القسم</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="اختر القسم" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="">بدون قسم</SelectItem>
                                {departments.filter(dept => dept.isActive).map((dept) => (
                                  <SelectItem key={dept.id} value={dept.id}>
                                    {dept.name}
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
                        name="workingHours"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>ساعات العمل</FormLabel>
                            <FormControl>
                              <Input placeholder="08:00 - 16:00" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="status"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>الحالة</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="active">نشط</SelectItem>
                                <SelectItem value="inactive">غير نشط</SelectItem>
                                <SelectItem value="on_leave">في إجازة</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="flex gap-2 pt-4">
                        <Button type="submit" className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                          {editingChef ? 'تحديث' : 'إضافة'}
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredChefs.map((chef) => (
                <Card key={chef.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                          <ChefHat className="w-6 h-6 text-emerald-600" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{chef.name}</CardTitle>
                          <p className="text-sm text-gray-600">{chef.specialization}</p>
                        </div>
                      </div>
                      <div className="flex flex-col gap-1 items-end">
                        <Badge className={getStatusBadge(chef.status).className}>
                          {getStatusBadge(chef.status).label}
                        </Badge>
                        <Badge className={getExperienceLevel(chef.experience).className}>
                          {getExperienceLevel(chef.experience).label}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Mail className="w-4 h-4" />
                        <span>{chef.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Phone className="w-4 h-4" />
                        <span>{chef.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>{chef.workingHours}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <User className="w-4 h-4" />
                        <span>القسم: {getDepartmentName(chef.departmentId)}</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 py-3 border-t border-gray-100">
                      <div className="text-center">
                        <p className="text-lg font-bold text-emerald-600">{chef.experience}</p>
                        <p className="text-xs text-gray-600">سنوات خبرة</p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-bold text-blue-600">{chef.completedOrders}</p>
                        <p className="text-xs text-gray-600">طلب مكتمل</p>
                      </div>
                    </div>
                    
                    <div className="text-center py-2 border-t border-gray-100">
                      <div className="flex items-center justify-center gap-1">
                        <span className="text-lg font-bold text-yellow-600">{chef.avgRating}</span>
                        <span className="text-yellow-500">⭐</span>
                        <span className="text-sm text-gray-600">متوسط التقييم</span>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 pt-3 border-t border-gray-100">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="w-4 h-4 ml-1" />
                        عرض التفاصيل
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => handleEdit(chef)}
                      >
                        <Edit className="w-4 h-4 ml-1" />
                        تعديل
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="text-red-600 hover:text-red-700"
                        onClick={() => handleDelete(chef.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredChefs.length === 0 && (
              <div className="text-center py-12">
                <ChefHat className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد شيفات</h3>
                <p className="text-gray-600 mb-4">لم يتم العثور على شيفات تطابق البحث المحدد</p>
                <Button onClick={() => setIsDialogOpen(true)} className="bg-emerald-600 hover:bg-emerald-700">
                  <Plus className="w-4 h-4 ml-2" />
                  إضافة شيف جديد
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ChefsAdmin;
