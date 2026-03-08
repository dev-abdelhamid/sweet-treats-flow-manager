// Product image imports - centralized mapping
import shaburaImg from '@/assets/products/shabura.jpg';
import chocolateCakeImg from '@/assets/products/chocolate-cake.jpg';
import basbousaImg from '@/assets/products/basbousa.jpg';
import kunafaImg from '@/assets/products/kunafa.jpg';
import tiramisuImg from '@/assets/products/tiramisu.jpg';
import cheesePastryImg from '@/assets/products/cheese-pastry.jpg';
import arabicBreadImg from '@/assets/products/arabic-bread.jpg';
import basbousaArishteImg from '@/assets/products/basbousa-arishte.jpg';
import basbousaKitkatImg from '@/assets/products/basbousa-kitkat.jpg';

export const productImages: Record<string, string> = {
  'product-1': shaburaImg,
  'product-2': chocolateCakeImg,
  'product-3': basbousaImg,
  'product-4': kunafaImg,
  'product-5': tiramisuImg,
  'product-6': cheesePastryImg,
  'product-7': arabicBreadImg,
  'product-8': basbousaArishteImg,
  'product-9': basbousaArishteImg, // same style
  'product-10': basbousaKitkatImg,
};

export const getProductImage = (productId: string, fallback?: string): string => {
  return productImages[productId] || fallback || '/placeholder.svg';
};
