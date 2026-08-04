import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  username: string;
  role: string;
}

interface AuthState {
  user: User | null;
  login: (username: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: (username) => set({ user: { username, role: 'admin' } }),
      logout: () => set({ user: null }),
    }),
    {
      name: 'bellvie-auth-storage',
    }
  )
);
