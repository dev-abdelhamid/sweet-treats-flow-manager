
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  CheckCircle, 
  Clock, 
  ChefHat,
  Building2,
  Star,
  MessageSquare
} from 'lucide-react';

const CompletedOrders = () => {
  const completedOrders = [
    {
      id: 'ORD-201',
      branch: 'فرع الرياض',
      products: [
        { name: 'كيك شوكولاتة', quantity: 3 },
        { name: 'كيك فانيليا', quantity: 2 }
      ],
      completedTime: '13:45',
      startTime: '09:30',
      duration: '4 ساعات 15 دقيقة',
      quality: 'ممتاز',
      notes: 'تم التسليم في الوقت المحدد',
      customerFeedback: 'ممتاز جداً'
    },
    {
      id: 'ORD-202',
      branch: 'فرع جدة',
      products: [
        { name: 'تارت فراولة', quantity: 6 }
      ],
      completedTime: '12:30',
      startTime: '10:00',
      duration: '2 ساعات 30 دقيقة',
      quality: 'جيد جداً',
      notes: 'تم استخدام فراولة طازجة',
      customerFeedback: 'جيد'
    },
    {
      id: 'ORD-203',
      branch: 'فرع الدمام',
      products: [
        { name: 'كنافة نابلسية', quantity: 5 },
        { name: 'بقلاوة بالفستق', quantity: 8 }
      ],
      completedTime: '11:15',
      startTime: '08:00',
      duration: '3 ساعات 15 دقيقة',
      quality: 'ممتاز',
      notes: 'تم التحضير بعناية خاصة',
      customerFeedback: 'ممتاز'
    }
  ];

  const getQualityBadge = (quality: string) => {
    switch (quality) {
      case 'ممتاز':
        return { className: 'bg-green-100 text-green-800' };
      case 'جيد جداً':
        return { className: 'bg-blue-100 text-blue-800' };
      case 'جيد':
        return { className: 'bg-yellow-100 text-yellow-800' };
      default:
        return { className: 'bg-gray-100 text-gray-800' };
    }
  };

  const getFeedbackStars = (feedback: string) => {
    switch (feedback) {
      case 'ممتاز': return 5;
      case 'ممتاز جداً': return 5;
      case 'جيد جداً': return 4;
      case 'جيد': return 3;
      default: return 0;
    }
  };

  return (
    <DashboardLayout 
      title="الطلبات المكتملة" 
      subtitle="سجل الطلبات المنجزة اليوم"
    >
      <div className="space-y-6">
        {/* إحصائيات الإنجاز */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-green-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-green-700">
                طلبات مكتملة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-800">12</div>
            </CardContent>
          </Card>
          
          <Card className="border-blue-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">
                متوسط وقت الإنجاز
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-800">3.2 ساعة</div>
            </CardContent>
          </Card>
          
          <Card className="border-purple-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-purple-700">
                تقييم الجودة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-800">4.8/5</div>
            </CardContent>
          </Card>
          
          <Card className="border-orange-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-orange-700">
                كفاءة الإنتاج
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-800">96%</div>
            </CardContent>
          </Card>
        </div>

        {/* قائمة الطلبات المكتملة */}
        <div className="space-y-4">
          {completedOrders.map((order) => {
            const qualityBadge = getQualityBadge(order.quality);
            const stars = getFeedbackStars(order.customerFeedback);
            
            return (
              <Card key={order.id} className="border-green-200">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        {order.id} - مكتمل
                      </CardTitle>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Building2 className="w-4 h-4" />
                          {order.branch}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          اكتمل: {order.completedTime}
                        </span>
                        <span>المدة: {order.duration}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Badge className={qualityBadge.className}>
                        {order.quality}
                      </Badge>
                      <Badge variant="outline" className="border-green-300 text-green-700">
                        مكتمل
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* المنتجات المكتملة */}
                    <div>
                      <h4 className="font-medium mb-2">المنتجات المنجزة:</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {order.products.map((product, index) => (
                          <div key={index} className="flex justify-between items-center p-2 bg-green-50 rounded">
                            <span className="font-medium">{product.name}</span>
                            <span className="text-sm text-gray-600">الكمية: {product.quantity}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* تقييم العميل */}
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-blue-800 mb-1">تقييم العميل:</p>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                className={`w-4 h-4 ${
                                  i < stars ? 'text-yellow-500 fill-current' : 'text-gray-300'
                                }`} 
                              />
                            ))}
                            <span className="text-sm text-blue-700 mr-2">{order.customerFeedback}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* ملاحظات الشيف */}
                    <div className="p-3 bg-orange-50 rounded-lg">
                      <div className="flex items-start gap-2">
                        <MessageSquare className="w-4 h-4 text-orange-600 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-orange-800">ملاحظات الشيف:</p>
                          <p className="text-sm text-orange-700">{order.notes}</p>
                        </div>
                      </div>
                    </div>

                    {/* إجراءات */}
                    <div className="flex gap-2 pt-3 border-t">
                      <Button variant="outline" size="sm">
                        عرض التفاصيل
                      </Button>
                      <Button variant="outline" size="sm">
                        طباعة إيصال
                      </Button>
                      <Button variant="outline" size="sm" className="border-green-200 text-green-700">
                        <ChefHat className="w-4 h-4 mr-2" />
                        إعادة تحضير
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CompletedOrders;
