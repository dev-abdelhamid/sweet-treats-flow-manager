import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Package, TrendingDown, Clock, Send } from 'lucide-react';

interface InventoryAlertsProps {
  onRequestRestock?: (productId: string) => void;
}

const InventoryAlerts: React.FC<InventoryAlertsProps> = ({ onRequestRestock }) => {
  const alerts = [
    { id: 1, product: 'كيك شوكولاتة', current: 8, min: 15, urgent: true, daysLeft: 1 },
    { id: 2, product: 'تارت فراولة', current: 12, min: 15, urgent: false, daysLeft: 3 },
    { id: 3, product: 'كنافة نابلسية', current: 5, min: 20, urgent: true, daysLeft: 0 },
    { id: 4, product: 'بسبوسة', current: 18, min: 25, urgent: false, daysLeft: 4 },
  ];

  const urgentCount = alerts.filter(a => a.urgent).length;

  return (
    <Card className="border-red-200 bg-red-50/50">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-red-700">
            <AlertTriangle className="w-5 h-5" />
            تنبيهات المخزون
          </CardTitle>
          <Badge className="bg-red-600 text-white">
            {urgentCount} عاجل
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {alerts.map((alert) => (
          <div 
            key={alert.id}
            className={`p-3 rounded-lg flex items-center justify-between ${
              alert.urgent ? 'bg-red-100 border border-red-200' : 'bg-yellow-50 border border-yellow-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <Package className={`w-5 h-5 ${alert.urgent ? 'text-red-600' : 'text-yellow-600'}`} />
              <div>
                <p className="font-medium text-foreground">{alert.product}</p>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <TrendingDown className="w-3 h-3" />
                    {alert.current}/{alert.min}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {alert.daysLeft === 0 ? 'نفد اليوم' : `${alert.daysLeft} أيام`}
                  </span>
                </div>
              </div>
            </div>
            <Button 
              size="sm" 
              className={alert.urgent ? 'bg-red-600 hover:bg-red-700' : 'bg-yellow-600 hover:bg-yellow-700'}
              onClick={() => onRequestRestock?.(String(alert.id))}
            >
              <Send className="w-3 h-3 me-1" />
              طلب تجديد
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default InventoryAlerts;
