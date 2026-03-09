import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { OrderChannel, DeliveryMethod } from './aljoudiaStore';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  category?: string;
}

export interface CartContext {
  channel: OrderChannel;
  branchId?: string;
  branchName?: string;
}

interface CartState {
  items: CartItem[];
  cartContext: CartContext | null;
  deliveryMethod: DeliveryMethod;
  pickupBranchId: string | null;

  setCartContext: (ctx: CartContext) => void;
  setDeliveryMethod: (method: DeliveryMethod) => void;
  setPickupBranchId: (branchId: string | null) => void;
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      cartContext: null,
      deliveryMethod: 'delivery',
      pickupBranchId: null,

      setCartContext: (ctx) => {
        const current = get().cartContext;
        // If switching context (different channel/branch), clear cart
        if (current && (current.channel !== ctx.channel || current.branchId !== ctx.branchId)) {
          set({ items: [], cartContext: ctx });
        } else {
          set({ cartContext: ctx });
        }
      },

      setDeliveryMethod: (method) => set({ deliveryMethod: method }),
      setPickupBranchId: (branchId) => set({ pickupBranchId: branchId }),
      
      addItem: (item) => set((state) => {
        const existingItem = state.items.find((i) => i.id === item.id);
        if (existingItem) {
          return {
            items: state.items.map((i) =>
              i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
            ),
          };
        }
        return { items: [...state.items, { ...item, quantity: 1 }] };
      }),
      
      removeItem: (id) => set((state) => ({
        items: state.items.filter((i) => i.id !== id),
      })),
      
      updateQuantity: (id, quantity) => set((state) => ({
        items: quantity <= 0
          ? state.items.filter((i) => i.id !== id)
          : state.items.map((i) => (i.id === id ? { ...i, quantity } : i)),
      })),
      
      clearCart: () => set({ items: [], cartContext: null, deliveryMethod: 'delivery', pickupBranchId: null }),
      
      getTotal: () => {
        const state = get();
        return state.items.reduce((total, item) => total + item.price * item.quantity, 0);
      },
      
      getItemCount: () => {
        const state = get();
        return state.items.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: 'aljoudia-cart',
    }
  )
);
