
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Clock, ChefHat, Building2 } from 'lucide-react';

const ApprovedOrders = () => {
  const approvedOrders = [
    {
      id: '#ORD-401',
      branch: 'فرع الرياض',
      items: [
        { name: 'كنافة بالجبن', quantity: 5, estimatedTime: 45 },
        { name: 'بقلاوة بالفستق', quantity: 3, estimatedTime: 30 }
      ],
      priority: 'عالي',
      approvedTime: 'منذ 10 دقائق',
      estimatedCompletion: '60 دقيقة',
      status: 'معتمد'
    },
    {
      id: '#ORD-402',
      branch: 'فرع جدة',
      items: [
        { name: 'معمول بالتمر', quantity: 10, estimatedTime: 40 }
      ],
      priority: 'متوسط',
      approvedTime: 'منذ 20 دقيقة',
      estimatedCompletion: '50 دقيقة',
      status: 'معتمد'
    },
    {
      id: '#ORD-403',
      branch: 'فرع الدمام',
      items: [
        { name: 'حلويات مشكلة', quantity: 2, estimatedTime: 90 },
        { name: 'قطايف', quantity: 8, estimatedTime: 35 }
      ],
      priority: 'منخفض',
      approvedTime: 'منذ 30 دقيقة',
      estimatedCompletion: '90 دقيقة',
      status: 'معتمد'
    }
  ];

  return (
    <DashboardLayout 
      title="الطلبات المعتمدة" 
      subtitle="الطلبات الجاهزة للتحضير والتنفيذ"
    >
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-green-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-green-700">
                طلبات معتمدة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-800">5</div>
            </CardContent>
          </Card>
          
          <Card className="border-orange-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-orange-700">
                أولوية عالية
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-800">2</div>
            </CardContent>
          </Card>
          
          <Card className="border-blue-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-blue-700">
                وقت التحضير المقدر
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-800">4.5 ساعات</div>
            </CardContent>
          </Card>
          
          <Card className="border-purple-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-purple-700">
                كفاءة الإنجاز
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-800">96%</div>
            </CardContent>
          </Card>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {approvedOrders.map((order) => (
            <Card key={order.id} className="border-orange-200">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      {order.id}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-4 mt-2">
                      <span className="flex items-center gap-1">
                        <Building2 className="w-4 h-4" />
                        {order.branch}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        معتمد {order.approvedTime}
                      </span>
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Badge 
                      variant={order.priority === 'عالي' ? 'destructive' : 
                              order.priority === 'متوسط' ? 'default' : 'secondary'}
                    >
                      {order.priority}
                    </Badge>
                    <Badge variant="outline" className="border-green-300 text-green-700">
                      {order.status}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">المنتجات المطلوبة:</h4>
                    <div className="space-y-2">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex justify-between items-center p-2 bg-orange-50 rounded">
                          <span className="font-medium">{item.name}</span>
                          <div className="flex items-center gap-4 text-sm">
                            <span>الكمية: {item.quantity}</span>
                            <span>الوقت المقدر: {item.estimatedTime} دقيقة</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center pt-3 border-t">
                    <div className="text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        وقت الإنجاز المقدر: {order.estimatedCompletion}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        عرض التفاصيل
                      </Button>
                      <Button size="sm" className="bg-orange-500 hover:bg-orange-600">
                        <ChefHat className="w-4 h-4 mr-1" />
                        بدء التحضير
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ApprovedOrders;
