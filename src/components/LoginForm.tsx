
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const LoginForm = () => {
  const [userType, setUserType] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const userTypes = [
    { value: 'admin', label: 'الإدارة المركزية', description: 'صلاحيات كاملة لإدارة النظام' },
    { value: 'technical', label: 'المدير الفني', description: 'مراجعة واعتماد الطلبات' },
    { value: 'chef', label: 'شيف الحلويات', description: 'تنفيذ الطلبات المعتمدة' },
    { value: 'branch', label: 'فرع الرياض', description: 'إدارة فرع الرياض' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login attempt:', { userType, email, password });
    // Here you would handle the login logic
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-teal-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">تسجيل دخول سريع للاختبار</h2>
          <p className="text-gray-600">اختر أحد الحسابات التجريبية للدخول السريع</p>
        </div>

        <Card className="p-8 bg-white shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="userType" className="text-right block text-sm font-medium text-gray-700 mb-2">
                نوع المستخدم
              </Label>
              <Select value={userType} onValueChange={setUserType}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="اختر نوع المستخدم" />
                </SelectTrigger>
                <SelectContent>
                  {userTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      <div className="text-right">
                        <div className="font-medium">{type.label}</div>
                        <div className="text-sm text-gray-500">{type.description}</div>
                      </div>
                    </SelectItem>
                  ))}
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
                className="text-right"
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
                className="text-right"
                required
              />
            </div>

            <Button 
              type="submit" 
              className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-lg font-medium"
            >
              تسجيل الدخول
            </Button>
          </form>

          <div className="mt-6 p-4 bg-orange-50 rounded-lg">
            <h3 className="text-sm font-medium text-gray-900 mb-2">نظام إدارة فروع الحلويات</h3>
            <p className="text-xs text-gray-600">
              تسهيل الدخول إلى لوحة التحكم
            </p>
            <div className="text-xs text-teal-600 mt-2">
              ملاحظة: جميع كلمات المرور التجريبية هي: 123456
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default LoginForm;
