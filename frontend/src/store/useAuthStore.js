import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null, // Initial state: No one is logged in
  isAuthenticated: false,
  
  // These will be used later when we connect the backend
  setUser: (userData) => set({ user: userData, isAuthenticated: !!userData }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));