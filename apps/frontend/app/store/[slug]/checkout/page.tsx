"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { storefrontApi, PublicShop, Product, CreateOrderDto } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Store, Loader2, CheckCircle, ArrowLeft } from "lucide-react";

import { CartItem, getTemplate } from "@/templates";

const CART_KEY = "shopee_cart";

export default function CheckoutPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const [shop, setShop] = useState<PublicShop | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);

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

    const cartKey = `${CART_KEY}_${slug}`;
    const savedCart = localStorage.getItem(cartKey);
    if (savedCart) {
      const parsedCart = JSON.parse(savedCart);
      if (parsedCart.length === 0) {
        router.push(`/store/${slug}/cart`);
      }
      setCart(parsedCart);
    } else {
      router.push(`/store/${slug}/cart`);
    }
  }, [slug, router]);

  const handleSubmit = async (data: {
    name: string;
    email: string;
    phone: string;
    address: string;
  }) => {
    if (cart.length === 0) return;

    setIsSubmitting(true);

    try {
      const orderData: CreateOrderDto = {
        customerName: data.name,
        customerEmail: data.email,
        customerPhone: data.phone || undefined,
        shippingAddress: data.address,
        items: cart.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
      };

      const order = await storefrontApi.createOrder(slug, orderData);
      setOrderId(order.id);
      setOrderComplete(true);

      // Clear cart
      const cartKey = `${CART_KEY}_${slug}`;
      localStorage.removeItem(cartKey);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to place order",
      );
    } finally {
      setIsSubmitting(false);
    }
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
  const CheckoutComponent = activeTemplate.pages.checkout;
  const Layout = activeTemplate.layout;

  return (
    <Layout shop={shop} slug={slug}>
      <CheckoutComponent
        shop={shop}
        cart={cart}
        slug={slug}
        formatCurrency={formatCurrency}
        total={total}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        orderComplete={orderComplete}
        orderId={orderId}
        onContinueShopping={() => router.push(`/store/${slug}`)}
        onBackToCart={() => router.push(`/store/${slug}/cart`)}
      />
    </Layout>
  );
}
