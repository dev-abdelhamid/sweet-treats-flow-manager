
import { apiService } from './api';
import { Product } from '@/store/aljoudiaStore';

export interface CreateProductRequest {
  name: string;
  category: string;
  price: number;
  description: string;
  departmentId?: string;
  image?: File | string;
}

export interface ProductFilters {
  category?: string;
  departmentId?: string;
  isActive?: boolean;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  page?: number;
  limit?: number;
}

export class ProductService {
  // الحصول على جميع المنتجات مع التصفية
  async getProducts(filters?: ProductFilters): Promise<Product[]> {
    const queryParams = new URLSearchParams();
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString());
        }
      });
    }
    
    const endpoint = `/products${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return apiService.get<Product[]>(endpoint);
  }

  // الحصول على منتج واحد
  async getProduct(productId: string): Promise<Product> {
    return apiService.get<Product>(`/products/${productId}`);
  }

  // إنشاء منتج جديد
  async createProduct(productData: CreateProductRequest): Promise<Product> {
    // إذا كانت هناك صورة، نرفعها أولاً
    if (productData.image instanceof File) {
      const imageUrl = await this.uploadProductImage(productData.image);
      productData.image = imageUrl;
    }
    
    return apiService.post<Product>('/products', productData);
  }

  // تحديث منتج
  async updateProduct(productId: string, productData: Partial<CreateProductRequest>): Promise<Product> {
    // إذا كانت هناك صورة جديدة، نرفعها أولاً
    if (productData.image instanceof File) {
      const imageUrl = await this.uploadProductImage(productData.image);
      productData.image = imageUrl;
    }
    
    return apiService.put<Product>(`/products/${productId}`, productData);
  }

  // حذف منتج
  async deleteProduct(productId: string): Promise<void> {
    return apiService.delete(`/products/${productId}`);
  }

  // تفعيل/إلغاء تفعيل منتج
  async toggleProductStatus(productId: string): Promise<Product> {
    return apiService.patch<Product>(`/products/${productId}/toggle-status`, {});
  }

  // رفع صورة المنتج
  async uploadProductImage(file: File): Promise<string> {
    const formData = new FormData();
    formData.append('image', file);
    
    try {
      const response = await fetch(`${apiService['baseURL']}/products/upload-image`, {
        method: 'POST',
        body: formData,
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`,
        },
      });
      
      if (!response.ok) {
        throw new Error('فشل في رفع الصورة');
      }
      
      const data = await response.json();
      return data.imageUrl;
    } catch (error) {
      console.error('Image upload failed:', error);
      throw new Error('فشل في رفع الصورة');
    }
  }

  // البحث في المنتجات
  async searchProducts(query: string): Promise<Product[]> {
    return apiService.get<Product[]>(`/products/search?q=${encodeURIComponent(query)}`);
  }

  // الحصول على المنتجات حسب القسم
  async getProductsByDepartment(departmentId: string): Promise<Product[]> {
    return apiService.get<Product[]>(`/departments/${departmentId}/products`);
  }
}

export const productService = new ProductService();
