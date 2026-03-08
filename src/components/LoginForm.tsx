import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChefHat, Building2, User, Settings, ShoppingCart, Package, CreditCard, Truck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAljoudiaStore } from '@/store/aljoudiaStore';
import { useToast } from '@/hooks/use-toast';

const LoginForm = () => {
  const [userType, setUserType] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { toast } = useToast();
  const login = useAljoudiaStore(state => state.login);
  const currentUser = useAljoudiaStore(state => state.currentUser);
  const initializeSampleData = useAljoudiaStore(state => state.initializeSampleData);
  const users = useAljoudiaStore(state => state.users);

  // Initialize sample data if no users exist
  useEffect(() => {
    if (users.length === 0) {
      initializeSampleData();
    }
  }, [users.length, initializeSampleData]);

  // Redirect if already logged in
  useEffect(() => {
    if (currentUser) {
      const dashboard = getDashboard(currentUser.role);
      navigate(dashboard);
    }
  }, [currentUser, navigate]);

  const getDashboard = (role: string) => {
    switch (role) {
      case 'admin': return '/dashboard';
      case 'technical': return '/technical/dashboard';
      case 'chef': return '/chef/dashboard';
      case 'branch_manager':
      case 'cashier':
      case 'inventory_staff':
        return '/branch/dashboard';
      case 'sales':
        return '/sales/portal';
      case 'accountant':
        return '/accountant/dashboard';
      case 'wholesale':
        return '/wholesale-portal';
      default: return '/dashboard';
    }
  };

  const userTypes = [
    { value: 'admin', label: 'الإدارة المركزية', description: 'صلاحيات كاملة لإدارة النظام', icon: Settings, color: 'bg-emerald-500', email: 'admin@aljoudia.com' },
    { value: 'technical', label: 'المدير الفني', description: 'مراجعة واعتماد الطلبات والإنتاج', icon: User, color: 'bg-teal-500', email: 'technical@aljoudia.com' },
    { value: 'chef', label: 'شيف الحلويات', description: 'تنفيذ الطلبات المعتمدة', icon: ChefHat, color: 'bg-orange-400', email: 'chef@aljoudia.com' },
    { value: 'branch_manager', label: 'مدير فرع', description: 'إدارة كاملة للفرع والموظفين', icon: Building2, color: 'bg-purple-500', email: 'branch@aljoudia.com' },
    { value: 'cashier', label: 'كاشير', description: 'نقاط البيع والمبيعات اليومية', icon: CreditCard, color: 'bg-indigo-500', email: 'cashier@aljoudia.com' },
    { value: 'sales', label: 'موظف مبيعات', description: 'إدارة طلبات الجملة والعملاء', icon: ShoppingCart, color: 'bg-pink-500', email: 'sales@aljoudia.com' },
    { value: 'inventory_staff', label: 'أمين مخزون', description: 'إدارة مخزون الفرع', icon: Package, color: 'bg-cyan-500', email: 'inventory@aljoudia.com' },
    { value: 'accountant', label: 'المحاسب', description: 'التقارير المالية والفواتير والحسابات', icon: CreditCard, color: 'bg-blue-500', email: 'accountant@aljodia.com' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast({ title: 'خطأ', description: 'يرجى إدخال البريد الإلكتروني وكلمة المرور', variant: 'destructive' });
      return;
    }

    const user = login(email, password);
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      toast({ title: 'تم تسجيل الدخول', description: `مرحباً ${user.name}` });
      navigate(getDashboard(user.role));
    } else {
      toast({ title: 'خطأ في تسجيل الدخول', description: 'البريد الإلكتروني أو كلمة المرور غير صحيحة. تأكد من البيانات وحاول مرة أخرى.', variant: 'destructive' });
    }
  };

  const handleQuickLogin = (type: string) => {
    const selectedType = userTypes.find(t => t.value === type);
    if (selectedType) {
      setUserType(type);
      setEmail(selectedType.email);
      setPassword('123456');
      
      // Auto-submit after setting credentials
      setTimeout(() => {
        const user = useAljoudiaStore.getState().login(selectedType.email, '123456');
        if (user) {
          localStorage.setItem('currentUser', JSON.stringify(user));
          toast({ title: 'تم تسجيل الدخول', description: `مرحباً ${user.name}` });
          navigate(getDashboard(user.role));
        }
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-emerald-50 to-stone-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8" dir="rtl">
      <div className="max-w-6xl w-full flex flex-col lg:flex-row gap-8">
        {/* نموذج تسجيل الدخول */}
        <div className="flex-1 max-w-md mx-auto">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-emerald-500 p-3 rounded-full">
                <ChefHat className="h-8 w-8 text-white" />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">نظام إدارة الجودية</h2>
            <p className="text-gray-600">سجل الدخول للوصول إلى لوحة التحكم</p>
          </div>

          <Card className="p-8 bg-white/80 backdrop-blur-sm shadow-xl border-emerald-100">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="userType" className="block text-sm font-medium text-gray-700 mb-2">
                  نوع المستخدم (اختياري)
                </Label>
                <Select value={userType} onValueChange={(val) => {
                  setUserType(val);
                  const type = userTypes.find(t => t.value === val);
                  if (type) setEmail(type.email);
                }}>
                  <SelectTrigger className="w-full border-emerald-200 focus:border-emerald-400">
                    <SelectValue placeholder="اختر نوع المستخدم" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-emerald-200">
                    {userTypes.map((type) => {
                      const Icon = type.icon;
                      return (
                        <SelectItem key={type.value} value={type.value}>
                          <div className="flex items-center gap-3">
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
                <Label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  البريد الإلكتروني
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ادخل البريد الإلكتروني"
                  className="border-emerald-200 focus:border-emerald-400"
                  required
                />
              </div>

              <div>
                <Label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  كلمة المرور
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="ادخل كلمة المرور"
                  className="border-emerald-200 focus:border-emerald-400"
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

            <div className="mt-4 flex items-center gap-2">
              <Button 
                variant="outline" 
                className="flex-1 text-sm"
                onClick={() => navigate('/wholesale-portal')}
              >
                <Truck className="w-4 h-4 ml-2" />
                بوابة عملاء الجملة
              </Button>
            </div>

            <div className="mt-6 p-4 bg-stone-50 rounded-lg">
              <p className="text-xs text-gray-600 mb-1">
                <strong>كلمة المرور التجريبية:</strong> 123456
              </p>
              <p className="text-xs text-emerald-600">
                اضغط على أي بطاقة للدخول السريع
              </p>
            </div>
          </Card>
        </div>

        {/* بطاقات الدخول السريع */}
        <div className="flex-1">
          <div className="text-center mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">دخول سريع للاختبار</h3>
            <p className="text-gray-600">اختر حساب تجريبي</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {userTypes.map((type) => {
              const Icon = type.icon;
              return (
                <Card 
                  key={type.value} 
                  className={`p-4 bg-white/70 backdrop-blur-sm border-emerald-100 hover:bg-white/90 transition-all cursor-pointer ${userType === type.value ? 'ring-2 ring-emerald-500' : ''}`}
                  onClick={() => handleQuickLogin(type.value)}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 ${type.color} rounded-full flex items-center justify-center shrink-0`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-gray-900 text-sm">{type.label}</h4>
                      <p className="text-xs text-gray-600 truncate">{type.email}</p>
                    </div>
                    <Button 
                      size="sm"
                      className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs shrink-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleQuickLogin(type.value);
                      }}
                    >
                      دخول
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
