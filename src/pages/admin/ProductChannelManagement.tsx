import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Package, Search, Edit, Store, Globe, ShoppingCart, Building2, 
  DollarSign, Save, Filter, Tag, Users, Check
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAljoudiaStore, type Product } from '@/store/aljoudiaStore';
import { initialProducts } from '@/data/products';
type ProductData = Product;
import { initialWholesaleCustomers, type WholesaleCustomer } from '@/data/wholesaleCustomers';

interface ProductChannelConfig {
  productId: string;
  // 4 قنوات سعر
  priceBranch: number;      // سعر الفرع
  priceWholesale: number;   // سعر الجملة
  priceOccasion: number;    // سعر المناسبات
  priceProduction: number;  // سعر الإنتاج/التكلفة
  // قنوات العرض
  showInBranch: boolean;
  showInWholesale: boolean;
  showOnWebsite: boolean;
  showInSales: boolean;
}

interface CustomerSpecialPrice {
  customerId: string;
  customerName: string;
  productId: string;
  productName: string;
  specialPrice: number;
  isExcluded: boolean; // استثناء العميل من هذا المنتج
}

const ProductChannelManagement = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<ProductData | null>(null);
  const [showPricingDialog, setShowPricingDialog] = useState(false);
  const [showCustomerPricingDialog, setShowCustomerPricingDialog] = useState(false);

  // Initialize channel configs from products
  const [channelConfigs, setChannelConfigs] = useState<ProductChannelConfig[]>(
    initialProducts.map(p => ({
      productId: p.id,
      priceBranch: p.pricing.retail,
      priceWholesale: p.pricing.wholesale,
      priceOccasion: Math.round(p.pricing.retail * 1.2),
      priceProduction: p.pricing.internal,
      showInBranch: p.availableForBranches,
      showInWholesale: p.availableForWholesale,
      showOnWebsite: p.availableForWebsite,
      showInSales: true,
    }))
  );

  // أسعار خاصة لكل عميل
  const [customerPrices, setCustomerPrices] = useState<CustomerSpecialPrice[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState<string>('');
  const [editingPrice, setEditingPrice] = useState<{ productId: string; price: number } | null>(null);

  const filteredProducts = initialProducts.filter(p => 
    p.name.includes(searchTerm) || p.code.includes(searchTerm)
  );

  const getConfig = (productId: string) => {
    return channelConfigs.find(c => c.productId === productId);
  };

  const updateConfig = (productId: string, updates: Partial<ProductChannelConfig>) => {
    setChannelConfigs(prev => prev.map(c => 
      c.productId === productId ? { ...c, ...updates } : c
    ));
  };

  const toggleChannel = (productId: string, channel: keyof ProductChannelConfig) => {
    const config = getConfig(productId);
    if (config) {
      updateConfig(productId, { [channel]: !config[channel] });
      toast({ title: 'تم التحديث', description: 'تم تحديث قنوات العرض' });
    }
  };

  const openPricingDialog = (product: ProductData) => {
    setSelectedProduct(product);
    setShowPricingDialog(true);
  };

  const savePricing = (productId: string, prices: { priceBranch: number; priceWholesale: number; priceOccasion: number; priceProduction: number }) => {
    updateConfig(productId, prices);
    setShowPricingDialog(false);
    toast({ title: 'تم حفظ الأسعار', description: 'تم تحديث أسعار القنوات بنجاح' });
  };

  const addCustomerPrice = (customerId: string, productId: string, price: number) => {
    const customer = initialWholesaleCustomers.find(c => c.id === customerId);
    const product = initialProducts.find(p => p.id === productId);
    if (!customer || !product) return;

    setCustomerPrices(prev => {
      const existing = prev.findIndex(cp => cp.customerId === customerId && cp.productId === productId);
      if (existing >= 0) {
        const updated = [...prev];
        updated[existing] = { ...updated[existing], specialPrice: price };
        return updated;
      }
      return [...prev, {
        customerId,
        customerName: customer.companyName || customer.name,
        productId,
        productName: product.name,
        specialPrice: price,
        isExcluded: false,
      }];
    });
    toast({ title: 'تم الحفظ', description: `سعر خاص لـ ${customer.name}` });
  };

  const toggleCustomerExclusion = (customerId: string, productId: string) => {
    setCustomerPrices(prev => {
      const existing = prev.findIndex(cp => cp.customerId === customerId && cp.productId === productId);
      if (existing >= 0) {
        const updated = [...prev];
        updated[existing] = { ...updated[existing], isExcluded: !updated[existing].isExcluded };
        return updated;
      }
      const customer = initialWholesaleCustomers.find(c => c.id === customerId);
      const product = initialProducts.find(p => p.id === productId);
      return [...prev, {
        customerId,
        customerName: customer?.companyName || customer?.name || '',
        productId,
        productName: product?.name || '',
        specialPrice: 0,
        isExcluded: true,
      }];
    });
  };

  const getCustomerPrice = (customerId: string, productId: string) => {
    return customerPrices.find(cp => cp.customerId === customerId && cp.productId === productId);
  };

  const channelStats = {
    branch: channelConfigs.filter(c => c.showInBranch).length,
    wholesale: channelConfigs.filter(c => c.showInWholesale).length,
    website: channelConfigs.filter(c => c.showOnWebsite).length,
    sales: channelConfigs.filter(c => c.showInSales).length,
  };

  return (
    <DashboardLayout title="إدارة قنوات البيع والأسعار" subtitle="تحكم في المنتجات المتاحة لكل قناة بيع مع أسعار مخصصة">
      <div className="space-y-6">
        {/* إحصائيات القنوات */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Building2 className="w-8 h-8 mx-auto mb-2 text-purple-500" />
              <p className="text-2xl font-bold">{channelStats.branch}</p>
              <p className="text-sm text-muted-foreground">منتجات الفروع</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Store className="w-8 h-8 mx-auto mb-2 text-blue-500" />
              <p className="text-2xl font-bold">{channelStats.wholesale}</p>
              <p className="text-sm text-muted-foreground">منتجات الجملة</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Globe className="w-8 h-8 mx-auto mb-2 text-green-500" />
              <p className="text-2xl font-bold">{channelStats.website}</p>
              <p className="text-sm text-muted-foreground">منتجات الموقع</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <ShoppingCart className="w-8 h-8 mx-auto mb-2 text-orange-500" />
              <p className="text-2xl font-bold">{channelStats.sales}</p>
              <p className="text-sm text-muted-foreground">منتجات المبيعات</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="channels" className="space-y-4">
          <TabsList>
            <TabsTrigger value="channels">قنوات العرض والأسعار</TabsTrigger>
            <TabsTrigger value="customer-pricing">أسعار العملاء الخاصة</TabsTrigger>
          </TabsList>

          {/* قنوات العرض */}
          <TabsContent value="channels">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between gap-4">
                  <CardTitle className="flex items-center gap-2">
                    <Package className="w-5 h-5" />
                    إعدادات قنوات البيع
                  </CardTitle>
                  <div className="relative max-w-sm">
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="بحث بالاسم أو الكود..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pr-10"
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[600px]">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="text-right">المنتج</TableHead>
                        <TableHead className="text-center">سعر الفرع</TableHead>
                        <TableHead className="text-center">سعر الجملة</TableHead>
                        <TableHead className="text-center">سعر المناسبات</TableHead>
                        <TableHead className="text-center">تكلفة الإنتاج</TableHead>
                        <TableHead className="text-center">الفروع</TableHead>
                        <TableHead className="text-center">الجملة</TableHead>
                        <TableHead className="text-center">الموقع</TableHead>
                        <TableHead className="text-center">المبيعات</TableHead>
                        <TableHead className="text-center">إجراءات</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredProducts.map((product) => {
                        const config = getConfig(product.id);
                        if (!config) return null;
                        return (
                          <TableRow key={product.id}>
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                                  <Package className="w-5 h-5 text-muted-foreground" />
                                </div>
                                <div>
                                  <p className="font-medium text-sm">{product.name}</p>
                                  <p className="text-xs text-muted-foreground">{product.code}</p>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="text-center">
                              <Badge variant="outline" className="font-mono">
                                {config.priceBranch} ر.س
                              </Badge>
                            </TableCell>
                            <TableCell className="text-center">
                              <Badge variant="outline" className="font-mono text-blue-600">
                                {config.priceWholesale} ر.س
                              </Badge>
                            </TableCell>
                            <TableCell className="text-center">
                              <Badge variant="outline" className="font-mono text-orange-600">
                                {config.priceOccasion} ر.س
                              </Badge>
                            </TableCell>
                            <TableCell className="text-center">
                              <Badge variant="outline" className="font-mono text-gray-500">
                                {config.priceProduction} ر.س
                              </Badge>
                            </TableCell>
                            <TableCell className="text-center">
                              <Switch 
                                checked={config.showInBranch} 
                                onCheckedChange={() => toggleChannel(product.id, 'showInBranch')}
                              />
                            </TableCell>
                            <TableCell className="text-center">
                              <Switch 
                                checked={config.showInWholesale}
                                onCheckedChange={() => toggleChannel(product.id, 'showInWholesale')}
                              />
                            </TableCell>
                            <TableCell className="text-center">
                              <Switch 
                                checked={config.showOnWebsite}
                                onCheckedChange={() => toggleChannel(product.id, 'showOnWebsite')}
                              />
                            </TableCell>
                            <TableCell className="text-center">
                              <Switch 
                                checked={config.showInSales}
                                onCheckedChange={() => toggleChannel(product.id, 'showInSales')}
                              />
                            </TableCell>
                            <TableCell className="text-center">
                              <Button variant="outline" size="sm" onClick={() => openPricingDialog(product)}>
                                <Edit className="w-4 h-4 ml-1" />
                                تعديل الأسعار
                              </Button>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          {/* أسعار العملاء الخاصة */}
          <TabsContent value="customer-pricing">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  أسعار مخصصة لعملاء الجملة
                </CardTitle>
                <CardDescription>حدد سعر خاص لكل عميل على حدة أو استثنِ عميلاً من منتج معين</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {initialWholesaleCustomers.map((customer) => (
                  <Card key={customer.id} className="border">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                            <Building2 className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-bold">{customer.companyName || customer.name}</h4>
                            <p className="text-sm text-muted-foreground">كود: {customer.code} | خصم عام: {customer.discount}%</p>
                          </div>
                        </div>
                        <Badge variant={customer.canReturn ? 'default' : 'secondary'}>
                          {customer.canReturn ? 'مرتجع مفعّل' : 'بدون مرتجع'}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="text-right">المنتج</TableHead>
                            <TableHead className="text-center">سعر الجملة العام</TableHead>
                            <TableHead className="text-center">السعر بعد خصم {customer.discount}%</TableHead>
                            <TableHead className="text-center">سعر خاص</TableHead>
                            <TableHead className="text-center">استثناء</TableHead>
                            <TableHead className="text-center">حفظ</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {initialProducts.filter(p => {
                            const config = getConfig(p.id);
                            return config?.showInWholesale;
                          }).map((product) => {
                            const config = getConfig(product.id);
                            const customerPrice = getCustomerPrice(customer.id, product.id);
                            const discountedPrice = config ? Math.round(config.priceWholesale * (1 - customer.discount / 100)) : 0;
                            
                            return (
                              <TableRow key={product.id} className={customerPrice?.isExcluded ? 'opacity-50 bg-muted/30' : ''}>
                                <TableCell>
                                  <span className="font-medium text-sm">{product.name}</span>
                                </TableCell>
                                <TableCell className="text-center">
                                  <span className="font-mono">{config?.priceWholesale} ر.س</span>
                                </TableCell>
                                <TableCell className="text-center">
                                  <span className="font-mono text-blue-600">{discountedPrice} ر.س</span>
                                </TableCell>
                                <TableCell className="text-center">
                                  <Input
                                    type="number"
                                    className="w-24 mx-auto text-center"
                                    placeholder="—"
                                    defaultValue={customerPrice?.specialPrice || ''}
                                    disabled={customerPrice?.isExcluded}
                                    onChange={(e) => setEditingPrice({ productId: product.id, price: Number(e.target.value) })}
                                  />
                                </TableCell>
                                <TableCell className="text-center">
                                  <Switch 
                                    checked={customerPrice?.isExcluded || false}
                                    onCheckedChange={() => toggleCustomerExclusion(customer.id, product.id)}
                                  />
                                </TableCell>
                                <TableCell className="text-center">
                                  <Button 
                                    variant="ghost" 
                                    size="sm"
                                    disabled={customerPrice?.isExcluded || !editingPrice || editingPrice.productId !== product.id}
                                    onClick={() => {
                                      if (editingPrice && editingPrice.productId === product.id) {
                                        addCustomerPrice(customer.id, product.id, editingPrice.price);
                                        setEditingPrice(null);
                                      }
                                    }}
                                  >
                                    <Save className="w-4 h-4" />
                                  </Button>
                                </TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Dialog تعديل الأسعار */}
        {selectedProduct && (
          <PricingDialog 
            product={selectedProduct}
            config={getConfig(selectedProduct.id)!}
            open={showPricingDialog}
            onClose={() => setShowPricingDialog(false)}
            onSave={savePricing}
          />
        )}
      </div>
    </DashboardLayout>
  );
};

// مكون Dialog الأسعار
const PricingDialog = ({ product, config, open, onClose, onSave }: {
  product: ProductData;
  config: ProductChannelConfig;
  open: boolean;
  onClose: () => void;
  onSave: (productId: string, prices: { priceBranch: number; priceWholesale: number; priceOccasion: number; priceProduction: number }) => void;
}) => {
  const [prices, setPrices] = useState({
    priceBranch: config.priceBranch,
    priceWholesale: config.priceWholesale,
    priceOccasion: config.priceOccasion,
    priceProduction: config.priceProduction,
  });

  const margin = prices.priceBranch - prices.priceProduction;
  const marginPercent = prices.priceProduction > 0 ? ((margin / prices.priceProduction) * 100).toFixed(1) : '0';

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg" dir="rtl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <DollarSign className="w-5 h-5" />
            تعديل أسعار: {product.name}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>سعر الفرع (التجزئة)</Label>
              <div className="relative mt-1">
                <Input
                  type="number"
                  value={prices.priceBranch}
                  onChange={(e) => setPrices(p => ({ ...p, priceBranch: Number(e.target.value) }))}
                />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">ر.س</span>
              </div>
            </div>
            <div>
              <Label>سعر الجملة</Label>
              <div className="relative mt-1">
                <Input
                  type="number"
                  value={prices.priceWholesale}
                  onChange={(e) => setPrices(p => ({ ...p, priceWholesale: Number(e.target.value) }))}
                />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">ر.س</span>
              </div>
            </div>
            <div>
              <Label>سعر المناسبات</Label>
              <div className="relative mt-1">
                <Input
                  type="number"
                  value={prices.priceOccasion}
                  onChange={(e) => setPrices(p => ({ ...p, priceOccasion: Number(e.target.value) }))}
                />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">ر.س</span>
              </div>
            </div>
            <div>
              <Label>تكلفة الإنتاج</Label>
              <div className="relative mt-1">
                <Input
                  type="number"
                  value={prices.priceProduction}
                  onChange={(e) => setPrices(p => ({ ...p, priceProduction: Number(e.target.value) }))}
                />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">ر.س</span>
              </div>
            </div>
          </div>

          <Card className="bg-muted/50">
            <CardContent className="p-4">
              <div className="flex justify-between items-center">
                <span className="text-sm">هامش الربح (التجزئة)</span>
                <span className={`font-bold ${margin > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {margin} ر.س ({marginPercent}%)
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>إلغاء</Button>
          <Button onClick={() => onSave(product.id, prices)}>
            <Save className="w-4 h-4 ml-2" />
            حفظ الأسعار
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ProductChannelManagement;
