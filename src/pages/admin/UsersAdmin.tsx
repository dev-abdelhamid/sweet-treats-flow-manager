
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Plus, 
  Users, 
  Mail, 
  Edit3,
  Shield,
  Clock,
  CheckCircle,
  AlertCircle,
  Building2,
  ChefHat,
  UserCog
} from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';

const UsersAdmin = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const users = [
    { 
      id: '1', 
      name: 'أحمد محمد', 
      email: 'admin@branches.com', 
      role: 'admin', 
      status: 'نشط',
      lastLogin: '2024-01-15 10:30',
      branch: null
    },
    { 
      id: '2', 
      name: 'فاطمة علي', 
      email: 'technical@branches.com', 
      role: 'technical', 
      status: 'نشط',
      lastLogin: '2024-01-15 09:15',
      branch: null
    },
    { 
      id: '3', 
      name: 'محمد سالم', 
      email: 'chef1@branches.com', 
      role: 'chef', 
      status: 'نشط',
      lastLogin: '2024-01-15 08:45',
      branch: null
    },
    { 
      id: '4', 
      name: 'نورا أحمد', 
      email: 'riyadh@branches.com', 
      role: 'branch', 
      status: 'نشط',
      lastLogin: '2024-01-15 11:00',
      branch: 'فرع الرياض الرئيسي'
    },
    { 
      id: '5', 
      name: 'عبدالله خالد', 
      email: 'jeddah@branches.com', 
      role: 'branch', 
      status: 'غير نشط',
      lastLogin: '2024-01-14 16:30',
      branch: 'فرع جدة التجاري'
    }
  ];
  
  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = [
    { title: 'إجمالي المستخدمين', value: users.length, color: 'emerald', icon: Users },
    { title: 'مستخدمين نشطين', value: users.filter(u => u.status === 'نشط').length, color: 'green', icon: CheckCircle },
    { title: 'مدراء الفروع', value: users.filter(u => u.role === 'branch').length, color: 'blue', icon: Building2 },
    { title: 'الشيفات', value: users.filter(u => u.role === 'chef').length, color: 'orange', icon: ChefHat }
  ];

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'admin': return 'الإدارة المركزية';
      case 'technical': return 'المدير الفني';
      case 'chef': return 'شيف الحلويات';
      case 'branch': return 'مدير فرع';
      default: return role;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-purple-100 text-purple-800';
      case 'technical': return 'bg-blue-100 text-blue-800';
      case 'chef': return 'bg-orange-100 text-orange-800';
      case 'branch': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin': return <UserCog className="w-4 h-4" />;
      case 'technical': return <Shield className="w-4 h-4" />;
      case 'chef': return <ChefHat className="w-4 h-4" />;
      case 'branch': return <Building2 className="w-4 h-4" />;
      default: return <Users className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'نشط': return 'bg-green-100 text-green-800';
      case 'غير نشط': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <DashboardLayout 
      title="إدارة المستخدمين" 
      subtitle="إدارة حسابات المستخدمين والصلاحيات"
    >
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-lg bg-${stat.color}-100`}>
                    <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Header */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="البحث عن مستخدم..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-10 border-emerald-200 focus:border-emerald-400"
              />
            </div>

            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <Plus className="w-4 h-4 ml-2" />
              إضافة مستخدم جديد
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-emerald-800">قائمة المستخدمين</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-emerald-50">
                <tr>
                  <th className="text-right p-4 font-semibold text-emerald-800">المستخدم</th>
                  <th className="text-right p-4 font-semibold text-emerald-800">الدور</th>
                  <th className="text-right p-4 font-semibold text-emerald-800">الفرع</th>
                  <th className="text-right p-4 font-semibold text-emerald-800">الحالة</th>
                  <th className="text-right p-4 font-semibold text-emerald-800">آخر دخول</th>
                  <th className="text-right p-4 font-semibold text-emerald-800">الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user, index) => (
                  <tr 
                    key={user.id} 
                    className={`border-b border-gray-100 hover:bg-gray-50 ${
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                    }`}
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                          <Users className="w-5 h-5 text-emerald-600" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{user.name}</div>
                          <div className="text-sm text-gray-600 flex items-center gap-1">
                            <Mail className="w-3 h-3" />
                            {user.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge className={`${getRoleColor(user.role)} flex items-center gap-1 w-fit`}>
                        {getRoleIcon(user.role)}
                        {getRoleLabel(user.role)}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <span className="text-sm text-gray-600">
                        {user.branch || 'غير محدد'}
                      </span>
                    </td>
                    <td className="p-4">
                      <Badge className={getStatusColor(user.status)}>
                        {user.status === 'نشط' ? <CheckCircle className="w-3 h-3 mr-1" /> : <AlertCircle className="w-3 h-3 mr-1" />}
                        {user.status}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <div className="text-sm text-gray-600 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {user.lastLogin}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline" className="border-blue-200 text-blue-700">
                          <Edit3 className="w-3 h-3" />
                        </Button>
                        <Button size="sm" variant="outline" className="border-emerald-200 text-emerald-700">
                          <Shield className="w-3 h-3" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {filteredUsers.length === 0 && (
        <Card className="mt-6">
          <CardContent className="text-center py-12">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">لا يوجد مستخدمين</h3>
            <p className="text-gray-600 mb-6">لم يتم العثور على مستخدمين تطابق البحث الحالي</p>
            <Button 
              onClick={() => setSearchTerm('')}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              إعادة تعيين البحث
            </Button>
          </CardContent>
        </Card>
      )}
    </DashboardLayout>
  );
};

export default UsersAdmin;
