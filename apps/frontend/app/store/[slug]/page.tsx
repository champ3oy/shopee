"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { storefrontApi, PublicShop, Product } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Store, ShoppingCart, Loader2 } from "lucide-react";

import { getTemplate } from "@/templates";

export default function StorefrontPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [shop, setShop] = useState<PublicShop | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [shopData, productsData] = await Promise.all([
          storefrontApi.getShop(slug),
          storefrontApi.getProducts(slug),
        ]);
        setShop(shopData);
        setProducts(productsData);
      } catch (err) {
        setError("Shop not found");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [slug]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-GH", {
      style: "currency",
      currency: "GHS",
    }).format(amount);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !shop) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Store className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            Shop not found
          </h1>
          <p className="text-muted-foreground">
            This shop doesn&apos;t exist or is not live yet.
          </p>
        </div>
      </div>
    );
  }

  const activeTemplate = getTemplate(shop.template) || getTemplate("modern")!;
  const HomePage = activeTemplate.pages.home;
  const Layout = activeTemplate.layout;

  return (
    <Layout shop={shop} slug={slug}>
      <HomePage
        shop={shop}
        products={products}
        slug={slug}
        formatCurrency={formatCurrency}
      />
    </Layout>
  );
}
