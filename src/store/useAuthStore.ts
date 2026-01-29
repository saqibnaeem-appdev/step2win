import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  username?: string;
  email?: string;
}

interface AuthState {
  isAuthenticated: boolean;
  user?: User;
  login: (userData?: User) => void;
  logout: () => void;
  _hasHydrated: boolean;
  setHasHydrated: (state: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    set => ({
      isAuthenticated: false,
      user: undefined,
      _hasHydrated: false,
      setHasHydrated: state => set({ _hasHydrated: state }),

      login: userData => set({ isAuthenticated: true, user: userData }),
      logout: () => set({ isAuthenticated: false, user: undefined }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => state => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
