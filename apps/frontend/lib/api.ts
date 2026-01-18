const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

interface ApiOptions {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
  token?: string;
}

class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function apiRequest<T>(
  endpoint: string,
  options: ApiOptions = {},
): Promise<T> {
  const { method = "GET", body, token } = options;

  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const error = await response
      .json()
      .catch(() => ({ message: "Request failed" }));
    throw new ApiError(response.status, error.message || "Request failed");
  }

  return response.json();
}

// Auth API
export const authApi = {
  register: (data: { email: string; password: string; name: string }) =>
    apiRequest<{
      user: { id: string; email: string; name: string };
      accessToken: string;
    }>("/auth/register", { method: "POST", body: data }),

  login: (data: { email: string; password: string }) =>
    apiRequest<{
      user: { id: string; email: string; name: string };
      accessToken: string;
    }>("/auth/login", { method: "POST", body: data }),

  getMe: (token: string) =>
    apiRequest<{ id: string; email: string; name: string }>("/auth/me", {
      token,
    }),
};

// Shops API
export const shopsApi = {
  list: (token: string) => apiRequest<Shop[]>("/shops", { token }),

  get: (id: string, token: string) =>
    apiRequest<Shop>(`/shops/${id}`, { token }),

  create: (data: CreateShopDto, token: string) =>
    apiRequest<Shop>("/shops", { method: "POST", body: data, token }),

  update: (id: string, data: UpdateShopDto, token: string) =>
    apiRequest<Shop>(`/shops/${id}`, { method: "PATCH", body: data, token }),
};

// Products API
export const productsApi = {
  list: (shopId: string, token: string) =>
    apiRequest<Product[]>(`/shops/${shopId}/products`, { token }),

  get: (id: string, token: string) =>
    apiRequest<Product>(`/products/${id}`, { token }),

  create: (shopId: string, data: CreateProductDto, token: string) =>
    apiRequest<Product>(`/shops/${shopId}/products`, {
      method: "POST",
      body: data,
      token,
    }),

  update: (id: string, data: UpdateProductDto, token: string) =>
    apiRequest<Product>(`/products/${id}`, {
      method: "PATCH",
      body: data,
      token,
    }),

  delete: (id: string, token: string) =>
    apiRequest<void>(`/products/${id}`, { method: "DELETE", token }),
};

// Orders API
export const ordersApi = {
  list: (shopId: string, token: string) =>
    apiRequest<Order[]>(`/shops/${shopId}/orders`, { token }),

  get: (id: string, token: string) =>
    apiRequest<Order>(`/orders/${id}`, { token }),

  updateStatus: (id: string, status: string, token: string) =>
    apiRequest<Order>(`/orders/${id}/status`, {
      method: "PATCH",
      body: { status },
      token,
    }),
};

// Analytics API
export const analyticsApi = {
  get: (shopId: string, token: string) =>
    apiRequest<Analytics>(`/shops/${shopId}/analytics`, { token }),
};

// Payouts API
export const payoutsApi = {
  get: (shopId: string, token: string) =>
    apiRequest<PayoutAccount | null>(`/shops/${shopId}/payout`, { token }),

  create: (shopId: string, data: CreatePayoutDto, token: string) =>
    apiRequest<PayoutAccount>(`/shops/${shopId}/payout`, {
      method: "POST",
      body: data,
      token,
    }),

  update: (shopId: string, data: Partial<CreatePayoutDto>, token: string) =>
    apiRequest<PayoutAccount>(`/shops/${shopId}/payout`, {
      method: "PATCH",
      body: data,
      token,
    }),
};

// Storefront API (public)
export const storefrontApi = {
  getShop: (slug: string) => apiRequest<PublicShop>(`/storefront/${slug}`),

  getProducts: (slug: string) =>
    apiRequest<Product[]>(`/storefront/${slug}/products`),

  getProduct: (slug: string, productId: string) =>
    apiRequest<Product>(`/storefront/${slug}/products/${productId}`),

  createOrder: (slug: string, data: CreateOrderDto) =>
    apiRequest<Order>(`/storefront/${slug}/orders`, {
      method: "POST",
      body: data,
    }),
};

// Types
export interface Shop {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  logo: string | null;
  templateConfig: Record<string, any>;
  template: string;
  isLive: boolean;
  createdAt: string;
}

export interface PublicShop {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  logo: string | null;
  templateConfig: Record<string, any>;
  template: string;
}

export interface Product {
  id: string;
  shopId: string;
  title: string;
  description: string | null;
  price: number;
  images: string[];
  inventory: number;
  isActive: boolean;
  createdAt: string;
}

export interface Order {
  id: string;
  shopId: string;
  customerId: string;
  total: number;
  status:
    | "pending"
    | "confirmed"
    | "processing"
    | "shipped"
    | "delivered"
    | "cancelled";
  shippingAddress: string | null;
  createdAt: string;
  customer?: Customer;
  items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  productId: string;
  quantity: number;
  price: number;
  product?: Product;
}

export interface Customer {
  id: string;
  email: string;
  name: string;
  phone: string | null;
  address: string | null;
}

export interface Analytics {
  totalRevenue: number;
  orderCount: number;
  productCount: number;
  monthlySales: { name: string; total: number }[];
  recentOrders: {
    id: string;
    total: number;
    status: string;
    customerName: string;
    createdAt: string;
  }[];
}

export interface PayoutAccount {
  id: string;
  shopId: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  createdAt: string;
}

// DTOs
export interface CreateShopDto {
  name: string;
  description?: string;
  logo?: string;
  template?: string;
}

export interface UpdateShopDto {
  name?: string;
  description?: string;
  logo?: string;
  template?: string;
  templateConfig?: Record<string, any>;
  isLive?: boolean;
}

export interface CreateProductDto {
  title: string;
  description?: string;
  price: number;
  images?: string[];
  inventory?: number;
}

export interface UpdateProductDto {
  title?: string;
  description?: string;
  price?: number;
  images?: string[];
  inventory?: number;
  isActive?: boolean;
}

export interface CreatePayoutDto {
  bankName: string;
  accountNumber: string;
  accountHolder: string;
}

export interface CreateOrderDto {
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  shippingAddress: string;
  items: { productId: string; quantity: number }[];
}

export { ApiError };
