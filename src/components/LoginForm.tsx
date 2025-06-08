import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChefHat, Building2, User, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LoginForm = () => {
  const [userType, setUserType] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const userTypes = [
    { 
      value: 'admin', 
      label: 'الإدارة المركزية', 
      description: 'صلاحيات كاملة لإدارة النظام',
      icon: Settings,
      color: 'bg-emerald-500'
    },
    { 
      value: 'technical', 
      label: 'المدير الفني', 
      description: 'مراجعة واعتماد الطلبات',
      icon: User,
      color: 'bg-teal-500'
    },
    { 
      value: 'chef', 
      label: 'شيف الحلويات', 
      description: 'تنفيذ الطلبات المعتمدة',
      icon: ChefHat,
      color: 'bg-orange-400'
    },
    { 
      value: 'branch', 
      label: 'فرع الرياض', 
      description: 'إدارة فرع الرياض',
      icon: Building2,
      color: 'bg-emerald-400'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login attempt:', { userType, email, password });
    
    // حفظ بيانات المستخدم محلياً مع role بدلاً من userType
    const userData = {
      role: userType, // استخدم role بدلاً من userType
      email,
      loginTime: new Date().toISOString()
    };
    localStorage.setItem('currentUser', JSON.stringify(userData));
    
    // توجيه المستخدم حسب نوعه
    switch (userType) {
      case 'admin':
      case 'technical':
        navigate('/dashboard');
        break;
      case 'chef':
        navigate('/chef/dashboard');
        break;
      case 'branch':
        navigate('/branch/dashboard');
        break;
      default:
        navigate('/dashboard');
    }
  };

  const handleQuickLogin = (type: string) => {
    setUserType(type);
    setEmail(`${type}@branches.com`);
    setPassword('123456');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-emerald-50 to-stone-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl w-full flex gap-8">
        {/* النصف الأيسر - نموذج تسجيل الدخول */}
        <div className="flex-1 max-w-md mx-auto">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-emerald-500 p-3 rounded-full">
                <ChefHat className="h-8 w-8 text-white" />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">نظام إدارة فروع الحلويات</h2>
            <p className="text-gray-600">تسهيل الدخول إلى لوحة التحكم</p>
          </div>

          <Card className="p-8 bg-white/80 backdrop-blur-sm shadow-xl border-emerald-100">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="userType" className="text-right block text-sm font-medium text-gray-700 mb-2">
                  نوع المستخدم
                </Label>
                <Select value={userType} onValueChange={setUserType}>
                  <SelectTrigger className="w-full border-emerald-200 focus:border-emerald-400">
                    <SelectValue placeholder="اختر نوع المستخدم" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-emerald-200">
                    {userTypes.map((type) => {
                      const Icon = type.icon;
                      return (
                        <SelectItem key={type.value} value={type.value}>
                          <div className="flex items-center gap-3 text-right">
                            <div className={`w-8 h-8 ${type.color} rounded-full flex items-center justify-center`}>
                              <Icon className="w-4 h-4 text-white" />
                            </div>
                            <div>
                              <div className="font-medium">{type.label}</div>
                              <div className="text-sm text-gray-500">{type.description}</div>
                            </div>
                          </div>
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="email" className="text-right block text-sm font-medium text-gray-700 mb-2">
                  البريد الإلكتروني
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ادخل البريد الإلكتروني"
                  className="text-right border-emerald-200 focus:border-emerald-400"
                  required
                />
              </div>

              <div>
                <Label htmlFor="password" className="text-right block text-sm font-medium text-gray-700 mb-2">
                  كلمة المرور
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="ادخل كلمة المرور"
                  className="text-right border-emerald-200 focus:border-emerald-400"
                  required
                />
              </div>

              <Button 
                type="submit" 
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg font-medium shadow-lg"
              >
                تسجيل الدخول
              </Button>
            </form>

            <div className="mt-6 p-4 bg-stone-50 rounded-lg">
              <h3 className="text-sm font-medium text-gray-900 mb-2">ملاحظة مهمة</h3>
              <p className="text-xs text-gray-600 mb-2">
                جميع كلمات المرور التجريبية هي: 123456
              </p>
              <div className="text-xs text-emerald-600">
                اختر نوع المستخدم لملء البيانات تلقائياً
              </div>
            </div>
          </Card>
        </div>

        {/* النصف الأيمن - بطاقات تسجيل الدخول السريع */}
        <div className="flex-1">
          <div className="text-center mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">تسجيل دخول سريع للاختبار</h3>
            <p className="text-gray-600">اختر أحد الحسابات التجريبية للدخول السريع</p>
          </div>

          <div className="space-y-4">
            {userTypes.map((type) => {
              const Icon = type.icon;
              return (
                <Card 
                  key={type.value} 
                  className="p-6 bg-white/70 backdrop-blur-sm border-emerald-100 hover:bg-white/90 transition-all cursor-pointer"
                  onClick={() => handleQuickLogin(type.value)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 ${type.color} rounded-full flex items-center justify-center`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-right">
                        <h4 className="font-bold text-gray-900">{type.label}</h4>
                        <p className="text-sm text-gray-600">{type.description}</p>
                        <p className="text-xs text-emerald-600 mt-1">{type.value}@branches.com</p>
                      </div>
                    </div>
                    <Button 
                      className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleQuickLogin(type.value);
                      }}
                    >
                      اختر
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="mt-6 p-4 bg-emerald-50 rounded-lg">
            <p className="text-sm text-emerald-800 text-center">
              <strong>ملاحظة:</strong> جميع كلمات المرور التجريبية هي: 123456
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
