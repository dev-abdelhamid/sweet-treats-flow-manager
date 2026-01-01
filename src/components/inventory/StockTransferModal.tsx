import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Truck, ArrowRight, Package } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface StockTransferModalProps {
  trigger?: React.ReactNode;
}

const StockTransferModal: React.FC<StockTransferModalProps> = ({ trigger }) => {
  const [open, setOpen] = useState(false);
  const [product, setProduct] = useState('');
  const [quantity, setQuantity] = useState('');
  const [targetBranch, setTargetBranch] = useState('');
  const [notes, setNotes] = useState('');
  const { toast } = useToast();

  const products = [
    { id: '1', name: 'كيك شوكولاتة', stock: 25 },
    { id: '2', name: 'كنافة بالجبن', stock: 30 },
    { id: '3', name: 'تارت فراولة', stock: 18 },
    { id: '4', name: 'بسبوسة', stock: 40 },
  ];

  const branches = [
    { id: 'riyadh', name: 'فرع الرياض' },
    { id: 'jeddah', name: 'فرع جدة' },
    { id: 'dammam', name: 'فرع الدمام' },
    { id: 'makkah', name: 'فرع مكة' },
  ];

  const handleTransfer = () => {
    if (!product || !quantity || !targetBranch) {
      toast({
        title: 'خطأ',
        description: 'يرجى ملء جميع الحقول المطلوبة',
        variant: 'destructive'
      });
      return;
    }

    toast({
      title: 'تم إرسال طلب النقل',
      description: `سيتم نقل ${quantity} وحدة إلى ${branches.find(b => b.id === targetBranch)?.name}`,
    });
    setOpen(false);
    setProduct('');
    setQuantity('');
    setTargetBranch('');
    setNotes('');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" className="gap-2">
            <Truck className="w-4 h-4" />
            نقل مخزون
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-primary" />
            نقل مخزون بين الفروع
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>المنتج</Label>
            <Select value={product} onValueChange={setProduct}>
              <SelectTrigger>
                <SelectValue placeholder="اختر المنتج" />
              </SelectTrigger>
              <SelectContent>
                {products.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    <div className="flex items-center justify-between gap-4 w-full">
                      <span>{p.name}</span>
                      <span className="text-muted-foreground text-sm">({p.stock} متوفر)</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>الكمية</Label>
            <Input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="أدخل الكمية"
            />
          </div>

          <div className="flex items-center justify-center gap-4 py-2">
            <div className="text-center">
              <Package className="w-8 h-8 mx-auto text-primary mb-1" />
              <span className="text-sm text-muted-foreground">من فرعك</span>
            </div>
            <ArrowRight className="w-6 h-6 text-muted-foreground" />
            <div className="text-center flex-1">
              <Select value={targetBranch} onValueChange={setTargetBranch}>
                <SelectTrigger>
                  <SelectValue placeholder="الفرع المستلم" />
                </SelectTrigger>
                <SelectContent>
                  {branches.map((b) => (
                    <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>ملاحظات (اختياري)</Label>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="أي ملاحظات إضافية..."
              rows={2}
            />
          </div>
        </div>

        <div className="flex gap-3 justify-end">
          <Button variant="outline" onClick={() => setOpen(false)}>
            إلغاء
          </Button>
          <Button onClick={handleTransfer} className="gap-2">
            <Truck className="w-4 h-4" />
            تأكيد النقل
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default StockTransferModal;
