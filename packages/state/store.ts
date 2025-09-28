import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Types
export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  modifiers?: Record<string, any>;
}

export interface AppState {
  // User
  user: any | null;
  setUser: (user: any) => void;
  
  // Cart
  cartItems: CartItem[];
  addToCart: (item: CartItem) => void;
  updateCartItem: (id: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  
  // Session
  currentSession: any | null;
  setCurrentSession: (session: any) => void;
  
  // Restaurant
  currentRestaurant: any | null;
  setCurrentRestaurant: (restaurant: any) => void;
  
  // Settings
  settings: any;
  updateSettings: (settings: any) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      // Initial state
      user: null,
      cartItems: [],
      currentSession: null,
      currentRestaurant: null,
      settings: {},

      // User actions
      setUser: (user) => set({ user }),

      // Cart actions
      addToCart: (item) =>
        set((state) => {
          const existing = state.cartItems.find((i) => i.id === item.id);
          if (existing) {
            return {
              cartItems: state.cartItems.map((i) =>
                i.id === item.id
                  ? { ...i, quantity: i.quantity + item.quantity }
                  : i
              ),
            };
          }
          return { cartItems: [...state.cartItems, item] };
        }),

      updateCartItem: (id, quantity) =>
        set((state) => ({
          cartItems: state.cartItems.map((item) =>
            item.id === id ? { ...item, quantity } : item
          ),
        })),

      removeFromCart: (id) =>
        set((state) => ({
          cartItems: state.cartItems.filter((item) => item.id !== id),
        })),

      clearCart: () => set({ cartItems: [] }),

      // Session actions
      setCurrentSession: (session) => set({ currentSession: session }),

      // Restaurant actions
      setCurrentRestaurant: (restaurant) =>
        set({ currentRestaurant: restaurant }),

      // Settings actions
      updateSettings: (settings) =>
        set((state) => ({ settings: { ...state.settings, ...settings } })),
    }),
    {
      name: 'onemoment-storage',
    }
  )
);