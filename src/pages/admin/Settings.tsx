
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Save, Globe, Bell, Shield, Database } from 'lucide-react';

const Settings = () => {
  const [settings, setSettings] = useState({
    companyName: 'حلويات الأمل',
    companyEmail: 'info@amal-sweets.com',
    companyPhone: '+966 11 234 5678',
    companyAddress: 'شارع الملك فهد، حي العليا، الرياض',
    notifications: {
      orderAlerts: true,
      stockAlerts: true,
      emailNotifications: true,
      smsNotifications: false,
    },
    system: {
      maintenanceMode: false,
      autoBackup: true,
      sessionTimeout: 60,
      maxOrdersPerDay: 100,
    }
  });

  const handleSave = () => {
    console.log('تم حفظ الإعدادات:', settings);
    alert('تم حفظ الإعدادات بنجاح!');
  };

  return (
    <DashboardLayout title="الإعدادات العامة" subtitle="إدارة إعدادات النظام والشركة">
      <div className="space-y-6">
        <Tabs defaultValue="company" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="company" className="flex items-center gap-2">
              <Globe className="w-4 h-4" />
              <span className="hidden sm:inline">بيانات الشركة</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center gap-2">
              <Bell className="w-4 h-4" />
              <span className="hidden sm:inline">التنبيهات</span>
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              <span className="hidden sm:inline">الأمان</span>
            </TabsTrigger>
            <TabsTrigger value="system" className="flex items-center gap-2">
              <Database className="w-4 h-4" />
              <span className="hidden sm:inline">النظام</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="company" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>بيانات الشركة الأساسية</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">اسم الشركة</label>
                    <Input
                      value={settings.companyName}
                      onChange={(e) => setSettings({
                        ...settings,
                        companyName: e.target.value
                      })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">البريد الإلكتروني</label>
                    <Input
                      type="email"
                      value={settings.companyEmail}
                      onChange={(e) => setSettings({
                        ...settings,
                        companyEmail: e.target.value
                      })}
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">رقم الهاتف</label>
                    <Input
                      value={settings.companyPhone}
                      onChange={(e) => setSettings({
                        ...settings,
                        companyPhone: e.target.value
                      })}
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">العنوان</label>
                  <Textarea
                    value={settings.companyAddress}
                    onChange={(e) => setSettings({
                      ...settings,
                      companyAddress: e.target.value
                    })}
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>إعدادات التنبيهات</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">تنبيهات الطلبات</h3>
                    <p className="text-sm text-gray-600">استقبال تنبيهات عند ورود طلبات جديدة</p>
                  </div>
                  <Switch
                    checked={settings.notifications.orderAlerts}
                    onCheckedChange={(checked) => setSettings({
                      ...settings,
                      notifications: { ...settings.notifications, orderAlerts: checked }
                    })}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">تنبيهات المخزون</h3>
                    <p className="text-sm text-gray-600">تنبيه عند انخفاض مستوى المخزون</p>
                  </div>
                  <Switch
                    checked={settings.notifications.stockAlerts}
                    onCheckedChange={(checked) => setSettings({
                      ...settings,
                      notifications: { ...settings.notifications, stockAlerts: checked }
                    })}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">التنبيهات البريدية</h3>
                    <p className="text-sm text-gray-600">إرسال التنبيهات عبر البريد الإلكتروني</p>
                  </div>
                  <Switch
                    checked={settings.notifications.emailNotifications}
                    onCheckedChange={(checked) => setSettings({
                      ...settings,
                      notifications: { ...settings.notifications, emailNotifications: checked }
                    })}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">الرسائل النصية</h3>
                    <p className="text-sm text-gray-600">إرسال التنبيهات عبر الرسائل النصية</p>
                  </div>
                  <Switch
                    checked={settings.notifications.smsNotifications}
                    onCheckedChange={(checked) => setSettings({
                      ...settings,
                      notifications: { ...settings.notifications, smsNotifications: checked }
                    })}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>إعدادات الأمان</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-medium">كلمة المرور</h3>
                    <Button variant="outline" className="w-full">
                      تغيير كلمة المرور
                    </Button>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="font-medium">المصادقة الثنائية</h3>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-red-100 text-red-800">غير مفعلة</Badge>
                      <Button size="sm" variant="outline">
                        تفعيل
                      </Button>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium mb-4">جلسات نشطة</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium">الجلسة الحالية</div>
                        <div className="text-sm text-gray-600">Chrome - Windows</div>
                      </div>
                      <Badge className="bg-green-100 text-green-800">نشطة</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="system" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>إعدادات النظام</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">وضع الصيانة</h3>
                    <p className="text-sm text-gray-600">إيقاف النظام مؤقتاً للصيانة</p>
                  </div>
                  <Switch
                    checked={settings.system.maintenanceMode}
                    onCheckedChange={(checked) => setSettings({
                      ...settings,
                      system: { ...settings.system, maintenanceMode: checked }
                    })}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">النسخ الاحتياطي التلقائي</h3>
                    <p className="text-sm text-gray-600">إنشاء نسخة احتياطية يومياً</p>
                  </div>
                  <Switch
                    checked={settings.system.autoBackup}
                    onCheckedChange={(checked) => setSettings({
                      ...settings,
                      system: { ...settings.system, autoBackup: checked }
                    })}
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">انتهاء الجلسة (دقيقة)</label>
                    <Input
                      type="number"
                      value={settings.system.sessionTimeout}
                      onChange={(e) => setSettings({
                        ...settings,
                        system: { ...settings.system, sessionTimeout: parseInt(e.target.value) }
                      })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">حد الطلبات اليومي</label>
                    <Input
                      type="number"
                      value={settings.system.maxOrdersPerDay}
                      onChange={(e) => setSettings({
                        ...settings,
                        system: { ...settings.system, maxOrdersPerDay: parseInt(e.target.value) }
                      })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end">
          <Button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700">
            <Save className="w-4 h-4 ml-2" />
            حفظ جميع الإعدادات
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
