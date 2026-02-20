
import React, { useState, useMemo } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import {
  Calendar, ChefHat, Clock, CheckCircle, AlertTriangle, Plus,
  ArrowLeft, ArrowRight, Users, Package, Factory, Zap, Timer
} from 'lucide-react';
import { initialChefs, type ChefData } from '@/data/chefs';
import { initialDepartments } from '@/data/departments';
import { initialFactoryInventory, type ProductionRequest } from '@/data/inventory';

interface ScheduleSlot {
  id: string;
  chefId: string;
  chefName: string;
  departmentId: string;
  productName: string;
  quantity: number;
  unit: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'scheduled' | 'in_progress' | 'completed' | 'delayed';
  date: string;
  startTime: string;
  endTime: string;
  estimatedMinutes: number;
  notes?: string;
}

const generateSampleSchedule = (): ScheduleSlot[] => {
  const today = new Date();
  const slots: ScheduleSlot[] = [];
  
  const products = [
    { name: 'شابورة حلوه', dept: 'dept_pastries', unit: 'قطعة', chef: initialChefs[0] },
    { name: 'كيكة الشوكولاتة', dept: 'dept_cakes', unit: 'قطعة', chef: initialChefs[1] },
    { name: 'بسبوسة', dept: 'dept_oriental', unit: 'كيلو', chef: initialChefs[2] },
    { name: 'تيراميسو', dept: 'dept_western', unit: 'قطعة', chef: initialChefs[3] },
    { name: 'كنافة', dept: 'dept_oriental', unit: 'كيلو', chef: initialChefs[2] },
    { name: 'معمول', dept: 'dept_pastries', unit: 'كيلو', chef: initialChefs[0] },
    { name: 'كب كيك', dept: 'dept_cakes', unit: 'قطعة', chef: initialChefs[1] },
    { name: 'إكلير', dept: 'dept_western', unit: 'قطعة', chef: initialChefs[3] },
  ];

  for (let d = 0; d < 7; d++) {
    const date = new Date(today);
    date.setDate(date.getDate() + d);
    const dateStr = date.toISOString().split('T')[0];

    const dayProducts = products.filter((_, i) => (i + d) % 3 === 0 || d === 0);
    dayProducts.forEach((p, i) => {
      const startHour = parseInt(p.chef.workingHours.start.split(':')[0]) + i;
      const duration = p.chef.stats.avgTaskDuration;
      const endMinutes = startHour * 60 + duration;
      slots.push({
        id: `slot_${d}_${i}`,
        chefId: p.chef.id,
        chefName: p.chef.name,
        departmentId: p.dept,
        productName: p.name,
        quantity: [50, 25, 15, 20, 30, 40, 35, 28][i % 8],
        unit: p.unit,
        priority: ['high', 'medium', 'urgent', 'low'][i % 4] as ScheduleSlot['priority'],
        status: d === 0 ? (i === 0 ? 'completed' : i === 1 ? 'in_progress' : 'scheduled') : 'scheduled',
        date: dateStr,
        startTime: `${String(startHour).padStart(2, '0')}:00`,
        endTime: `${String(Math.floor(endMinutes / 60)).padStart(2, '0')}:${String(endMinutes % 60).padStart(2, '0')}`,
        estimatedMinutes: duration,
      });
    });
  }
  return slots;
};

