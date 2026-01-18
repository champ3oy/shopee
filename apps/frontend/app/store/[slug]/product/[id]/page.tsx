"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { storefrontApi, Product, PublicShop } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Store,
  ShoppingCart,
  Minus,
  Plus,
  ArrowLeft,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";

import { getTemplate } from "@/templates";

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const productId = params.id as string;

  const [shop, setShop] = useState<PublicShop | null>(null);
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [shopData, productData] = await Promise.all([
          storefrontApi.getShop(slug),
          storefrontApi.getProduct(slug, productId),
        ]);
        setShop(shopData);
        setProduct(productData);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [slug, productId]);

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

  if (!product || !shop) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Store className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            Product not found
          </h1>
          <Button
            onClick={() => router.push(`/store/${slug}`)}
            variant="outline"
          >
            Back to store
          </Button>
        </div>
      </div>
    );
  }

  const activeTemplate = getTemplate(shop.template) || getTemplate("modern")!;
  const ProductComponent = activeTemplate.pages.product;
  const Layout = activeTemplate.layout;

  return (
    <Layout shop={shop} slug={slug}>
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Button
          variant="ghost"
          className="gap-2 text-muted-foreground hover:text-foreground pl-0"
          onClick={() => router.push(`/store/${slug}`)}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to products
        </Button>
      </div>

      <ProductComponent
        shop={shop}
        product={product}
        slug={slug}
        formatCurrency={formatCurrency}
      />
    </Layout>
  );
}
