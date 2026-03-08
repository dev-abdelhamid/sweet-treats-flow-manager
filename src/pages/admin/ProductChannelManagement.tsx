
import React, { useState, useMemo } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Package, Search, Edit, Store, Globe, ShoppingCart, Building2, 
  Users, Save
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAljoudiaStore, type Product } from '@/store/aljoudiaStore';
import { getProductImage } from '@/utils/productImages';
import { initialWholesaleCustomers } from '@/data/wholesaleCustomers';

interface CustomerSpecialPrice {
  customerId: string;
  customerName: string;
  productId: string;
  productName: string;
  specialPrice: number;
  isExcluded: boolean;
}

const ProductChannelManagement = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showPricingDialog, setShowPricingDialog] = useState(false);
  const [pricingForm, setPricingForm] = useState({ price: 0, priceInternal: 0, priceWholesale: 0 });
  const [customerPrices, setCustomerPrices] = useState<CustomerSpecialPrice[]>([]);

  const products = useAljoudiaStore(s => s.products);
  const updateProduct = useAljoudiaStore(s => s.updateProduct);

  const filteredProducts = useMemo(() => 
    products.filter(p => p.name.includes(searchTerm) || (p.code || '').includes(searchTerm)),
    [products, searchTerm]
  );

  const channelStats = useMemo(() => ({
    branch: products.filter(p => p.availableForBranches).length,
    wholesale: products.filter(p => p.availableForWholesale).length,
    website: products.filter(p => p.availableForWebsite).length,
    total: products.length,
  }), [products]);

  const toggleChannel = (productId: string, field: keyof Product) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      updateProduct(productId, { [field]: !product[field] });
      toast({ title: 'تم التحديث' });
    }
  };

  const openPricing = (product: Product) => {
    setSelectedProduct(product);
    setPricingForm({
      price: product.price,
      priceInternal: product.priceInternal || 0,
      priceWholesale: product.priceWholesale || 0,
    });
    setShowPricingDialog(true);
  };

  const savePricing = () => {
    if (!selectedProduct) return;
    updateProduct(selectedProduct.id, pricingForm);
    setShowPricingDialog(false);
    toast({ title: 'تم حفظ الأسعار' });
  };

  const addCustomerPrice = (customerId: string, productId: string, price: number) => {
    const customer = initialWholesaleCustomers.find(c => c.id === customerId);
    const product = products.find(p => p.id === productId);
    if (!customer || !product) return;
    setCustomerPrices(prev => {
      const idx = prev.findIndex(cp => cp.customerId === customerId && cp.productId === productId);
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], specialPrice: price };
        return updated;
      }
      return [...prev, { customerId, customerName: customer.companyName || customer.name, productId, productName: product.name, specialPrice: price, isExcluded: false }];
    });
    toast({ title: 'تم الحفظ' });
  };

  const toggleExclusion = (customerId: string, productId: string) => {
    setCustomerPrices(prev => {
      const idx = prev.findIndex(cp => cp.customerId === customerId && cp.productId === productId);
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], isExcluded: !updated[idx].isExcluded };
        return updated;
      }
      const customer = initialWholesaleCustomers.find(c => c.id === customerId);
      const product = products.find(p => p.id === productId);
      return [...prev, { customerId, customerName: customer?.companyName || '', productId, productName: product?.name || '', specialPrice: 0, isExcluded: true }];
    });
  };

  const getCustomerPrice = (customerId: string, productId: string) =>
    customerPrices.find(cp => cp.customerId === customerId && cp.productId === productId);

  return (
    <DashboardLayout title="إدارة قنوات البيع والأسعار" subtitle="تحكم في قنوات العرض والأسعار لكل منتج">
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Package className="w-8 h-8 mx-auto mb-2 text-primary" />
              <p className="text-2xl font-bold">{channelStats.total}</p>
              <p className="text-sm text-muted-foreground">إجمالي المنتجات</p>
            </CardContent>
          </Card>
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
        </div>

        <Tabs defaultValue="channels" className="space-y-4">
          <TabsList>
            <TabsTrigger value="channels">قنوات العرض والأسعار</TabsTrigger>
            <TabsTrigger value="customer-pricing">أسعار العملاء الخاصة</TabsTrigger>
          </TabsList>

          <TabsContent value="channels">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between gap-4">
                  <CardTitle className="flex items-center gap-2"><Package className="w-5 h-5" />إعدادات القنوات</CardTitle>
                  <div className="relative max-w-sm">
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input placeholder="بحث..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pr-10" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[600px]">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>المنتج</TableHead>
                        <TableHead className="text-center">سعر البيع</TableHead>
                        <TableHead className="text-center">سعر الفرع</TableHead>
                        <TableHead className="text-center">سعر الجملة</TableHead>
                        <TableHead className="text-center">الفروع</TableHead>
                        <TableHead className="text-center">الجملة</TableHead>
                        <TableHead className="text-center">الموقع</TableHead>
                        <TableHead className="text-center">إجراءات</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredProducts.map(product => (
                        <TableRow key={product.id}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <img src={getProductImage(product.id)} alt={product.name} className="w-10 h-10 rounded-lg object-cover" />
                              <div>
                                <p className="font-medium text-sm">{product.name}</p>
                                <p className="text-xs text-muted-foreground">{product.code} | {product.unit}</p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="text-center">
                            <Badge variant="outline" className="font-mono">{product.price} ر.س</Badge>
                          </TableCell>
                          <TableCell className="text-center">
                            <Badge variant="outline" className="font-mono text-purple-600">{product.priceInternal || '-'} ر.س</Badge>
                          </TableCell>
                          <TableCell className="text-center">
                            <Badge variant="outline" className="font-mono text-blue-600">{product.priceWholesale || '-'} ر.س</Badge>
                          </TableCell>
                          <TableCell className="text-center">
                            <Switch checked={product.availableForBranches !== false} onCheckedChange={() => toggleChannel(product.id, 'availableForBranches')} />
                          </TableCell>
                          <TableCell className="text-center">
                            <Switch checked={product.availableForWholesale === true} onCheckedChange={() => toggleChannel(product.id, 'availableForWholesale')} />
                          </TableCell>
                          <TableCell className="text-center">
                            <Switch checked={product.availableForWebsite === true} onCheckedChange={() => toggleChannel(product.id, 'availableForWebsite')} />
                          </TableCell>
                          <TableCell className="text-center">
                            <Button variant="outline" size="sm" onClick={() => openPricing(product)}>
                              <Edit className="w-4 h-4 ml-1" />تعديل
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Customer pricing */}
          <TabsContent value="customer-pricing">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Users className="w-5 h-5" />أسعار مخصصة لعملاء الجملة</CardTitle>
                <CardDescription>حدد سعر خاص لكل عميل أو استثنِ عميلاً من منتج معين</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {initialWholesaleCustomers.map(customer => (
                  <Card key={customer.id} className="border">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                            <Building2 className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-bold">{customer.companyName || customer.name}</h4>
                            <p className="text-sm text-muted-foreground">كود: {customer.code} | خصم: {customer.discount}%</p>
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
                            <TableHead>المنتج</TableHead>
                            <TableHead className="text-center">سعر الجملة</TableHead>
                            <TableHead className="text-center">بعد الخصم</TableHead>
                            <TableHead className="text-center">سعر خاص</TableHead>
                            <TableHead className="text-center">استثناء</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {products.filter(p => p.availableForWholesale).map(product => {
                            const cp = getCustomerPrice(customer.id, product.id);
                            const discounted = Math.round((product.priceWholesale || product.price) * (1 - customer.discount / 100));
                            return (
                              <TableRow key={product.id} className={cp?.isExcluded ? 'opacity-50' : ''}>
                                <TableCell>
                                  <div className="flex items-center gap-2">
                                    <img src={getProductImage(product.id)} alt="" className="w-8 h-8 rounded object-cover" />
                                    <span className="text-sm font-medium">{product.name}</span>
                                  </div>
                                </TableCell>
                                <TableCell className="text-center text-sm">{product.priceWholesale || product.price} ر.س</TableCell>
                                <TableCell className="text-center text-sm text-green-600">{discounted} ر.س</TableCell>
                                <TableCell className="text-center">
                                  <Input
                                    type="number"
                                    className="w-20 h-7 text-center mx-auto"
                                    placeholder="-"
                                    value={cp?.specialPrice || ''}
                                    onChange={e => addCustomerPrice(customer.id, product.id, parseFloat(e.target.value) || 0)}
                                  />
                                </TableCell>
                                <TableCell className="text-center">
                                  <Switch checked={cp?.isExcluded || false} onCheckedChange={() => toggleExclusion(customer.id, product.id)} />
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

        {/* Pricing Dialog */}
        <Dialog open={showPricingDialog} onOpenChange={setShowPricingDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>تعديل أسعار - {selectedProduct?.name}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">سعر البيع (العملاء)</label>
                <Input type="number" value={pricingForm.price} onChange={e => setPricingForm(p => ({ ...p, price: parseFloat(e.target.value) || 0 }))} />
              </div>
              <div>
                <label className="text-sm font-medium">سعر الفرع (داخلي)</label>
                <Input type="number" value={pricingForm.priceInternal} onChange={e => setPricingForm(p => ({ ...p, priceInternal: parseFloat(e.target.value) || 0 }))} />
              </div>
              <div>
                <label className="text-sm font-medium">سعر الجملة</label>
                <Input type="number" value={pricingForm.priceWholesale} onChange={e => setPricingForm(p => ({ ...p, priceWholesale: parseFloat(e.target.value) || 0 }))} />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={savePricing}><Save className="w-4 h-4 ml-1" />حفظ</Button>
              <Button variant="outline" onClick={() => setShowPricingDialog(false)}>إلغاء</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default ProductChannelManagement;
