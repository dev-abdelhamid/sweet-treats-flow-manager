
import React, { useState, useMemo } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
  ArrowLeft, ArrowRight, Users, Package, Factory, Zap, Timer,
  Play, Pause, RotateCcw, TrendingUp, Truck
} from 'lucide-react';
import { initialChefs, type ChefData } from '@/data/chefs';
import { initialDepartments } from '@/data/departments';
import { initialFactoryInventory } from '@/data/inventory';
import { useAljoudiaStore } from '@/store/aljoudiaStore';

interface ScheduleSlot {
  id: string;
  chefId: string;
  chefName: string;
  departmentId: string;
  productId?: string;
  productName: string;
  quantity: number;
  unit: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'scheduled' | 'in_progress' | 'completed' | 'delayed';
  source: 'admin' | 'technical' | 'chef' | 'auto' | 'branch_order' | 'wholesale' | 'custom_order' | 'low_stock';
  sourceLabel: string;
  branchOrderId?: string;
  productionTaskId?: string;
  date: string;
  startTime: string;
  endTime: string;
  estimatedMinutes: number;
  notes?: string;
  producedQuantity?: number;
}

const ProductionSchedule = () => {
  const { toast } = useToast();
  const {
    productionTasks,
    factoryInventory,
    branchOrders,
    products,
    currentUser,
    completeProductionTask,
    startProductionTask,
    acceptProductionTask,
    getProductionTasks,
    updateFactoryInventory,
  } = useAljoudiaStore();

  // Convert store productionTasks to schedule slots
  const storeSlots = useMemo((): ScheduleSlot[] => {
    const sourceMap: Record<string, { source: ScheduleSlot['source']; label: string }> = {
      branch_restock: { source: 'branch_order', label: 'طلب فرع' },
      internal_production: { source: 'admin', label: 'إنتاج داخلي' },
      wholesale_order: { source: 'wholesale', label: 'طلب جملة' },
      custom_order: { source: 'custom_order', label: 'طلب مخصص' },
      low_stock_auto: { source: 'low_stock', label: 'مخزون منخفض' },
    };
    const statusMap: Record<string, ScheduleSlot['status']> = {
      pending: 'scheduled', assigned: 'scheduled', accepted: 'scheduled',
      in_progress: 'in_progress', completed: 'completed', rejected: 'delayed',
    };
    return productionTasks.map(t => {
      const chef = initialChefs.find(c => c.id === t.chefId);
      const src = sourceMap[t.sourceType] || { source: 'admin', label: t.sourceLabel || 'إنتاج' };
      const dateStr = (t.dueDate || t.createdAt).split('T')[0];
      return {
        id: `store_${t.id}`,
        chefId: t.chefId || '',
        chefName: t.chefName || chef?.name || 'غير مكلف',
        departmentId: t.departmentId,
        productId: t.productId,
        productName: t.productName,
        quantity: t.quantity,
        unit: 'قطعة',
        priority: t.priority as ScheduleSlot['priority'],
        status: statusMap[t.status] || 'scheduled',
        source: src.source,
        sourceLabel: t.sourceLabel || src.label + (t.sourceBranchName ? `: ${t.sourceBranchName}` : ''),
        branchOrderId: t.branchOrderId,
        productionTaskId: t.id,
        date: dateStr,
        startTime: '08:00',
        endTime: '10:00',
        estimatedMinutes: 120,
        producedQuantity: t.producedQuantity,
      };
    });
  }, [productionTasks]);

  const [manualSlots, setManualSlots] = useState<ScheduleSlot[]>(() => {
    const slots: ScheduleSlot[] = [];
    const today = new Date();
    const sampleProducts = [
      { name: 'شابورة حلوه', dept: 'dept_pastries', unit: 'قطعة', chef: initialChefs[0], productId: 'prod_001' },
      { name: 'كيكة الشوكولاتة', dept: 'dept_cakes', unit: 'قطعة', chef: initialChefs[1], productId: 'prod_002' },
      { name: 'بسبوسة', dept: 'dept_oriental', unit: 'كيلو', chef: initialChefs[2], productId: 'prod_003' },
    ];
    for (let d = 0; d < 3; d++) {
      const date = new Date(today);
      date.setDate(date.getDate() + d);
      const dateStr = date.toISOString().split('T')[0];
      if (d === 0) {
        sampleProducts.forEach((p, i) => {
          const startHour = parseInt(p.chef.workingHours.start.split(':')[0]) + i;
          const duration = p.chef.stats.avgTaskDuration;
          const endMinutes = startHour * 60 + duration;
          slots.push({
            id: `slot_${d}_${i}`,
            chefId: p.chef.id, chefName: p.chef.name, departmentId: p.dept,
            productId: p.productId, productName: p.name,
            quantity: [50, 25, 15][i], unit: p.unit,
            priority: (['high', 'medium', 'low'] as const)[i],
            status: i === 0 ? 'completed' : i === 1 ? 'in_progress' : 'scheduled',
            source: 'admin', sourceLabel: 'إنتاج داخلي',
            date: dateStr,
            startTime: `${String(startHour).padStart(2, '0')}:00`,
            endTime: `${String(Math.floor(endMinutes / 60)).padStart(2, '0')}:${String(endMinutes % 60).padStart(2, '0')}`,
            estimatedMinutes: duration,
            producedQuantity: i === 0 ? 50 : undefined,
          });
        });
      }
    }
    return slots;
  });

  // Merge manual + store slots
  const schedule = useMemo(() => {
    const storeIds = new Set(storeSlots.map(s => s.productionTaskId));
    // Don't duplicate if manual slot somehow matches
    return [...manualSlots, ...storeSlots];
  }, [manualSlots, storeSlots]);

  const [currentWeekStart, setCurrentWeekStart] = useState(() => {
    const d = new Date(); d.setDate(d.getDate() - d.getDay()); return d;
  });
  const [selectedDept, setSelectedDept] = useState('all');
  const [selectedSource, setSelectedSource] = useState('all');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showCompleteDialog, setShowCompleteDialog] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<ScheduleSlot | null>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [producedQty, setProducedQty] = useState('');
  const [newSlot, setNewSlot] = useState({
    chefId: '', productName: '', productId: '', quantity: '', unit: 'قطعة',
    priority: 'medium' as ScheduleSlot['priority'],
    source: 'admin' as ScheduleSlot['source'],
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
      const d = new Date(prev); d.setDate(d.getDate() + dir * 7); return d;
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
      return { ...chef, totalMinutes, usedMinutes, availableMinutes: Math.max(totalMinutes - usedMinutes, 0), utilizationPercent, todayTasks: todaySlots.length, weekTasks: weekSlots.length, completedThisWeek };
    });
  }, [schedule, weekDays]);

  const filteredSchedule = schedule.filter(s => {
    const matchesDept = selectedDept === 'all' || s.departmentId === selectedDept;
    const matchesSource = selectedSource === 'all' || s.source === selectedSource;
    return matchesDept && matchesSource;
  });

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
    switch (s) { case 'completed': return 'مكتمل'; case 'in_progress': return 'قيد التنفيذ'; case 'delayed': return 'متأخر'; default: return 'مجدول'; }
  };

  const getSourceColor = (s: string) => {
    switch (s) {
      case 'admin': return 'bg-purple-100 text-purple-800';
      case 'technical': return 'bg-indigo-100 text-indigo-800';
      case 'chef': return 'bg-amber-100 text-amber-800';
      case 'auto': case 'low_stock': return 'bg-cyan-100 text-cyan-800';
      case 'branch_order': return 'bg-emerald-100 text-emerald-800';
      case 'wholesale': return 'bg-orange-100 text-orange-800';
      case 'custom_order': return 'bg-pink-100 text-pink-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getSourceLabel = (s: string) => {
    switch (s) {
      case 'admin': return 'إنتاج داخلي';
      case 'technical': return 'الفنية';
      case 'chef': return 'شيف';
      case 'auto': return 'تلقائي';
      case 'low_stock': return 'مخزون منخفض';
      case 'branch_order': return 'طلب فرع';
      case 'wholesale': return 'طلب جملة';
      case 'custom_order': return 'طلب مخصص';
      default: return s;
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
      chefId: chef.id, chefName: chef.name, departmentId: chef.departmentIds[0],
      productId: newSlot.productId || undefined,
      productName: newSlot.productName, quantity: parseInt(newSlot.quantity),
      unit: newSlot.unit, priority: newSlot.priority,
      source: newSlot.source,
      sourceLabel: getSourceLabel(newSlot.source),
      status: 'scheduled', date: selectedDate, startTime: newSlot.startTime,
      endTime: `${String(Math.floor(endMinutes / 60)).padStart(2, '0')}:${String(endMinutes % 60).padStart(2, '0')}`,
      estimatedMinutes: est, notes: newSlot.notes,
    };
    setManualSlots(prev => [...prev, slot]);
    setShowAddDialog(false);
    setNewSlot({ chefId: '', productName: '', productId: '', quantity: '', unit: 'قطعة', priority: 'medium', source: 'admin', startTime: '08:00', estimatedMinutes: '60', notes: '' });
    toast({ title: 'تمت إضافة المهمة للجدول', description: `${newSlot.productName} - ${chef.name}` });
  };

  const handleStartSlot = (slotId: string) => {
    // If it's a store production task, use the store method
    const slot = schedule.find(s => s.id === slotId);
    if (slot?.productionTaskId) {
      startProductionTask(slot.productionTaskId);
    } else {
      setManualSlots(prev => prev.map(s => s.id === slotId ? { ...s, status: 'in_progress' as const } : s));
    }
    toast({ title: 'تم بدء المهمة' });
  };

  const handleOpenComplete = (slot: ScheduleSlot) => {
    setSelectedSlot(slot);
    setProducedQty(String(slot.quantity));
    setShowCompleteDialog(true);
  };

  const handleCompleteSlot = () => {
    if (!selectedSlot) return;
    const qty = parseInt(producedQty) || selectedSlot.quantity;

    if (selectedSlot.productionTaskId) {
      // Store production task - use store method (handles inventory + notifications)
      const task = productionTasks.find(t => t.id === selectedSlot.productionTaskId);
      if (task) {
        // Update produced quantity first
        const store = useAljoudiaStore.getState();
        store.productionTasks.forEach(t => {
          if (t.id === selectedSlot.productionTaskId) {
            t.producedQuantity = qty;
          }
        });
        completeProductionTask(selectedSlot.productionTaskId);
      }
    } else {
      // Manual slot
      setManualSlots(prev => prev.map(s =>
        s.id === selectedSlot.id ? { ...s, status: 'completed' as const, producedQuantity: qty } : s
      ));
      // Update factory inventory
      if (selectedSlot.productId) {
        const existing = factoryInventory.find(f => f.productId === selectedSlot.productId);
        if (existing) {
          updateFactoryInventory(selectedSlot.productId, existing.quantity + qty);
        }
      }
    }

    setShowCompleteDialog(false);
    setSelectedSlot(null);
    toast({
      title: '✅ تم إكمال الإنتاج وتحديث المخزون',
      description: `تمت إضافة ${qty} ${selectedSlot.unit} من ${selectedSlot.productName} إلى مخزون المصنع`,
    });
  };

  const todayStr = new Date().toISOString().split('T')[0];
  const todaySchedule = filteredSchedule.filter(s => s.date === todayStr);
  const todayCompleted = todaySchedule.filter(s => s.status === 'completed').length;
  const todayInProgress = todaySchedule.filter(s => s.status === 'in_progress').length;

  // Inventory alerts
  const lowStockProducts = initialFactoryInventory.filter(i => i.currentQuantity <= i.reorderPoint);

  return (
    <DashboardLayout title="جدولة الإنتاج" subtitle="تقويم يومي وأسبوعي مع توزيع المهام حسب القدرة الإنتاجية وتسجيل الإنتاج بالمخزون">
      <div className="space-y-6">
        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
          <Card><CardContent className="p-3 text-center">
            <Calendar className="w-7 h-7 mx-auto mb-1 text-blue-500" />
            <p className="text-xl font-bold">{todaySchedule.length}</p>
            <p className="text-xs text-muted-foreground">مهام اليوم</p>
          </CardContent></Card>
          <Card><CardContent className="p-3 text-center">
            <Timer className="w-7 h-7 mx-auto mb-1 text-yellow-500" />
            <p className="text-xl font-bold text-yellow-600">{todayInProgress}</p>
            <p className="text-xs text-muted-foreground">قيد التنفيذ</p>
          </CardContent></Card>
          <Card><CardContent className="p-3 text-center">
            <CheckCircle className="w-7 h-7 mx-auto mb-1 text-green-500" />
            <p className="text-xl font-bold text-green-600">{todayCompleted}</p>
            <p className="text-xs text-muted-foreground">مكتملة</p>
          </CardContent></Card>
          <Card><CardContent className="p-3 text-center">
            <Users className="w-7 h-7 mx-auto mb-1 text-purple-500" />
            <p className="text-xl font-bold text-purple-600">{chefCapacity.length}</p>
            <p className="text-xs text-muted-foreground">شيفات نشطين</p>
          </CardContent></Card>
          <Card><CardContent className="p-3 text-center">
            <Zap className="w-7 h-7 mx-auto mb-1 text-emerald-500" />
            <p className="text-xl font-bold text-emerald-600">
              {chefCapacity.length > 0 ? Math.round(chefCapacity.reduce((s, c) => s + c.utilizationPercent, 0) / chefCapacity.length) : 0}%
            </p>
            <p className="text-xs text-muted-foreground">معدل الاستغلال</p>
          </CardContent></Card>
          <Card className={lowStockProducts.length > 0 ? 'border-red-300 bg-red-50' : ''}><CardContent className="p-3 text-center">
            <AlertTriangle className={`w-7 h-7 mx-auto mb-1 ${lowStockProducts.length > 0 ? 'text-red-500' : 'text-gray-400'}`} />
            <p className="text-xl font-bold text-red-600">{lowStockProducts.length}</p>
            <p className="text-xs text-muted-foreground">مخزون منخفض</p>
          </CardContent></Card>
        </div>

        {/* Low Stock Alert */}
        {lowStockProducts.length > 0 && (
          <Card className="border-orange-300 bg-orange-50">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5" />
                <div className="flex-1">
                  <p className="font-semibold text-orange-800 mb-1">منتجات تحتاج إنتاج عاجل</p>
                  <div className="flex flex-wrap gap-2">
                    {lowStockProducts.map(p => (
                      <Badge key={p.id} variant="outline" className="border-orange-300 text-orange-700">
                        {p.productName}: {p.currentQuantity}/{p.minStock} {p.unit}
                      </Badge>
                    ))}
                  </div>
                </div>
                <Button size="sm" variant="outline" className="border-orange-300" onClick={() => {
                  setSelectedDate(todayStr);
                  setShowAddDialog(true);
                }}>
                  <Plus className="w-4 h-4 ml-1" />جدولة إنتاج
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={() => { setSelectedDate(todayStr); setShowAddDialog(true); }}>
            <Plus className="w-4 h-4 ml-2" />جدولة مهمة جديدة
          </Button>
          <Select value={selectedDept} onValueChange={setSelectedDept}>
            <SelectTrigger className="w-40"><SelectValue placeholder="جميع الأقسام" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">جميع الأقسام</SelectItem>
              {initialDepartments.map(d => <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={selectedSource} onValueChange={setSelectedSource}>
            <SelectTrigger className="w-40"><SelectValue placeholder="جميع المصادر" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">جميع المصادر</SelectItem>
              <SelectItem value="admin">إنتاج داخلي</SelectItem>
              <SelectItem value="branch_order">طلب فرع</SelectItem>
              <SelectItem value="wholesale">طلب جملة</SelectItem>
              <SelectItem value="custom_order">طلب مخصص</SelectItem>
              <SelectItem value="low_stock">مخزون منخفض</SelectItem>
              <SelectItem value="branch_order">طلب فرع</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Tabs defaultValue="weekly" className="space-y-4">
          <TabsList>
            <TabsTrigger value="weekly">الأسبوعي</TabsTrigger>
            <TabsTrigger value="daily">اليومي</TabsTrigger>
            <TabsTrigger value="capacity">القدرة الإنتاجية</TabsTrigger>
            <TabsTrigger value="requests">طلبات الإنتاج</TabsTrigger>
          </TabsList>

          {/* Weekly Calendar */}
          <TabsContent value="weekly" className="space-y-4">
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <Button variant="outline" size="icon" onClick={() => navigateWeek(-1)}><ArrowRight className="w-4 h-4" /></Button>
                  <CardTitle className="text-lg">{weekDays[0]?.date.toLocaleDateString('ar-SA', { month: 'long', year: 'numeric' })}</CardTitle>
                  <Button variant="outline" size="icon" onClick={() => navigateWeek(1)}><ArrowLeft className="w-4 h-4" /></Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-2">
                  {weekDays.map(day => {
                    const daySlots = filteredSchedule.filter(s => s.date === day.dateStr);
                    return (
                      <div key={day.dateStr} className={`border rounded-lg p-2 min-h-[220px] ${day.isToday ? 'border-primary bg-primary/5' : 'border-border'}`}>
                        <div className={`text-center text-sm font-medium mb-2 pb-1 border-b ${day.isToday ? 'text-primary' : ''}`}>
                          {day.label}
                          <span className="block text-xs text-muted-foreground">{daySlots.length} مهام</span>
                        </div>
                        <div className="space-y-1">
                          {daySlots.slice(0, 5).map(slot => (
                            <div key={slot.id} className={`p-1.5 rounded text-xs cursor-pointer hover:opacity-80 transition-opacity ${
                              slot.status === 'completed' ? 'bg-green-50 border border-green-200' :
                              slot.status === 'in_progress' ? 'bg-yellow-50 border border-yellow-200' :
                              'bg-blue-50 border border-blue-200'
                            }`}>
                              <div className="font-medium truncate">{slot.productName}</div>
                              <div className="text-muted-foreground flex items-center gap-1">
                                <ChefHat className="w-3 h-3" />{slot.chefName.split(' ')[0]}
                              </div>
                              <div className="flex items-center justify-between mt-0.5">
                                <Badge className={`text-[9px] px-1 py-0 ${getSourceColor(slot.source)}`}>
                                  {getSourceLabel(slot.source)}
                                </Badge>
                                <Badge className={`text-[9px] px-1 py-0 ${getPriorityColor(slot.priority)}`}>
                                  {slot.priority === 'urgent' ? 'عاجل' : slot.priority === 'high' ? 'عالي' : 'متوسط'}
                                </Badge>
                              </div>
                            </div>
                          ))}
                          {daySlots.length > 5 && (
                            <p className="text-center text-xs text-muted-foreground">+{daySlots.length - 5} أخرى</p>
                          )}
                          {daySlots.length === 0 && <p className="text-center text-muted-foreground text-xs py-4">لا مهام</p>}
                        </div>
                        <Button variant="ghost" size="sm" className="w-full mt-1 h-6 text-xs"
                          onClick={() => { setSelectedDate(day.dateStr); setShowAddDialog(true); }}>
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Daily View */}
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
const dept = initialDepartments.find(d => chef.departmentIds.includes(d.id));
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
                                      <p className="text-sm text-muted-foreground">
                                        {slot.quantity} {slot.unit} • {slot.estimatedMinutes} دقيقة
                                        {slot.producedQuantity != null && <span className="text-green-600 font-medium"> • أُنتج: {slot.producedQuantity}</span>}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Badge className={getSourceColor(slot.source)}>{getSourceLabel(slot.source)}</Badge>
                                    <Badge className={getPriorityColor(slot.priority)}>
                                      {slot.priority === 'urgent' ? 'عاجل' : slot.priority === 'high' ? 'عالي' : 'متوسط'}
                                    </Badge>
                                    <Badge className={getStatusColor(slot.status)}>{getStatusLabel(slot.status)}</Badge>
                                    {slot.status === 'scheduled' && (
                                      <Button size="sm" variant="outline" onClick={() => handleStartSlot(slot.id)}>
                                        <Play className="w-4 h-4 ml-1" />بدء
                                      </Button>
                                    )}
                                    {slot.status === 'in_progress' && (
                                      <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => handleOpenComplete(slot)}>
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

          {/* Capacity */}
          <TabsContent value="capacity" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {chefCapacity.map(chef => {
const dept = initialDepartments.find(d => chef.departmentIds?.includes(d.id));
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
                          <p className="text-sm text-muted-foreground mb-3">{chef.specialty} • {chef.experienceYears} سنوات خبرة</p>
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
                            <div className="text-center"><p className="text-lg font-bold">{chef.todayTasks}</p><p className="text-xs text-muted-foreground">مهام اليوم</p></div>
                            <div className="text-center"><p className="text-lg font-bold">{chef.weekTasks}</p><p className="text-xs text-muted-foreground">مهام الأسبوع</p></div>
                            <div className="text-center"><p className="text-lg font-bold">{chef.completedThisWeek}</p><p className="text-xs text-muted-foreground">مكتملة</p></div>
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

          {/* Production Requests - from all sources */}
          <TabsContent value="requests" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Factory className="w-5 h-5" />
                  طلبات الإنتاج الداخلية
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">طلبات من الإدارة العامة / الإدارة الفنية / الشيفات / النظام التلقائي</p>
                <div className="space-y-3">
                  {schedule.filter(s => s.status !== 'completed').sort((a, b) => {
                    const prio = { urgent: 0, high: 1, medium: 2, low: 3 };
                    return (prio[a.priority] || 3) - (prio[b.priority] || 3);
                  }).map(slot => (
                    <div key={slot.id} className="flex items-center justify-between p-4 rounded-lg border hover:shadow-sm transition-shadow">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: initialDepartments.find(d => d.id === slot.departmentId)?.color || '#666', color: '#fff' }}>
                          <Package className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-semibold">{slot.productName}</p>
                          <p className="text-sm text-muted-foreground">
                            {slot.chefName} • {slot.quantity} {slot.unit} • {slot.date}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getSourceColor(slot.source)}>{getSourceLabel(slot.source)}</Badge>
                        <Badge className={getPriorityColor(slot.priority)}>
                          {slot.priority === 'urgent' ? 'عاجل' : slot.priority === 'high' ? 'عالي' : slot.priority === 'medium' ? 'متوسط' : 'منخفض'}
                        </Badge>
                        <Badge className={getStatusColor(slot.status)}>{getStatusLabel(slot.status)}</Badge>
                        {slot.status === 'scheduled' && (
                          <Button size="sm" variant="outline" onClick={() => handleStartSlot(slot.id)}>
                            <Play className="w-4 h-4 ml-1" />بدء
                          </Button>
                        )}
                        {slot.status === 'in_progress' && (
                          <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => handleOpenComplete(slot)}>
                            <CheckCircle className="w-4 h-4 ml-1" />إكمال وتسجيل
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                  {schedule.filter(s => s.status !== 'completed').length === 0 && (
                    <p className="text-center text-muted-foreground py-8">لا توجد طلبات معلقة</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Completed today */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-700">
                  <CheckCircle className="w-5 h-5" />
                  مكتمل اليوم ({todayCompleted})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {todaySchedule.filter(s => s.status === 'completed').map(slot => (
                    <div key={slot.id} className="flex items-center justify-between p-3 rounded-lg bg-green-50 border border-green-200">
                      <div>
                        <p className="font-medium text-green-800">{slot.productName}</p>
                        <p className="text-sm text-green-600">{slot.chefName} • أُنتج: {slot.producedQuantity || slot.quantity} {slot.unit}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getSourceColor(slot.source)}>{getSourceLabel(slot.source)}</Badge>
                        <Badge className="bg-green-100 text-green-800">✓ مكتمل + مخزون</Badge>
                      </div>
                    </div>
                  ))}
                  {todaySchedule.filter(s => s.status === 'completed').length === 0 && (
                    <p className="text-center text-muted-foreground py-4">لا مهام مكتملة اليوم بعد</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Add Task Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>جدولة مهمة إنتاج جديدة</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>التاريخ</Label>
                <Input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} />
              </div>
              <div>
                <Label>المصدر</Label>
                <Select value={newSlot.source} onValueChange={(v: ScheduleSlot['source']) => setNewSlot({...newSlot, source: v})}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">الإدارة العامة</SelectItem>
                    <SelectItem value="technical">الإدارة الفنية</SelectItem>
                    <SelectItem value="chef">طلب شيف</SelectItem>
                    <SelectItem value="auto">تلقائي (مخزون)</SelectItem>
                    <SelectItem value="branch_order">طلب فرع</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label>الشيف *</Label>
              <Select value={newSlot.chefId} onValueChange={v => setNewSlot({...newSlot, chefId: v})}>
                <SelectTrigger><SelectValue placeholder="اختر الشيف" /></SelectTrigger>
                <SelectContent>
                  {initialChefs.filter(c => c.status === 'active').map(chef => {
                    const cap = chefCapacity.find(c => c.id === chef.id);
const dept = initialDepartments.find(d => chef.departmentIds.includes(d.id));
                    return (
                      <SelectItem key={chef.id} value={chef.id}>
                        {chef.name} ({dept?.name}) - متاح: {cap?.availableMinutes || 0} دقيقة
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
            <div className="grid grid-cols-3 gap-3">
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

      {/* Complete & Register to Inventory Dialog */}
      <Dialog open={showCompleteDialog} onOpenChange={setShowCompleteDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>إكمال الإنتاج وتسجيل بالمخزون</DialogTitle>
          </DialogHeader>
          {selectedSlot && (
            <div className="space-y-4">
              <Card className="bg-muted/50">
                <CardContent className="p-4">
                  <p className="font-bold text-lg">{selectedSlot.productName}</p>
                  <p className="text-muted-foreground">{selectedSlot.chefName} • {initialDepartments.find(d => d.id === selectedSlot.departmentId)?.name}</p>
                  <p className="text-sm mt-1">الكمية المطلوبة: <span className="font-bold">{selectedSlot.quantity} {selectedSlot.unit}</span></p>
                </CardContent>
              </Card>
              <div>
                <Label>الكمية المُنتجة فعلياً *</Label>
                <Input type="number" value={producedQty} onChange={e => setProducedQty(e.target.value)} />
                <p className="text-xs text-muted-foreground mt-1">سيتم إضافتها تلقائياً لمخزون المصنع</p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <p className="text-sm text-green-800">عند التأكيد: سيتم تسجيل <strong>{producedQty || 0} {selectedSlot.unit}</strong> في مخزون المصنع</p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCompleteDialog(false)}>إلغاء</Button>
            <Button className="bg-green-600 hover:bg-green-700" onClick={handleCompleteSlot}>
              <CheckCircle className="w-4 h-4 ml-2" />تأكيد الإكمال وتسجيل المخزون
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default ProductionSchedule;
