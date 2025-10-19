import {create} from 'zustand';
import {User} from '../types/auth';

type UserStore = {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;

  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearUser: () => void;
};

const useUserStore = create<UserStore>(set => ({
  user: null,
  isLoading: false,
  error: null,
  isAuthenticated: false,

  setUser: user =>
    set({
      user,
      isAuthenticated: !!user,
      error: null,
    }),

  setLoading: isLoading => set({isLoading}),

  setError: error => set({error}),

  clearUser: () =>
    set({
      user: null,
      isAuthenticated: false,
      error: null,
    }),
}));

export default useUserStore;
