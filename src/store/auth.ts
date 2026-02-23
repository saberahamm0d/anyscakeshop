import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '@/types';

interface AuthState {
  user: User | null;
  isAdmin: boolean;
  isLoading: boolean;
  token: string | null;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  login: (token: string, user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAdmin: false,
      isLoading: true,
      token: null,
      
      setUser: (user) => set({ 
        user, 
        isAdmin: user?.role === 'admin',
        isLoading: false 
      }),
      
      setLoading: (loading) => set({ isLoading: loading }),
      
      login: (token, user) => set({ 
        token, 
        user, 
        isAdmin: user?.role === 'admin',
        isLoading: false 
      }),
      
      logout: () => set({ user: null, isAdmin: false, token: null }),
    }),
    {
      name: 'anys-cake-auth',
    }
  )
);
