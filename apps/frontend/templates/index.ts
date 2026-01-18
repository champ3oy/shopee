import { PublicShop, Product } from "@/lib/api";

export interface TemplateProps {
  shop: PublicShop;
  products: Product[];
  slug: string;
  formatCurrency: (amount: number) => string;
}

export interface ProductPageProps {
  shop: PublicShop;
  product: Product;
  slug: string;
  formatCurrency: (amount: number) => string;
}

export interface CartItem {
  productId: string;
  quantity: number;
  product: Product;
}

export interface CartPageProps {
  shop: PublicShop;
  cart: CartItem[];
  slug: string;
  formatCurrency: (amount: number) => string;
  updateQuantity: (productId: string, delta: number) => void;
  removeItem: (productId: string) => void;
  total: number;
  onCheckout: () => void;
  onContinueShopping: () => void;
}

export interface CheckoutPageProps {
  shop: PublicShop;
  cart: CartItem[];
  slug: string;
  formatCurrency: (amount: number) => string;
  total: number;
  onSubmit: (data: {
    name: string;
    email: string;
    phone: string;
    address: string;
  }) => void;
  isSubmitting: boolean;
  orderComplete: boolean;
  orderId: string | null;
  onContinueShopping: () => void;
  onBackToCart: () => void;
}

export interface TemplateSchema {
  settings: {
    id: string;
    type: "text" | "color" | "checkbox" | "image" | "textarea";
    label: string;
    default?: any;
  }[];
}

export interface TemplateLayoutProps {
  shop: PublicShop;
  slug: string;
  children: React.ReactNode;
}

export interface ProductsPageProps {
  shop: PublicShop;
  products: Product[];
  slug: string;
  formatCurrency: (amount: number) => string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  layout: React.ComponentType<TemplateLayoutProps>;
  pages: {
    home: React.ComponentType<TemplateProps>;
    product: React.ComponentType<ProductPageProps>;
    cart: React.ComponentType<CartPageProps>;
    checkout: React.ComponentType<CheckoutPageProps>;
    products: React.ComponentType<ProductsPageProps>;
  };
  schema: TemplateSchema;
}

import { modernTemplate } from "./modern";
import { classicTemplate } from "./classic";

export const templateRegistry: Record<string, Template> = {
  modern: modernTemplate,
  classic: classicTemplate,
};

export function getTemplate(id: string): Template | undefined {
  return templateRegistry[id];
}
