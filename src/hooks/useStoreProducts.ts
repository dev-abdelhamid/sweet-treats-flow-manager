// Hook to get products from Zustand store for public-facing pages
// Links factory/internal products to the website and branch pages

import { useAljoudiaStore } from '@/store/aljoudiaStore';
import { initialProducts, type ProductData } from '@/data/products';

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

// Map internal product data to public product format
const mapToPublicProduct = (
  product: ProductData, 
  factoryStock: number
): PublicProduct => ({
  id: product.id,
  name: product.name,
  nameEn: product.nameEn,
  price: product.pricing.retail,
  category: product.category,
  description: product.description,
  descriptionEn: product.descriptionEn,
  image: product.image || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
  unit: product.defaultUnit,
  inStock: factoryStock > 0,
  stockQuantity: factoryStock,
  availableForWebsite: product.availableForWebsite,
  availableForBranches: product.availableForBranches,
  availableForWholesale: product.availableForWholesale,
  priceBranch: product.pricing.internal,
  priceWholesale: product.pricing.wholesale,
  priceRetail: product.pricing.retail,
});

export const useWebsiteProducts = (): PublicProduct[] => {
  const factoryInventory = useAljoudiaStore(s => s.factoryInventory);
  
  return initialProducts
    .filter(p => p.availableForWebsite && p.status === 'active')
    .map(p => {
      const inv = factoryInventory.find(i => i.productId === p.id);
      return mapToPublicProduct(p, inv?.quantity ?? 0);
    });
};

export const useBranchProducts = (branchId: string): (PublicProduct & { branchStock: number })[] => {
  const branchInventory = useAljoudiaStore(s => s.branchInventory);
  const factoryInventory = useAljoudiaStore(s => s.factoryInventory);
  
  return initialProducts
    .filter(p => p.availableForBranches && p.status === 'active')
    .map(p => {
      const branchInv = branchInventory.find(i => i.branchId === branchId && i.productId === p.id);
      const factoryInv = factoryInventory.find(i => i.productId === p.id);
      return {
        ...mapToPublicProduct(p, factoryInv?.quantity ?? 0),
        price: p.pricing.internal, // Branch uses internal price
        branchStock: branchInv?.quantity ?? Math.floor(Math.random() * 30) + 5,
      };
    });
};

export const useWholesaleProducts = (): PublicProduct[] => {
  const factoryInventory = useAljoudiaStore(s => s.factoryInventory);
  
  return initialProducts
    .filter(p => p.availableForWholesale && p.status === 'active')
    .map(p => {
      const inv = factoryInventory.find(i => i.productId === p.id);
      return {
        ...mapToPublicProduct(p, inv?.quantity ?? 0),
        price: p.pricing.wholesale,
      };
    });
};
