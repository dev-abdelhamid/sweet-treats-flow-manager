
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  RotateCcw, 
  AlertTriangle, 
  CheckCircle, 
  XCircle,
  Building2,
  Package,
  Clock,
  Search,
  Filter
} from 'lucide-react';

const ReturnsManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [actionNotes, setActionNotes] = useState<{[key: string]: string}>({});

  const returns = [
    {
      id: 'RET-001',
      orderId: 'ORD-301',
      branch: 'فرع الرياض',
      department: 'كيك',
      chef: 'أحمد محمد',
      products: [
        { name: 'كيك شوكولاتة', quantity: 2, returnedQuantity: 2 }
      ],
      reason: 'quality',
      reasonText: 'مشكلة في الجودة',
      reportDate: '2024-06-08 16:30',
      notes: 'الكيك غير طازج والطعم غير مقبول من العميل',
      status: 'reported',
      priority: 'عالي'
    },
    {
      id: 'RET-002',
      orderId: 'ORD-299',
      branch: 'فرع جدة',
      department: 'شرقي',
      chef: 'فاطمة أحمد',
      products: [
        { name: 'كنافة نابلسية', quantity: 5, returnedQuantity: 3 }
      ],
      reason: 'damaged',
      reasonText: 'تلف أثناء النقل',
      reportDate: '2024-06-08 14:15',
      notes: 'تلف جزئي أثناء التوصيل',
      status: 'under_review',
      priority: 'متوسط'
    },
    {
      id: 'RET-003',
      orderId: 'ORD-298',
      branch: 'فرع الدمام',
      department: 'تارت',
      chef: 'محمد سالم',
      products: [
        { name: 'تارت فراولة', quantity: 4, returnedQuantity: 1 }
      ],
      reason: 'wrong_order',
      reasonText: 'طلب خاطئ',
      reportDate: '2024-06-08 12:00',
      notes: 'تم طلب تارت تفاح وليس فراولة',
      status: 'resolved',
      priority: 'منخفض',
      resolution: 'تم استبدال المنتج',
      resolvedDate: '2024-06-08 15:30'
    }
  ];

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'reported':
        return { 
          label: 'مُبلغ عنه', 
          className: 'bg-red-100 text-red-800',
          icon: AlertTriangle 
        };
      case 'under_review':
        return { 
          label: 'قيد المراجعة', 
          className: 'bg-yellow-100 text-yellow-800',
          icon: Clock 
        };
      case 'resolved':
        return { 
          label: 'تم الحل', 
          className: 'bg-green-100 text-green-800',
          icon: CheckCircle 
        };
      case 'rejected':
        return { 
          label: 'مرفوض', 
          className: 'bg-gray-100 text-gray-800',
          icon: XCircle 
        };
      default:
        return { 
          label: status, 
          className: 'bg-gray-100 text-gray-800',
          icon: Package 
        };
    }
  };

  const getReasonText = (reason: string) => {
    const reasons = {
      'quality': 'مشكلة في الجودة',
      'wrong_order': 'طلب خاطئ',
      'damaged': 'تلف أثناء النقل',
      'customer_complaint': 'شكوى العميل',
      'other': 'أخرى'
    };
    return reasons[reason as keyof typeof reasons] || reason;
  };

  const handleReviewReturn = (returnId: string, action: 'accept' | 'reject') => {
    console.log(`${action === 'accept' ? 'Accepting' : 'Rejecting'} return: ${returnId}`);
    console.log(`Notes: ${actionNotes[returnId] || ''}`);
  };

  const filteredReturns = returns.filter(returnItem => {
    const matchesSearch = 
      returnItem.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      returnItem.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      returnItem.branch.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || returnItem.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <DashboardLayout 
      title="إدارة المرتجعات" 
      subtitle="متابعة ومعالجة مرتجعات المنتجات من الفروع"
    >
      <div className="space-y-6">
        {/* الإحصائيات */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-red-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-red-700">
                مرتجعات جديدة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-800">
                {returns.filter(r => r.status === 'reported').length}
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-yellow-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-yellow-700">
                قيد المراجعة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-800">
                {returns.filter(r => r.status === 'under_review').length}
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-green-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-green-700">
                تم الحل
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-800">
                {returns.filter(r => r.status === 'resolved').length}
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-orange-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-orange-700">
                نسبة المرتجعات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-800">2.3%</div>
            </CardContent>
          </Card>
        </div>

        {/* الفلاتر */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              <div className="flex flex-col sm:flex-row gap-4 flex-1">
                <div className="relative flex-1">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    placeholder="البحث في المرتجعات..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pr-10"
                  />
                </div>
                
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-48">
                    <Filter className="w-4 h-4 ml-2" />
                    <SelectValue placeholder="حالة المرتجع" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">جميع المرتجعات</SelectItem>
                    <SelectItem value="reported">مُبلغ عنه</SelectItem>
                    <SelectItem value="under_review">قيد المراجعة</SelectItem>
                    <SelectItem value="resolved">تم الحل</SelectItem>
                    <SelectItem value="rejected">مرفوض</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* قائمة المرتجعات */}
        <div className="space-y-4">
          {filteredReturns.map((returnItem) => {
            const statusInfo = getStatusInfo(returnItem.status);
            const StatusIcon = statusInfo.icon;
            
            return (
              <Card key={returnItem.id} className="border-red-200">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <RotateCcw className="w-5 h-5 text-red-600" />
                        {returnItem.id} - الطلب الأصلي: {returnItem.orderId}
                      </CardTitle>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Building2 className="w-4 h-4" />
                          {returnItem.branch}
                        </span>
                        <span>قسم {returnItem.department} - {returnItem.chef}</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {returnItem.reportDate}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Badge 
                        variant={returnItem.priority === 'عالي' ? 'destructive' : 
                                returnItem.priority === 'متوسط' ? 'default' : 'secondary'}
                      >
                        {returnItem.priority}
                      </Badge>
                      <Badge className={statusInfo.className}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {statusInfo.label}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* المنتجات المرتجعة */}
                    <div>
                      <h4 className="font-medium mb-2">المنتجات المرتجعة:</h4>
                      <div className="space-y-2">
                        {returnItem.products.map((product, index) => (
                          <div key={index} className="flex justify-between items-center p-3 bg-red-50 rounded">
                            <span className="font-medium">{product.name}</span>
                            <div className="text-sm">
                              <span className="text-red-700">مرتجع: {product.returnedQuantity}</span>
                              <span className="text-gray-600 mr-2">من أصل: {product.quantity}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* سبب المرتجع */}
                    <div className="p-3 bg-orange-50 rounded-lg">
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-orange-600 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-orange-800">
                            سبب المرتجع: {getReasonText(returnItem.reason)}
                          </p>
                          <p className="text-sm text-orange-700 mt-1">{returnItem.notes}</p>
                        </div>
                      </div>
                    </div>

                    {/* إجراءات المراجعة */}
                    {returnItem.status === 'reported' && (
                      <div className="border-t pt-4 space-y-4">
                        <div>
                          <label className="text-sm font-medium text-gray-700 mb-2 block">
                            ملاحظات المراجعة:
                          </label>
                          <Textarea
                            placeholder="أضف ملاحظات حول المراجعة أو الحل المقترح..."
                            value={actionNotes[returnItem.id] || ''}
                            onChange={(e) => setActionNotes({
                              ...actionNotes, 
                              [returnItem.id]: e.target.value
                            })}
                            className="h-20"
                          />
                        </div>
                        
                        <div className="flex gap-2">
                          <Button 
                            onClick={() => handleReviewReturn(returnItem.id, 'accept')}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            قبول المرتجع
                          </Button>
                          <Button 
                            variant="outline"
                            onClick={() => handleReviewReturn(returnItem.id, 'reject')}
                            className="border-red-200 text-red-700 hover:bg-red-50"
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            رفض المرتجع
                          </Button>
                        </div>
                      </div>
                    )}

                    {/* حالة المراجعة */}
                    {returnItem.status === 'under_review' && (
                      <div className="border-t pt-4">
                        <div className="flex items-center gap-2 text-yellow-700">
                          <Clock className="w-4 h-4" />
                          <span className="text-sm font-medium">قيد المراجعة من قبل الإدارة الفنية</span>
                        </div>
                      </div>
                    )}

                    {/* النتيجة النهائية */}
                    {returnItem.status === 'resolved' && returnItem.resolution && (
                      <div className="border-t pt-4">
                        <div className="p-3 bg-green-50 rounded-lg">
                          <div className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                            <div>
                              <p className="text-sm font-medium text-green-800">تم الحل:</p>
                              <p className="text-sm text-green-700">{returnItem.resolution}</p>
                              <p className="text-xs text-green-600 mt-1">
                                تاريخ الحل: {returnItem.resolvedDate}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {filteredReturns.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <RotateCcw className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد مرتجعات</h3>
              <p className="text-gray-600">لم يتم العثور على مرتجعات تطابق البحث الحالي</p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ReturnsManagement;
