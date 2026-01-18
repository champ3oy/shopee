"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { storefrontApi, PublicShop, Product } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Store, Trash2, Minus, Plus, Loader2 } from "lucide-react";

import { CartItem, getTemplate } from "@/templates";

const CART_KEY = "shopee_cart";

export default function CartPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const [shop, setShop] = useState<PublicShop | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchShop = async () => {
      try {
        const shopData = await storefrontApi.getShop(slug);
        setShop(shopData);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchShop();

    // Load cart from localStorage
    const cartKey = `${CART_KEY}_${slug}`;
    const savedCart = localStorage.getItem(cartKey);
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, [slug]);

  const updateCart = (newCart: CartItem[]) => {
    const cartKey = `${CART_KEY}_${slug}`;
    setCart(newCart);
    localStorage.setItem(cartKey, JSON.stringify(newCart));
  };

  const updateQuantity = (productId: string, delta: number) => {
    const newCart = cart
      .map((item) => {
        if (item.productId === productId) {
          const newQuantity = item.quantity + delta;
          if (newQuantity <= 0) return null;
          return {
            ...item,
            quantity: Math.min(newQuantity, item.product.inventory),
          };
        }
        return item;
      })
      .filter(Boolean) as CartItem[];
    updateCart(newCart);
  };

  const removeItem = (productId: string) => {
    updateCart(cart.filter((item) => item.productId !== productId));
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-GH", {
      style: "currency",
      currency: "GHS",
    }).format(amount);
  };

  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  if (isLoading || !shop) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const activeTemplate = getTemplate(shop.template) || getTemplate("modern")!;
  const CartComponent = activeTemplate.pages.cart;
  const Layout = activeTemplate.layout;

  return (
    <Layout shop={shop} slug={slug}>
      <CartComponent
        shop={shop}
        cart={cart}
        slug={slug}
        formatCurrency={formatCurrency}
        updateQuantity={updateQuantity}
        removeItem={removeItem}
        total={total}
        onCheckout={() => router.push(`/store/${slug}/checkout`)}
        onContinueShopping={() => router.push(`/store/${slug}`)}
      />
    </Layout>
  );
}
