
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MapPin, Clock, DollarSign, Truck, Settings } from 'lucide-react';

const BranchSettings = () => {
  const [branchSettings, setBranchSettings] = useState({
    general: {
      allowOnlineOrders: true,
      requireApproval: true,
      maxDailyOrders: 50,
      minOrderValue: 100
    },
    delivery: {
      enableDelivery: true,
      deliveryFee: 15,
      freeDeliveryThreshold: 200,
      maxDeliveryDistance: 20
    },
    operating: {
      openTime: '08:00',
      closeTime: '23:00',
      breakStart: '14:00',
      breakEnd: '16:00',
      workingDays: ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday']
    }
  });

  const branches = [
    { id: 1, name: 'فرع الرياض الرئيسي', status: 'active', orders: 45 },
    { id: 2, name: 'فرع جدة', status: 'active', orders: 32 },
    { id: 3, name: 'فرع الدمام', status: 'maintenance', orders: 0 },
    { id: 4, name: 'فرع مكة المكرمة', status: 'active', orders: 28 },
  ];

  const dayNames = {
    sunday: 'الأحد',
    monday: 'الاثنين',
    tuesday: 'الثلاثاء',
    wednesday: 'الأربعاء',
    thursday: 'الخميس',
    friday: 'الجمعة',
    saturday: 'السبت'
  };

  const handleWorkingDayChange = (day: string, checked: boolean) => {
    setBranchSettings(prev => ({
      ...prev,
      operating: {
        ...prev.operating,
        workingDays: checked
          ? [...prev.operating.workingDays, day]
          : prev.operating.workingDays.filter(d => d !== day)
      }
    }));
  };

  const saveSettings = () => {
    console.log('تم حفظ إعدادات الفروع:', branchSettings);
    alert('تم حفظ الإعدادات بنجاح!');
  };

  return (
    <DashboardLayout title="إعدادات الفروع" subtitle="إدارة إعدادات وسياسات الفروع">
      <div className="space-y-6">
        {/* نظرة عامة على الفروع */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {branches.map((branch) => (
            <Card key={branch.id}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <MapPin className="w-5 h-5 text-emerald-600" />
                  <Badge className={
                    branch.status === 'active' 
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }>
                    {branch.status === 'active' ? 'نشط' : 'صيانة'}
                  </Badge>
                </div>
                <h3 className="font-medium text-gray-900 mb-1">{branch.name}</h3>
                <p className="text-sm text-gray-600">{branch.orders} طلب اليوم</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="general" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="general" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">الإعدادات العامة</span>
            </TabsTrigger>
            <TabsTrigger value="delivery" className="flex items-center gap-2">
              <Truck className="w-4 h-4" />
              <span className="hidden sm:inline">التوصيل</span>
            </TabsTrigger>
            <TabsTrigger value="operating" className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span className="hidden sm:inline">ساعات العمل</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>الإعدادات العامة للفروع</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">السماح بالطلبات الإلكترونية</h3>
                    <p className="text-sm text-gray-600">تمكين الفروع من استقبال طلبات إلكترونية</p>
                  </div>
                  <Switch
                    checked={branchSettings.general.allowOnlineOrders}
                    onCheckedChange={(checked) => setBranchSettings(prev => ({
                      ...prev,
                      general: { ...prev.general, allowOnlineOrders: checked }
                    }))}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">طلب موافقة المدير الفني</h3>
                    <p className="text-sm text-gray-600">جميع الطلبات تحتاج موافقة قبل التنفيذ</p>
                  </div>
                  <Switch
                    checked={branchSettings.general.requireApproval}
                    onCheckedChange={(checked) => setBranchSettings(prev => ({
                      ...prev,
                      general: { ...prev.general, requireApproval: checked }
                    }))}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">الحد الأقصى للطلبات اليومية</label>
                    <Input
                      type="number"
                      value={branchSettings.general.maxDailyOrders}
                      onChange={(e) => setBranchSettings(prev => ({
                        ...prev,
                        general: { ...prev.general, maxDailyOrders: parseInt(e.target.value) }
                      }))}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">الحد الأدنى لقيمة الطلب (ر.س)</label>
                    <Input
                      type="number"
                      value={branchSettings.general.minOrderValue}
                      onChange={(e) => setBranchSettings(prev => ({
                        ...prev,
                        general: { ...prev.general, minOrderValue: parseInt(e.target.value) }
                      }))}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="delivery" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="w-5 h-5" />
                  إعدادات التوصيل
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">تفعيل خدمة التوصيل</h3>
                    <p className="text-sm text-gray-600">السماح للفروع بتقديم خدمة التوصيل</p>
                  </div>
                  <Switch
                    checked={branchSettings.delivery.enableDelivery}
                    onCheckedChange={(checked) => setBranchSettings(prev => ({
                      ...prev,
                      delivery: { ...prev.delivery, enableDelivery: checked }
                    }))}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">رسوم التوصيل (ر.س)</label>
                    <Input
                      type="number"
                      value={branchSettings.delivery.deliveryFee}
                      onChange={(e) => setBranchSettings(prev => ({
                        ...prev,
                        delivery: { ...prev.delivery, deliveryFee: parseInt(e.target.value) }
                      }))}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">توصيل مجاني فوق (ر.س)</label>
                    <Input
                      type="number"
                      value={branchSettings.delivery.freeDeliveryThreshold}
                      onChange={(e) => setBranchSettings(prev => ({
                        ...prev,
                        delivery: { ...prev.delivery, freeDeliveryThreshold: parseInt(e.target.value) }
                      }))}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">أقصى مسافة توصيل (كم)</label>
                    <Input
                      type="number"
                      value={branchSettings.delivery.maxDeliveryDistance}
                      onChange={(e) => setBranchSettings(prev => ({
                        ...prev,
                        delivery: { ...prev.delivery, maxDeliveryDistance: parseInt(e.target.value) }
                      }))}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="operating" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  ساعات العمل
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">بداية العمل</label>
                    <Input
                      type="time"
                      value={branchSettings.operating.openTime}
                      onChange={(e) => setBranchSettings(prev => ({
                        ...prev,
                        operating: { ...prev.operating, openTime: e.target.value }
                      }))}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">نهاية العمل</label>
                    <Input
                      type="time"
                      value={branchSettings.operating.closeTime}
                      onChange={(e) => setBranchSettings(prev => ({
                        ...prev,
                        operating: { ...prev.operating, closeTime: e.target.value }
                      }))}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">بداية الاستراحة</label>
                    <Input
                      type="time"
                      value={branchSettings.operating.breakStart}
                      onChange={(e) => setBranchSettings(prev => ({
                        ...prev,
                        operating: { ...prev.operating, breakStart: e.target.value }
                      }))}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">نهاية الاستراحة</label>
                    <Input
                      type="time"
                      value={branchSettings.operating.breakEnd}
                      onChange={(e) => setBranchSettings(prev => ({
                        ...prev,
                        operating: { ...prev.operating, breakEnd: e.target.value }
                      }))}
                    />
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-4">أيام العمل</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {Object.entries(dayNames).map(([day, name]) => (
                      <div key={day} className="flex items-center justify-between p-3 border rounded-lg">
                        <label className="text-sm font-medium">{name}</label>
                        <Switch
                          checked={branchSettings.operating.workingDays.includes(day)}
                          onCheckedChange={(checked) => handleWorkingDayChange(day, checked)}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end">
          <Button onClick={saveSettings} className="bg-emerald-600 hover:bg-emerald-700">
            <Settings className="w-4 h-4 ml-2" />
            حفظ جميع الإعدادات
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default BranchSettings;
