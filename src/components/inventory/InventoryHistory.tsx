import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { History, Plus, Minus, RefreshCw, Truck, ArrowUpDown } from 'lucide-react';

const InventoryHistory = () => {
  const history = [
    { id: 1, product: 'كيك شوكولاتة', type: 'in', quantity: 20, user: 'أحمد محمد', date: '2024-06-08 14:30', reason: 'استلام من المصنع' },
    { id: 2, product: 'كنافة بالجبن', type: 'out', quantity: 5, user: 'فاطمة علي', date: '2024-06-08 13:45', reason: 'بيع للعميل' },
    { id: 3, product: 'تارت فراولة', type: 'adjustment', quantity: -2, user: 'سارة أحمد', date: '2024-06-08 12:00', reason: 'تلف' },
    { id: 4, product: 'بسبوسة', type: 'in', quantity: 30, user: 'محمد خالد', date: '2024-06-08 10:15', reason: 'استلام من المصنع' },
    { id: 5, product: 'كيك ريد فيلفت', type: 'out', quantity: 3, user: 'نورة سعيد', date: '2024-06-08 09:30', reason: 'طلب خاص' },
    { id: 6, product: 'حلويات مشكلة', type: 'transfer', quantity: 10, user: 'خالد عمر', date: '2024-06-07 16:00', reason: 'نقل لفرع جدة' },
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'in': return <Plus className="w-4 h-4 text-green-600" />;
      case 'out': return <Minus className="w-4 h-4 text-red-600" />;
      case 'adjustment': return <RefreshCw className="w-4 h-4 text-yellow-600" />;
      case 'transfer': return <Truck className="w-4 h-4 text-blue-600" />;
      default: return <ArrowUpDown className="w-4 h-4" />;
    }
  };

  const getTypeBadge = (type: string) => {
    const types: Record<string, { label: string; color: string }> = {
      in: { label: 'استلام', color: 'bg-green-100 text-green-800' },
      out: { label: 'صرف', color: 'bg-red-100 text-red-800' },
      adjustment: { label: 'تعديل', color: 'bg-yellow-100 text-yellow-800' },
      transfer: { label: 'نقل', color: 'bg-blue-100 text-blue-800' },
    };
    return types[type] || { label: 'غير معروف', color: 'bg-gray-100 text-gray-800' };
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <History className="w-5 h-5 text-primary" />
          سجل حركة المخزون
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px] pe-4">
          <div className="space-y-3">
            {history.map((item) => {
              const typeBadge = getTypeBadge(item.type);
              return (
                <div 
                  key={item.id}
                  className="p-3 rounded-lg border border-border/50 hover:border-primary/30 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {getTypeIcon(item.type)}
                      <span className="font-medium">{item.product}</span>
                    </div>
                    <Badge className={typeBadge.color}>{typeBadge.label}</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-3">
                      <span className={`font-medium ${item.type === 'in' ? 'text-green-600' : item.type === 'out' ? 'text-red-600' : ''}`}>
                        {item.type === 'in' ? '+' : '-'}{Math.abs(item.quantity)} وحدة
                      </span>
                      <span>•</span>
                      <span>{item.user}</span>
                    </div>
                    <span>{item.date}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{item.reason}</p>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default InventoryHistory;
