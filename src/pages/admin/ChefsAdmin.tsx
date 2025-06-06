
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Plus, 
  ChefHat, 
  Mail, 
  Edit3,
  Star,
  Clock,
  CheckCircle
} from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { chefService } from '@/utils/localStorage';

const ChefsAdmin = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const chefs = chefService.getAll();
  
  const filteredChefs = chefs.filter(chef => 
    chef.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    chef.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = [
    { title: 'إجمالي الشيفات', value: chefs.length, color: 'emerald', icon: ChefHat },
    { title: 'شيفات نشطة', value: chefs.filter(c => c.isActive).length, color: 'green', icon: CheckCircle },
    { title: 'متوسط التخصصات', value: '2.3', color: 'blue', icon: Star },
    { title: 'الطلبات النشطة', value: '12', color: 'orange', icon: Clock }
  ];

  return (
    <DashboardLayout 
      title="إدارة الشيفات" 
      subtitle="إدارة شيفات الحلويات والتخصصات"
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
                placeholder="البحث عن شيف..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-10 border-emerald-200 focus:border-emerald-400"
              />
            </div>

            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <Plus className="w-4 h-4 ml-2" />
              إضافة شيف جديد
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Chefs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredChefs.map((chef) => (
          <Card key={chef.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                    <ChefHat className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">{chef.name}</h3>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Mail className="w-4 h-4" />
                      <span className="text-sm">{chef.email}</span>
                    </div>
                  </div>
                </div>
                
                <Badge className={chef.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                  {chef.isActive ? 'نشط' : 'غير نشط'}
                </Badge>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">التخصصات:</h4>
                <div className="flex flex-wrap gap-2">
                  {chef.specialties.map((specialty, index) => (
                    <Badge key={index} className="bg-emerald-50 text-emerald-700 text-xs">
                      {specialty}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button size="sm" variant="outline" className="flex-1 border-emerald-200 text-emerald-700">
                  عرض الطلبات
                </Button>
                <Button size="sm" variant="outline" className="border-blue-200 text-blue-700">
                  <Edit3 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredChefs.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <ChefHat className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد شيفات</h3>
            <p className="text-gray-600 mb-6">لم يتم العثور على شيفات تطابق البحث الحالي</p>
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

export default ChefsAdmin;
