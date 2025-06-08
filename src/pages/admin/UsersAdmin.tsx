
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Users, Plus, Search, Edit, Trash2, Eye, Mail, Phone, Shield } from 'lucide-react';

const UsersAdmin = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  const users = [
    {
      id: 1,
      name: 'محمد أحمد الإدريسي',
      email: 'admin@branches.com',
      phone: '0550123456',
      role: 'admin',
      status: 'active',
      lastLogin: '2024-01-15 14:30',
      joinDate: '2023-01-15',
      permissions: ['full_access']
    },
    {
      id: 2,
      name: 'فاطمة محمد السعد',
      email: 'technical@branches.com',
      phone: '0551234567',
      role: 'technical',
      status: 'active',
      lastLogin: '2024-01-15 13:45',
      joinDate: '2023-03-20',
      permissions: ['products', 'orders', 'reports']
    },
    {
      id: 3,
      name: 'خالد عبدالله النجار',
      email: 'chef@branches.com',
      phone: '0552345678',
      role: 'chef',
      status: 'active',
      lastLogin: '2024-01-15 12:20',
      joinDate: '2023-06-10',
      permissions: ['orders_management', 'recipes']
    },
    {
      id: 4,
      name: 'عائشة محمد الزهراني',
      email: 'branch@branches.com',
      phone: '0553456789',
      role: 'branch',
      status: 'active',
      lastLogin: '2024-01-15 11:30',
      joinDate: '2023-08-05',
      permissions: ['branch_orders', 'customers']
    },
    {
      id: 5,
      name: 'سارة أحمد القحطاني',
      email: 'sara.technical@branches.com',
      phone: '0554567890',
      role: 'technical',
      status: 'inactive',
      lastLogin: '2024-01-10 16:15',
      joinDate: '2023-11-12',
      permissions: ['products', 'orders']
    }
  ];

  const getRoleBadge = (role: string) => {
    const roleMap = {
      admin: { label: 'مدير النظام', className: 'bg-purple-100 text-purple-800' },
      technical: { label: 'مدير فني', className: 'bg-blue-100 text-blue-800' },
      chef: { label: 'شيف', className: 'bg-orange-100 text-orange-800' },
      branch: { label: 'مدير فرع', className: 'bg-green-100 text-green-800' }
    };
    return roleMap[role as keyof typeof roleMap] || roleMap.admin;
  };

  const getStatusBadge = (status: string) => {
    const statusMap = {
      active: { label: 'نشط', className: 'bg-green-100 text-green-800' },
      inactive: { label: 'غير نشط', className: 'bg-red-100 text-red-800' },
      suspended: { label: 'معلق', className: 'bg-yellow-100 text-yellow-800' }
    };
    return statusMap[status as keyof typeof statusMap] || statusMap.active;
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const getUsersByRole = (role: string) => {
    return users.filter(user => user.role === role);
  };

  return (
    <DashboardLayout title="إدارة المستخدمين" subtitle="عرض وإدارة جميع مستخدمي النظام">
      <div className="space-y-6">
        {/* الإحصائيات السريعة */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">إجمالي المستخدمين</p>
                  <p className="text-2xl font-bold text-emerald-600">{users.length}</p>
                </div>
                <Users className="w-8 h-8 text-emerald-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">مديري النظام</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {getUsersByRole('admin').length}
                  </p>
                </div>
                <Shield className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">مديري فنيين</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {getUsersByRole('technical').length}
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
                  <p className="text-sm text-gray-600">الشيفات</p>
                  <p className="text-2xl font-bold text-orange-600">
                    {getUsersByRole('chef').length}
                  </p>
                </div>
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">مديري فروع</p>
                  <p className="text-2xl font-bold text-green-600">
                    {getUsersByRole('branch').length}
                  </p>
                </div>
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="all">جميع المستخدمين</TabsTrigger>
            <TabsTrigger value="admin">مديري النظام</TabsTrigger>
            <TabsTrigger value="technical">مديري فنيين</TabsTrigger>
            <TabsTrigger value="chef">الشيفات</TabsTrigger>
            <TabsTrigger value="branch">مديري فروع</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        placeholder="البحث في المستخدمين..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pr-10"
                      />
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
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
                    
                    <Button className="bg-emerald-600 hover:bg-emerald-700">
                      <Plus className="w-4 h-4 ml-2" />
                      إضافة مستخدم
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4">
                  {filteredUsers.map((user) => (
                    <Card key={user.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex flex-col lg:flex-row justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                                <Users className="w-6 h-6 text-emerald-600" />
                              </div>
                              <div>
                                <h3 className="font-medium text-lg">{user.name}</h3>
                                <div className="flex gap-2 mt-1">
                                  <Badge className={getRoleBadge(user.role).className}>
                                    {getRoleBadge(user.role).label}
                                  </Badge>
                                  <Badge className={getStatusBadge(user.status).className}>
                                    {getStatusBadge(user.status).label}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                              <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4" />
                                <span>{user.email}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Phone className="w-4 h-4" />
                                <span>{user.phone}</span>
                              </div>
                              <p><strong>آخر تسجيل دخول:</strong> {user.lastLogin}</p>
                              <p><strong>تاريخ الانضمام:</strong> {user.joinDate}</p>
                            </div>
                            
                            <div className="mt-3">
                              <p className="text-sm text-gray-600 mb-1"><strong>الصلاحيات:</strong></p>
                              <div className="flex flex-wrap gap-1">
                                {user.permissions.map((permission, index) => (
                                  <Badge key={index} className="bg-gray-100 text-gray-700 text-xs">
                                    {permission}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex flex-col justify-between items-end gap-2">
                            <div className="flex gap-2">
                              <Button variant="outline" size="sm">
                                <Eye className="w-4 h-4 ml-1" />
                                عرض
                              </Button>
                              <Button variant="outline" size="sm">
                                <Edit className="w-4 h-4 ml-1" />
                                تعديل
                              </Button>
                              <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* باقي التبويبات */}
          {['admin', 'technical', 'chef', 'branch'].map(role => (
            <TabsContent key={role} value={role} className="space-y-4">
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {getUsersByRole(role).map((user) => (
                      <Card key={user.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex flex-col lg:flex-row justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-3">
                                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                                  <Users className="w-6 h-6 text-emerald-600" />
                                </div>
                                <div>
                                  <h3 className="font-medium text-lg">{user.name}</h3>
                                  <Badge className={getStatusBadge(user.status).className}>
                                    {getStatusBadge(user.status).label}
                                  </Badge>
                                </div>
                              </div>
                              
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                                <div className="flex items-center gap-2">
                                  <Mail className="w-4 h-4" />
                                  <span>{user.email}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Phone className="w-4 h-4" />
                                  <span>{user.phone}</span>
                                </div>
                                <p><strong>آخر تسجيل دخول:</strong> {user.lastLogin}</p>
                                <p><strong>تاريخ الانضمام:</strong> {user.joinDate}</p>
                              </div>
                            </div>
                            
                            <div className="flex gap-2">
                              <Button variant="outline" size="sm">
                                <Eye className="w-4 h-4 ml-1" />
                                عرض التفاصيل
                              </Button>
                              <Button variant="outline" size="sm">
                                <Edit className="w-4 h-4 ml-1" />
                                تعديل
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default UsersAdmin;
