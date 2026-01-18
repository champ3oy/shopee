"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { authApi, shopsApi, Shop } from "./api";

interface User {
  id: string;
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  activeShop: Shop | null;
  shops: Shop[];
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  setActiveShop: (shop: Shop) => void;
  refreshShops: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TOKEN_KEY = "shopee_token";
const ACTIVE_SHOP_KEY = "shopee_active_shop";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [activeShop, setActiveShopState] = useState<Shop | null>(null);
  const [shops, setShops] = useState<Shop[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Initialize from localStorage
  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem(TOKEN_KEY);
      if (storedToken) {
        try {
          const userData = await authApi.getMe(storedToken);
          setUser(userData);
          setToken(storedToken);

          // Load shops
          const userShops = await shopsApi.list(storedToken);
          setShops(userShops);

          // Restore active shop
          const storedShopId = localStorage.getItem(ACTIVE_SHOP_KEY);
          if (storedShopId) {
            const shop = userShops.find((s) => s.id === storedShopId);
            if (shop) {
              setActiveShopState(shop);
            } else if (userShops.length > 0) {
              setActiveShopState(userShops[0]);
            }
          } else if (userShops.length > 0) {
            setActiveShopState(userShops[0]);
          }
        } catch {
          // Token invalid, clear it
          localStorage.removeItem(TOKEN_KEY);
          localStorage.removeItem(ACTIVE_SHOP_KEY);
        }
      }
      setIsLoading(false);
    };

    initAuth();
  }, []);

  const login = async (email: string, password: string) => {
    const response = await authApi.login({ email, password });
    setUser(response.user);
    setToken(response.accessToken);
    localStorage.setItem(TOKEN_KEY, response.accessToken);

    // Load shops after login
    const userShops = await shopsApi.list(response.accessToken);
    setShops(userShops);
    if (userShops.length > 0) {
      setActiveShopState(userShops[0]);
      localStorage.setItem(ACTIVE_SHOP_KEY, userShops[0].id);
    }

    router.push("/dashboard");
  };

  const register = async (email: string, password: string, name: string) => {
    const response = await authApi.register({ email, password, name });
    setUser(response.user);
    setToken(response.accessToken);
    localStorage.setItem(TOKEN_KEY, response.accessToken);
    router.push("/dashboard");
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setActiveShopState(null);
    setShops([]);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ACTIVE_SHOP_KEY);
    router.push("/login");
  };

  const setActiveShop = (shop: Shop) => {
    setActiveShopState(shop);
    localStorage.setItem(ACTIVE_SHOP_KEY, shop.id);
  };

  const refreshShops = async () => {
    if (token) {
      const userShops = await shopsApi.list(token);
      setShops(userShops);
      if (userShops.length > 0 && !activeShop) {
        setActiveShop(userShops[0]);
      }
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        activeShop,
        shops,
        isLoading,
        login,
        register,
        logout,
        setActiveShop,
        refreshShops,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

export function useRequireAuth() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [user, isLoading, router]);

  return { user, isLoading };
}
