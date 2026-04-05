import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCartStore = create(
  persist(
    (set, get) => ({
      cart: [],
      
      addToCart: (product) => {
        const cart = get().cart;
        const existingItem = cart.find((item) => item._id === product._id);

        if (existingItem) {
          set({
            cart: cart.map((item) =>
              item._id === product._id 
                ? { ...item, quantity: item.quantity + 1 } 
                : item
            ),
          });
        } else {
          set({ cart: [...cart, { ...product, quantity: 1 }] });
        }
      },

      removeFromCart: (id) => 
        set({ cart: get().cart.filter((item) => item._id !== id) }),

      updateQuantity: (id, quantity) => 
        set({
          cart: get().cart.map((item) =>
            item._id === id ? { ...item, quantity: Math.max(1, quantity) } : item
          ),
        }),

      clearCart: () => set({ cart: [] }),

      getTotalPrice: () => {
        return get().cart.reduce((total, item) => total + item.price * item.quantity, 0);
      },
      
      getCartCount: () => {
        return get().cart.reduce((total, item) => total + item.quantity, 0);
      }
    }),
    {
      name: 'zenith-cart-storage', // unique name for localStorage
    }
  )
);

export default useCartStore;