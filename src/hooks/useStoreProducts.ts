// Hook to get products from Zustand store for public-facing pages
// Links factory/internal products to the website and branch pages

import { useAljoudiaStore, type Product } from '@/store/aljoudiaStore';

export interface PublicProduct {
  id: string;
  name: string;
  nameEn: string;
  price: number;
  category: string;
  description: string;
  descriptionEn: string;
  image: string;
  unit: string;
  inStock: boolean;
  stockQuantity: number;
  availableForWebsite: boolean;
  availableForBranches: boolean;
  availableForWholesale: boolean;
  priceBranch: number;
  priceWholesale: number;
  priceRetail: number;
}

const mapToPublicProduct = (
  product: Product, 
  factoryStock: number
): PublicProduct => ({
  id: product.id,
  name: product.name,
  nameEn: product.nameEn || product.name,
  price: product.price,
  category: product.category,
  description: product.description,
  descriptionEn: product.descriptionEn || product.description,
  image: product.image || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
  unit: product.unit || 'قطعة',
  inStock: factoryStock > 0,
  stockQuantity: factoryStock,
  availableForWebsite: product.availableForWebsite ?? true,
  availableForBranches: product.availableForBranches ?? true,
  availableForWholesale: product.availableForWholesale ?? false,
  priceBranch: product.priceInternal || product.price,
  priceWholesale: product.priceWholesale || product.price,
  priceRetail: product.price,
});

export const useWebsiteProducts = (): PublicProduct[] => {
  const products = useAljoudiaStore(s => s.products);
  const factoryInventory = useAljoudiaStore(s => s.factoryInventory);
  
  return products
    .filter(p => p.isActive && (p.availableForWebsite ?? true))
    .map(p => {
      const inv = factoryInventory.find(i => i.productId === p.id);
      return mapToPublicProduct(p, inv?.quantity ?? 0);
    });
};

export const useBranchProducts = (branchId: string): (PublicProduct & { branchStock: number })[] => {
  const products = useAljoudiaStore(s => s.products);
  const branchInventory = useAljoudiaStore(s => s.branchInventory);
  const factoryInventory = useAljoudiaStore(s => s.factoryInventory);
  
  return products
    .filter(p => p.isActive && (p.availableForBranches ?? true))
    .map(p => {
      const branchInv = branchInventory.find(i => i.branchId === branchId && i.productId === p.id);
      const factoryInv = factoryInventory.find(i => i.productId === p.id);
      return {
        ...mapToPublicProduct(p, factoryInv?.quantity ?? 0),
        price: p.priceInternal || p.price,
        branchStock: branchInv?.quantity ?? Math.floor(Math.random() * 30) + 5,
      };
    });
};

export const useWholesaleProducts = (): PublicProduct[] => {
  const products = useAljoudiaStore(s => s.products);
  const factoryInventory = useAljoudiaStore(s => s.factoryInventory);
  
  return products
    .filter(p => p.isActive && (p.availableForWholesale ?? false))
    .map(p => {
      const inv = factoryInventory.find(i => i.productId === p.id);
      return {
        ...mapToPublicProduct(p, inv?.quantity ?? 0),
        price: p.priceWholesale || p.price,
      };
    });
};
