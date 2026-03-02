import { create } from "zustand";
import { apiRequest } from "@/lib/queryClient";

interface AuthUser {
  id: number;
  fullName: string;
  email: string;
  role: string;
  phone?: string;
}

interface AuthState {
  user: AuthUser | null;
  loading: boolean;
  setUser: (user: AuthUser | null) => void;
  login: (email: string, password: string) => Promise<void>;
  register: (fullName: string, email: string, password: string, phone?: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

export const useAuth = create<AuthState>((set) => ({
  user: null,
  loading: true,
  setUser: (user) => set({ user }),
  login: async (email, password) => {
    const res = await apiRequest("POST", "/api/auth/login", { email, password });
    const data = await res.json();
    set({ user: data.user });
  },
  register: async (fullName, email, password, phone) => {
    const res = await apiRequest("POST", "/api/auth/register", { fullName, email, password, phone });
    const data = await res.json();
    set({ user: data.user });
  },
  logout: async () => {
    await apiRequest("POST", "/api/auth/logout");
    set({ user: null });
  },
  checkAuth: async () => {
    try {
      const res = await fetch("/api/auth/me", { credentials: "include" });
      if (res.ok) {
        const user = await res.json();
        set({ user, loading: false });
      } else {
        set({ user: null, loading: false });
      }
    } catch {
      set({ user: null, loading: false });
    }
  },
}));