const ProductionSchedule = () => {
  const { toast } = useToast();
  const [schedule, setSchedule] = useState<ScheduleSlot[]>(generateSampleSchedule);
  const [currentWeekStart, setCurrentWeekStart] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - d.getDay());
    return d;
  });
  const [selectedDept, setSelectedDept] = useState('all');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [newSlot, setNewSlot] = useState({
    chefId: '', productName: '', quantity: '', unit: 'قطعة',
    priority: 'medium' as ScheduleSlot['priority'],
    startTime: '08:00', estimatedMinutes: '60', notes: ''
  });

  const weekDays = useMemo(() => {
    const days: { date: Date; dateStr: string; label: string; isToday: boolean }[] = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(currentWeekStart);
      d.setDate(d.getDate() + i);
      const today = new Date();
      days.push({
        date: d,
        dateStr: d.toISOString().split('T')[0],
        label: d.toLocaleDateString('ar-SA', { weekday: 'short', day: 'numeric', month: 'short' }),
        isToday: d.toDateString() === today.toDateString(),
      });
    }
    return days;
  }, [currentWeekStart]);

  const navigateWeek = (dir: number) => {
    setCurrentWeekStart(prev => {
      const d = new Date(prev);
      d.setDate(d.getDate() + dir * 7);
      return d;
    });
  };

  const chefCapacity = useMemo(() => {
    return initialChefs.filter(c => c.status === 'active').map(chef => {
      const workStart = parseInt(chef.workingHours.start.split(':')[0]);
      const workEnd = parseInt(chef.workingHours.end.split(':')[0]);
      const totalMinutes = (workEnd - workStart) * 60;
      
      const todayStr = new Date().toISOString().split('T')[0];
      const todaySlots = schedule.filter(s => s.chefId === chef.id && s.date === todayStr);
      const usedMinutes = todaySlots.reduce((sum, s) => sum + s.estimatedMinutes, 0);
      const utilizationPercent = Math.min((usedMinutes / totalMinutes) * 100, 100);
      
      const weekSlots = schedule.filter(s => s.chefId === chef.id && weekDays.some(d => d.dateStr === s.date));
      const completedThisWeek = weekSlots.filter(s => s.status === 'completed').length;
      
      return {
        ...chef,
        totalMinutes,
        usedMinutes,
        availableMinutes: Math.max(totalMinutes - usedMinutes, 0),
        utilizationPercent,
        todayTasks: todaySlots.length,
        weekTasks: weekSlots.length,
        completedThisWeek,
      };
    });
  }, [schedule, weekDays]);

  const filteredSchedule = selectedDept === 'all'
    ? schedule
    : schedule.filter(s => s.departmentId === selectedDept);

  const getPriorityColor = (p: string) => {
    switch (p) {
      case 'urgent': return 'bg-red-500 text-white';
      case 'high': return 'bg-orange-500 text-white';
      case 'medium': return 'bg-blue-500 text-white';
      default: return 'bg-gray-400 text-white';
    }
  };

  const getStatusColor = (s: string) => {
    switch (s) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in_progress': return 'bg-yellow-100 text-yellow-800';
      case 'delayed': return 'bg-red-100 text-red-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  const getStatusLabel = (s: string) => {
    switch (s) {
      case 'completed': return 'مكتمل';
      case 'in_progress': return 'قيد التنفيذ';
      case 'delayed': return 'متأخر';
      default: return 'مجدول';
    }
  };

  const handleAddSlot = () => {
    if (!newSlot.chefId || !newSlot.productName || !newSlot.quantity || !selectedDate) {
      toast({ title: 'خطأ', description: 'يرجى ملء جميع الحقول المطلوبة', variant: 'destructive' });
      return;
    }
    const chef = initialChefs.find(c => c.id === newSlot.chefId);
    if (!chef) return;
    const est = parseInt(newSlot.estimatedMinutes);
    const startH = parseInt(newSlot.startTime.split(':')[0]);
    const startM = parseInt(newSlot.startTime.split(':')[1] || '0');
    const endMinutes = startH * 60 + startM + est;

    const slot: ScheduleSlot = {
      id: `slot_new_${Date.now()}`,
      chefId: chef.id,
      chefName: chef.name,
      departmentId: chef.departmentId,
      productName: newSlot.productName,
      quantity: parseInt(newSlot.quantity),
      unit: newSlot.unit,
      priority: newSlot.priority,
      status: 'scheduled',
      date: selectedDate,
      startTime: newSlot.startTime,
      endTime: `${String(Math.floor(endMinutes / 60)).padStart(2, '0')}:${String(endMinutes % 60).padStart(2, '0')}`,
      estimatedMinutes: est,
      notes: newSlot.notes,
    };
    setSchedule(prev => [...prev, slot]);
    setShowAddDialog(false);
    setNewSlot({ chefId: '', productName: '', quantity: '', unit: 'قطعة', priority: 'medium', startTime: '08:00', estimatedMinutes: '60', notes: '' });
    toast({ title: 'تمت إضافة المهمة للجدول', description: `${newSlot.productName} - ${chef.name}` });
  };

  const handleStartSlot = (slotId: string) => {
    setSchedule(prev => prev.map(s => s.id === slotId ? { ...s, status: 'in_progress' as const } : s));
    toast({ title: 'تم بدء المهمة' });
  };

  const handleCompleteSlot = (slotId: string) => {
    setSchedule(prev => prev.map(s => s.id === slotId ? { ...s, status: 'completed' as const } : s));
    toast({ title: 'تم إكمال المهمة بنجاح' });
  };

  const todayStr = new Date().toISOString().split('T')[0];
  const todaySchedule = filteredSchedule.filter(s => s.date === todayStr);
  const todayCompleted = todaySchedule.filter(s => s.status === 'completed').length;
  const todayInProgress = todaySchedule.filter(s => s.status === 'in_progress').length;

  return (
    <DashboardLayout title="جدولة الإنتاج" subtitle="تقويم يومي وأسبوعي مع توزيع المهام حسب القدرة الإنتاجية">
      <div className="space-y-6">
        {/* ملخص اليوم */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <Card><CardContent className="p-4 text-center">
            <Calendar className="w-8 h-8 mx-auto mb-2 text-blue-500" />
            <p className="text-2xl font-bold">{todaySchedule.length}</p>
            <p className="text-sm text-muted-foreground">مهام اليوم</p>
          </CardContent></Card>
          <Card><CardContent className="p-4 text-center">
            <Timer className="w-8 h-8 mx-auto mb-2 text-yellow-500" />
            <p className="text-2xl font-bold text-yellow-600">{todayInProgress}</p>
            <p className="text-sm text-muted-foreground">قيد التنفيذ</p>
          </CardContent></Card>
          <Card><CardContent className="p-4 text-center">
            <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-500" />
            <p className="text-2xl font-bold text-green-600">{todayCompleted}</p>
            <p className="text-sm text-muted-foreground">مكتملة</p>
          </CardContent></Card>
          <Card><CardContent className="p-4 text-center">
            <Users className="w-8 h-8 mx-auto mb-2 text-purple-500" />
            <p className="text-2xl font-bold text-purple-600">{chefCapacity.length}</p>
            <p className="text-sm text-muted-foreground">شيفات نشطين</p>
          </CardContent></Card>
          <Card><CardContent className="p-4 text-center">
            <Zap className="w-8 h-8 mx-auto mb-2 text-emerald-500" />
            <p className="text-2xl font-bold text-emerald-600">
              {chefCapacity.length > 0 ? Math.round(chefCapacity.reduce((s, c) => s + c.utilizationPercent, 0) / chefCapacity.length) : 0}%
            </p>
            <p className="text-sm text-muted-foreground">معدل الاستغلال</p>
          </CardContent></Card>
        </div>

        {/* أدوات التحكم */}
        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={() => { setSelectedDate(todayStr); setShowAddDialog(true); }}>
            <Plus className="w-4 h-4 ml-2" />جدولة مهمة جديدة
          </Button>
          <Select value={selectedDept} onValueChange={setSelectedDept}>
            <SelectTrigger className="w-44"><SelectValue placeholder="جميع الأقسام" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">جميع الأقسام</SelectItem>
              {initialDepartments.map(d => <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        <Tabs defaultValue="weekly" className="space-y-4">
          <TabsList>
            <TabsTrigger value="weekly">الأسبوعي</TabsTrigger>
            <TabsTrigger value="daily">اليومي</TabsTrigger>
            <TabsTrigger value="capacity">القدرة الإنتاجية</TabsTrigger>
          </TabsList>

          {/* التقويم الأسبوعي */}
          <TabsContent value="weekly" className="space-y-4">
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <Button variant="outline" size="icon" onClick={() => navigateWeek(-1)}><ArrowRight className="w-4 h-4" /></Button>
                  <CardTitle className="text-lg">
                    {weekDays[0]?.date.toLocaleDateString('ar-SA', { month: 'long', year: 'numeric' })}
                  </CardTitle>
                  <Button variant="outline" size="icon" onClick={() => navigateWeek(1)}><ArrowLeft className="w-4 h-4" /></Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-2">
                  {weekDays.map(day => {
                    const daySlots = filteredSchedule.filter(s => s.date === day.dateStr);
                    return (
                      <div key={day.dateStr} className={`border rounded-lg p-2 min-h-[200px] ${day.isToday ? 'border-primary bg-primary/5' : 'border-border'}`}>
                        <div className={`text-center text-sm font-medium mb-2 pb-1 border-b ${day.isToday ? 'text-primary' : ''}`}>
                          {day.label}
                        </div>
                        <div className="space-y-1">
                          {daySlots.map(slot => (
                            <div
                              key={slot.id}
                              className={`p-1.5 rounded text-xs cursor-pointer hover:opacity-80 transition-opacity ${
                                slot.status === 'completed' ? 'bg-green-50 border border-green-200' :
                                slot.status === 'in_progress' ? 'bg-yellow-50 border border-yellow-200' :
                                'bg-blue-50 border border-blue-200'
                              }`}
                            >
                              <div className="font-medium truncate">{slot.productName}</div>
                              <div className="text-muted-foreground flex items-center gap-1">
                                <ChefHat className="w-3 h-3" />{slot.chefName.split(' ')[0]}
                              </div>
                              <div className="flex items-center justify-between mt-0.5">
                                <span>{slot.startTime}</span>
                                <Badge className={`text-[10px] px-1 py-0 ${getPriorityColor(slot.priority)}`}>
                                  {slot.priority === 'urgent' ? 'عاجل' : slot.priority === 'high' ? 'عالي' : slot.priority === 'medium' ? 'متوسط' : 'منخفض'}
                                </Badge>
                              </div>
                            </div>
                          ))}
                          {daySlots.length === 0 && (
                            <p className="text-center text-muted-foreground text-xs py-4">لا مهام</p>
                          )}
                        </div>
                        <Button
                          variant="ghost" size="sm"
                          className="w-full mt-1 h-6 text-xs"
                          onClick={() => { setSelectedDate(day.dateStr); setShowAddDialog(true); }}
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* العرض اليومي */}
          <TabsContent value="daily" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  جدول اليوم - {new Date().toLocaleDateString('ar-SA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {initialChefs.filter(c => c.status === 'active').map(chef => {
                    const chefSlots = todaySchedule.filter(s => s.chefId === chef.id);
                    const dept = initialDepartments.find(d => d.id === chef.departmentId);
                    return (
                      <Card key={chef.id} className="border">
                        <CardHeader className="py-3 px-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold" style={{ backgroundColor: dept?.color || '#666' }}>
                                {chef.name.charAt(0)}
                              </div>
                              <div>
                                <p className="font-semibold">{chef.name}</p>
                                <p className="text-xs text-muted-foreground">{dept?.name} • {chef.workingHours.start} - {chef.workingHours.end}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline">{chefSlots.length} مهام</Badge>
                              <Badge className={chefSlots.every(s => s.status === 'completed') && chefSlots.length > 0 ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}>
                                {chefSlots.filter(s => s.status === 'completed').length}/{chefSlots.length} مكتملة
                              </Badge>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="py-2 px-4">
                          {chefSlots.length === 0 ? (
                            <p className="text-muted-foreground text-sm text-center py-2">لا توجد مهام مجدولة</p>
                          ) : (
                            <div className="space-y-2">
                              {chefSlots.map(slot => (
                                <div key={slot.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                                  <div className="flex items-center gap-3">
                                    <div className="text-center min-w-[60px]">
                                      <p className="text-sm font-mono font-bold">{slot.startTime}</p>
                                      <p className="text-xs text-muted-foreground">{slot.endTime}</p>
                                    </div>
                                    <div className="border-r pr-3 mr-1">
                                      <p className="font-medium">{slot.productName}</p>
                                      <p className="text-sm text-muted-foreground">{slot.quantity} {slot.unit} • {slot.estimatedMinutes} دقيقة</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Badge className={getPriorityColor(slot.priority)}>
                                      {slot.priority === 'urgent' ? 'عاجل' : slot.priority === 'high' ? 'عالي' : 'متوسط'}
                                    </Badge>
                                    <Badge className={getStatusColor(slot.status)}>{getStatusLabel(slot.status)}</Badge>
                                    {slot.status === 'scheduled' && (
                                      <Button size="sm" variant="outline" onClick={() => handleStartSlot(slot.id)}>
                                        <Timer className="w-4 h-4 ml-1" />بدء
                                      </Button>
                                    )}
                                    {slot.status === 'in_progress' && (
                                      <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => handleCompleteSlot(slot.id)}>
                                        <CheckCircle className="w-4 h-4 ml-1" />إكمال
                                      </Button>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* القدرة الإنتاجية */}
          <TabsContent value="capacity" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {chefCapacity.map(chef => {
                const dept = initialDepartments.find(d => d.id === chef.departmentId);
                return (
                  <Card key={chef.id}>
                    <CardContent className="p-5">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg" style={{ backgroundColor: dept?.color || '#666' }}>
                          {chef.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="font-bold">{chef.name}</h3>
                            <Badge variant="outline">{dept?.name}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">
                            {chef.specialty} • {chef.experienceYears} سنوات خبرة
                          </p>

                          {/* شريط الاستغلال */}
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>استغلال اليوم</span>
                              <span className={chef.utilizationPercent > 90 ? 'text-red-600 font-bold' : chef.utilizationPercent > 70 ? 'text-yellow-600' : 'text-green-600'}>
                                {Math.round(chef.utilizationPercent)}%
                              </span>
                            </div>
                            <Progress value={chef.utilizationPercent} className="h-3" />
                            <div className="flex justify-between text-xs text-muted-foreground">
                              <span>مستخدم: {chef.usedMinutes} دقيقة</span>
                              <span>متاح: {chef.availableMinutes} دقيقة</span>
                            </div>
                          </div>

                          <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t">
                            <div className="text-center">
                              <p className="text-lg font-bold">{chef.todayTasks}</p>
                              <p className="text-xs text-muted-foreground">مهام اليوم</p>
                            </div>
                            <div className="text-center">
                              <p className="text-lg font-bold">{chef.weekTasks}</p>
                              <p className="text-xs text-muted-foreground">مهام الأسبوع</p>
                            </div>
                            <div className="text-center">
                              <p className="text-lg font-bold">{chef.completedThisWeek}</p>
                              <p className="text-xs text-muted-foreground">مكتملة</p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between mt-3 pt-2 border-t text-xs text-muted-foreground">
                            <span>ساعات العمل: {chef.workingHours.start} - {chef.workingHours.end}</span>
                            <span>التقييم: ⭐ {chef.stats.avgRating}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Dialog إضافة مهمة */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>جدولة مهمة إنتاج</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>التاريخ</Label>
              <Input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} />
            </div>
            <div>
              <Label>الشيف *</Label>
              <Select value={newSlot.chefId} onValueChange={v => setNewSlot({...newSlot, chefId: v})}>
                <SelectTrigger><SelectValue placeholder="اختر الشيف" /></SelectTrigger>
                <SelectContent>
                  {initialChefs.filter(c => c.status === 'active').map(chef => {
                    const cap = chefCapacity.find(c => c.id === chef.id);
                    return (
                      <SelectItem key={chef.id} value={chef.id}>
                        {chef.name} - متاح: {cap?.availableMinutes || 0} دقيقة
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>المنتج *</Label>
              <Input value={newSlot.productName} onChange={e => setNewSlot({...newSlot, productName: e.target.value})} placeholder="اسم المنتج" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>الكمية *</Label>
                <Input type="number" value={newSlot.quantity} onChange={e => setNewSlot({...newSlot, quantity: e.target.value})} />
              </div>
              <div>
                <Label>الوحدة</Label>
                <Select value={newSlot.unit} onValueChange={v => setNewSlot({...newSlot, unit: v})}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="قطعة">قطعة</SelectItem>
                    <SelectItem value="كيلو">كيلو</SelectItem>
                    <SelectItem value="صينية">صينية</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>وقت البدء</Label>
                <Input type="time" value={newSlot.startTime} onChange={e => setNewSlot({...newSlot, startTime: e.target.value})} />
              </div>
              <div>
                <Label>المدة (دقيقة)</Label>
                <Input type="number" value={newSlot.estimatedMinutes} onChange={e => setNewSlot({...newSlot, estimatedMinutes: e.target.value})} />
              </div>
            </div>
            <div>
              <Label>الأولوية</Label>
              <Select value={newSlot.priority} onValueChange={(v: ScheduleSlot['priority']) => setNewSlot({...newSlot, priority: v})}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">منخفض</SelectItem>
                  <SelectItem value="medium">متوسط</SelectItem>
                  <SelectItem value="high">عالي</SelectItem>
                  <SelectItem value="urgent">عاجل</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>ملاحظات</Label>
              <Textarea value={newSlot.notes} onChange={e => setNewSlot({...newSlot, notes: e.target.value})} placeholder="ملاحظات إضافية" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>إلغاء</Button>
            <Button onClick={handleAddSlot}>إضافة للجدول</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default ProductionSchedule;
