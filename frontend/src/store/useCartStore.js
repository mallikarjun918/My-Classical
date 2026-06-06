import { create } from 'zustand';

export const useCartStore = create((set) => ({
  cartItems: (() => {
    try {
      const item = localStorage.getItem('cartItems');
      const parsed = item ? JSON.parse(item) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  })(),
  addToCart: (item) => set((state) => {
    const existItem = state.cartItems.find((x) => x.id === item.id);
    let updatedCartItems;
    if (existItem) {
      updatedCartItems = state.cartItems.map((x) =>
        x.id === existItem.id ? item : x
      );
    } else {
      updatedCartItems = [...state.cartItems, item];
    }
    localStorage.setItem('cartItems', JSON.stringify(updatedCartItems));
    return { cartItems: updatedCartItems };
  }),
  removeFromCart: (id) => set((state) => {
    const updatedCartItems = state.cartItems.filter((x) => x.id !== id);
    localStorage.setItem('cartItems', JSON.stringify(updatedCartItems));
    return { cartItems: updatedCartItems };
  }),
  clearCart: () => set(() => {
    localStorage.removeItem('cartItems');
    return { cartItems: [] };
  }),
}));
