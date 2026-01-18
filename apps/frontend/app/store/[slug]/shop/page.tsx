"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { storefrontApi, PublicShop, Product } from "@/lib/api";
import { Loader2 } from "lucide-react";
import { getTemplate } from "@/templates";

export default function ShopProductsPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [shop, setShop] = useState<PublicShop | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [shopData, productsData] = await Promise.all([
          storefrontApi.getShop(slug),
          storefrontApi.getProducts(slug),
        ]);
        setShop(shopData);
        setProducts(productsData);
      } catch (err) {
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

  if (isLoading || !shop) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const activeTemplate = getTemplate(shop.template) || getTemplate("modern")!;
  const ProductsPageComponent = activeTemplate.pages.products;
  const Layout = activeTemplate.layout;

  return (
    <Layout shop={shop} slug={slug}>
      <ProductsPageComponent
        shop={shop}
        products={products}
        slug={slug}
        formatCurrency={formatCurrency}
      />
    </Layout>
  );
}
