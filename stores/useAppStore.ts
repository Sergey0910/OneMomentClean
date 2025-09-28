import { create } from 'zustand';

interface User {
  id: string;
  phone: string;
  name?: string;
}

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  modifiers?: any[];
}

interface AppState {
  // Пользователь
  user: User | null;
  isAuthenticated: boolean;
  
  // Корзина
  cart: CartItem[];
  cartTotal: number;
  
  // Ресторан
  currentRestaurant: any;
  currentTable: string | null;
  
  // Действия
  setUser: (user: User) => void;
  logout: () => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  setRestaurant: (restaurant: any) => void;
  setTable: (tableNumber: string) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  // Начальное состояние
  user: null,
  isAuthenticated: false,
  cart: [],
  cartTotal: 0,
  currentRestaurant: null,
  currentTable: null,

  // Действия
  setUser: (user) => set({ 
    user, 
    isAuthenticated: true 
  }),
  
  logout: () => set({ 
    user: null, 
    isAuthenticated: false,
    cart: [],
    cartTotal: 0 
  }),
  
  addToCart: (item) => set((state) => {
    const existingItem = state.cart.find(i => i.id === item.id);
    let newCart;
    
    if (existingItem) {
      newCart = state.cart.map(i => 
        i.id === item.id 
          ? { ...i, quantity: i.quantity + item.quantity }
          : i
      );
    } else {
      newCart = [...state.cart, item];
    }
    
    const total = newCart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    
    return { cart: newCart, cartTotal: total };
  }),
  
  removeFromCart: (itemId) => set((state) => {
    const newCart = state.cart.filter(i => i.id !== itemId);
    const total = newCart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    return { cart: newCart, cartTotal: total };
  }),
  
  clearCart: () => set({ 
    cart: [], 
    cartTotal: 0 
  }),
  
  setRestaurant: (restaurant) => set({ 
    currentRestaurant: restaurant 
  }),
  
  setTable: (tableNumber) => set({ 
    currentTable: tableNumber 
  }),
}));
