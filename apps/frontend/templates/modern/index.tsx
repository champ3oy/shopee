import {
  TemplateProps,
  ProductPageProps,
  CartPageProps,
  CheckoutPageProps,
  ProductsPageProps,
  TemplateLayoutProps,
  Template,
} from "../index";
import Link from "next/link";
import {
  Store,
  ShoppingCart,
  Minus,
  Plus,
  ArrowLeft,
  Trash2,
  ArrowRight,
  CheckCircle,
  Loader2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const CART_KEY = "shopee_cart";

const ModernTemplate: React.FC<TemplateProps> = ({
  shop,
  products,
  slug,
  formatCurrency,
}) => {
  return (
    <>
      <section className="py-24 md:py-32 bg-secondary/30">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-primary">
            {shop.name}
          </h1>
          {shop.description && (
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {shop.description}
            </p>
          )}
        </div>
      </section>

      {shop.templateConfig?.featuredImages &&
        shop.templateConfig.featuredImages.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-b">
            <h2 className="text-2xl font-semibold tracking-tight mb-8">
              Featured
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(shop.templateConfig.featuredImages as string[]).map(
                (url, i) => (
                  <div
                    key={i}
                    className="aspect-video overflow-hidden rounded-2xl group relative"
                  >
                    <img
                      src={url}
                      alt={`Feature ${i}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                ),
              )}
            </div>
          </section>
        )}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-4">
          <h2 className="text-2xl font-semibold tracking-tight">
            Latest Products
          </h2>
          <Link
            href={`/store/${slug}/shop`}
            className="text-sm font-medium text-primary hover:underline"
          >
            View All Products →
          </Link>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
            {products.slice(0, 8).map((product) => (
              <Link
                key={product.id}
                href={`/store/${slug}/product/${product.id}`}
                className="group"
              >
                <div className="aspect-3/4 overflow-hidden rounded-xl bg-secondary relative group-hover:opacity-90 transition-opacity shadow-sm border border-border/50">
                  {product.images && product.images.length > 0 ? (
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-secondary">
                      <Store className="h-12 w-12 text-muted-foreground/30" />
                    </div>
                  )}
                  {product.inventory === 0 && (
                    <div className="absolute inset-0 bg-background/60 backdrop-blur-[1px] flex items-center justify-center">
                      <Badge variant="secondary" className="font-medium">
                        Out of Stock
                      </Badge>
                    </div>
                  )}
                </div>

                <div className="mt-4 space-y-1">
                  <h3 className="font-medium text-base text-foreground group-hover:text-primary transition-colors leading-tight">
                    {product.title}
                  </h3>
                  <p className="text-muted-foreground text-sm font-medium">
                    {formatCurrency(product.price)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 border rounded-2xl border-dashed">
            <Store className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
            <h3 className="text-lg font-medium">No products found</h3>
          </div>
        )}
      </section>
    </>
  );
};

const ModernShopPage: React.FC<ProductsPageProps> = ({
  products,
  slug,
  formatCurrency,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-col md:flex-row items-baseline justify-between mb-12 gap-4 border-b pb-8">
        <h1 className="text-4xl font-bold tracking-tight text-primary">
          All Products
        </h1>
        <div className="text-sm text-muted-foreground">
          Showing all {products.length} items
        </div>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/store/${slug}/product/${product.id}`}
              className="group"
            >
              <div className="aspect-3/4 overflow-hidden rounded-xl bg-secondary relative group-hover:opacity-90 transition-opacity shadow-sm border border-border/50">
                {product.images && product.images.length > 0 ? (
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-secondary">
                    <Store className="h-12 w-12 text-muted-foreground/30" />
                  </div>
                )}
                {product.inventory === 0 && (
                  <div className="absolute inset-0 bg-background/60 backdrop-blur-[1px] flex items-center justify-center">
                    <Badge variant="secondary" className="font-medium">
                      Out of Stock
                    </Badge>
                  </div>
                )}
              </div>

              <div className="mt-4 space-y-1">
                <h3 className="font-medium text-base text-foreground group-hover:text-primary transition-colors leading-tight">
                  {product.title}
                </h3>
                <p className="text-muted-foreground text-sm font-medium">
                  {formatCurrency(product.price)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 border rounded-2xl border-dashed">
          <Store className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
          <h3 className="text-lg font-medium">No products found</h3>
        </div>
      )}
    </div>
  );
};

const ModernProductPage: React.FC<ProductPageProps> = ({
  product,
  slug,
  formatCurrency,
}) => {
  const [quantity, setQuantity] = useState(1);

  const addToCart = () => {
    const cartKey = `${CART_KEY}_${slug}`;
    const existingCart = localStorage.getItem(cartKey);
    const cart = existingCart ? JSON.parse(existingCart) : [];

    const existingItem = cart.find(
      (item: any) => item.productId === product.id,
    );
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({ productId: product.id, quantity, product });
    }

    localStorage.setItem(cartKey, JSON.stringify(cart));
    toast.success("Added to cart!");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 pb-20">
      <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
        <div className="aspect-square bg-secondary rounded-2xl overflow-hidden border border-border/50">
          {product.images && product.images.length > 0 ? (
            <img
              src={product.images[0]}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-secondary">
              <Store className="h-24 w-24 text-muted-foreground/30" />
            </div>
          )}
        </div>

        <div className="space-y-8">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight text-foreground">
              {product.title}
            </h1>
            <p className="text-2xl font-medium text-muted-foreground">
              {formatCurrency(product.price)}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {product.inventory > 0 ? (
              <Badge
                variant="outline"
                className="bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20"
              >
                {product.inventory} in stock
              </Badge>
            ) : (
              <Badge variant="destructive">Out of stock</Badge>
            )}
          </div>

          {product.description && (
            <div className="prose prose-neutral dark:prose-invert">
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Description
              </h3>
              <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                {product.description}
              </p>
            </div>
          )}

          {product.inventory > 0 && (
            <div className="space-y-6 pt-6 border-t">
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-muted-foreground">
                  Quantity
                </span>
                <div className="flex items-center rounded-md border bg-background">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 rounded-none rounded-l-md"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="h-3 w-3" />
                  </Button>
                  <span className="w-12 text-center text-sm font-medium">
                    {quantity}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 rounded-none rounded-r-md"
                    onClick={() =>
                      setQuantity(Math.min(product.inventory, quantity + 1))
                    }
                  >
                    <Plus className="h-3 w-3" />
                  </Button>
                </div>
              </div>

              <Button
                className="w-full h-12 text-base font-medium"
                onClick={addToCart}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart - {formatCurrency(product.price * quantity)}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ModernCartPage: React.FC<CartPageProps> = ({
  cart,
  formatCurrency,
  updateQuantity,
  removeItem,
  total,
  onCheckout,
  onContinueShopping,
}) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Button
        variant="ghost"
        className="gap-2 text-muted-foreground hover:text-foreground pl-0 mb-6"
        onClick={onContinueShopping}
      >
        <ArrowLeft className="h-4 w-4" />
        Continue Shopping
      </Button>

      <h1 className="text-3xl font-bold tracking-tight mb-8 flex items-center gap-3 text-primary">
        Your Cart
      </h1>

      {cart.length > 0 ? (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <Card
                key={item.productId}
                className="shadow-sm border-border/50 overflow-hidden"
              >
                <CardContent className="p-4 flex gap-4">
                  <div className="w-24 h-24 rounded-lg bg-secondary/50 overflow-hidden shrink-0">
                    {item.product.images && item.product.images.length > 0 ? (
                      <img
                        src={item.product.images[0]}
                        alt={item.product.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Store className="h-8 w-8 text-muted-foreground/30" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                    <div>
                      <h3 className="font-medium text-foreground truncate">
                        {item.product.title}
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {formatCurrency(item.product.price)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center rounded-md border bg-background overflow-hidden border-border/50">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 rounded-none"
                          onClick={() => updateQuantity(item.productId, -1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center text-xs font-medium">
                          {item.quantity}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 rounded-none"
                          onClick={() => updateQuantity(item.productId, 1)}
                          disabled={item.quantity >= item.product.inventory}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <div className="flex items-center gap-4">
                        <p className="font-semibold text-foreground text-sm">
                          {formatCurrency(item.product.price * item.quantity)}
                        </p>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-muted-foreground hover:text-destructive h-8 w-8 p-0"
                          onClick={() => removeItem(item.productId)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="lg:col-span-1">
            <Card className="shadow-sm border-border/50 bg-secondary/10 sticky top-24">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4 text-primary">
                  Order Summary
                </h3>
                <div className="space-y-3 mb-6 border-b border-border/50 pb-6">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Subtotal</span>
                    <span>{formatCurrency(total)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Shipping</span>
                    <span className="text-green-600 font-medium italic">
                      Free
                    </span>
                  </div>
                </div>
                <div className="flex justify-between text-lg font-bold text-foreground mb-6">
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
                <Button className="w-full h-11" onClick={onCheckout}>
                  Checkout
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      ) : (
        <div className="text-center py-24 border rounded-2xl border-dashed border-border/50 bg-secondary/5">
          <ShoppingCart className="h-12 w-12 mx-auto text-muted-foreground/30 mb-4" />
          <h2 className="text-xl font-semibold mb-2">Your cart is empty</h2>
          <Button
            onClick={onContinueShopping}
            variant="outline"
            className="mt-4"
          >
            Browse Products
          </Button>
        </div>
      )}
    </div>
  );
};

const ModernCheckoutPage: React.FC<CheckoutPageProps> = ({
  cart,
  total,
  formatCurrency,
  onSubmit,
  isSubmitting,
  orderComplete,
  orderId,
  onContinueShopping,
  onBackToCart,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ name, email, phone, address });
  };

  if (orderComplete) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-4">
        <Card className="max-w-md w-full border-none bg-background shadow-none text-center">
          <CardContent className="pt-8 space-y-6">
            <div className="h-20 w-20 mx-auto rounded-full bg-primary/5 flex items-center justify-center">
              <CheckCircle className="h-10 w-10 text-primary" />
            </div>
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight text-foreground">
                Order Confirmed
              </h1>
              <p className="text-muted-foreground text-sm">
                Thank you for your order. We&apos;ll process it shortly.
              </p>
            </div>
            <div className="py-2 px-4 bg-secondary/50 rounded-lg inline-block border border-border/50">
              <p className="text-xs font-mono text-muted-foreground">
                Order ID: {orderId?.slice(0, 8)}
              </p>
            </div>
            <div className="pt-4">
              <Button onClick={onContinueShopping} size="lg" className="w-full">
                Continue Shopping
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <Button
        variant="ghost"
        className="gap-2 text-muted-foreground hover:text-foreground pl-0 mb-8"
        onClick={onBackToCart}
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Cart
      </Button>

      <h1 className="text-4xl font-bold tracking-tight mb-12 text-primary">
        Checkout
      </h1>

      <form onSubmit={handleSubmit}>
        <div className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3 space-y-10">
            <section className="space-y-6">
              <h2 className="text-xl font-semibold tracking-tight">
                Contact Information
              </h2>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="h-11 bg-secondary/20"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="h-11 bg-secondary/20"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone (optional)</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="h-11 bg-secondary/20"
                />
              </div>
            </section>

            <section className="space-y-6">
              <h2 className="text-xl font-semibold tracking-tight">
                Shipping Address
              </h2>
              <div className="space-y-2">
                <Label htmlFor="address">Full Address *</Label>
                <Textarea
                  id="address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="123 Main St, Apt 4, City, State 12345"
                  rows={4}
                  className="resize-none bg-secondary/20"
                  required
                />
              </div>
            </section>
          </div>

          <div className="lg:col-span-2">
            <Card className="shadow-none bg-secondary/10 border border-border/50 sticky top-24">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg text-primary">
                  Order Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4 max-h-[40vh] overflow-y-auto pr-2">
                  {cart.map((item) => (
                    <div
                      key={item.productId}
                      className="flex justify-between text-sm"
                    >
                      <span className="text-muted-foreground">
                        {item.product.title} × {item.quantity}
                      </span>
                      <span className="font-medium">
                        {formatCurrency(item.product.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-border/50 pt-6 space-y-3">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Subtotal</span>
                    <span>{formatCurrency(total)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Shipping</span>
                    <span className="text-green-600 font-medium italic">
                      Free
                    </span>
                  </div>
                </div>
                <div className="border-t border-border/50 pt-4 flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
                <Button
                  type="submit"
                  className="w-full h-12 text-base font-medium mt-4"
                  disabled={isSubmitting}
                >
                  {isSubmitting && (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  )}
                  Complete Order
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
};

const ModernLayout: React.FC<TemplateLayoutProps> = ({
  shop,
  slug,
  children,
}) => {
  return (
    <div
      className="min-h-screen bg-background text-foreground flex flex-col"
      style={
        {
          "--primary": shop.templateConfig?.accentColor || undefined,
        } as React.CSSProperties
      }
    >
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href={`/store/${slug}`} className="flex items-center gap-3">
              {shop.logo ? (
                <img
                  src={shop.logo}
                  alt={shop.name}
                  className="h-8 w-8 rounded-full object-cover"
                />
              ) : (
                <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                  <Store className="h-4 w-4" />
                </div>
              )}
              <span className="font-semibold text-lg tracking-tight">
                {shop.name}
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link
                href={`/store/${slug}`}
                className="text-sm font-medium hover:text-primary transition-colors"
              >
                Home
              </Link>
              <Link
                href={`/store/${slug}/shop`}
                className="text-sm font-medium hover:text-primary transition-colors"
              >
                Shop
              </Link>
            </nav>
          </div>

          <Link href={`/store/${slug}/cart`}>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 transition-transform active:scale-95"
            >
              <ShoppingCart className="h-4 w-4" />
              Cart
            </Button>
          </Link>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t bg-secondary/10 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <Store className="h-5 w-5 text-primary" />
            <span className="font-bold uppercase tracking-widest text-sm">
              {shop.name}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {shop.name}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export const modernTemplate: Template = {
  id: "modern",
  name: "Modern Minimal",
  description: "Clean, monochrome, and professional",
  layout: ModernLayout,
  pages: {
    home: ModernTemplate,
    product: ModernProductPage,
    cart: ModernCartPage,
    checkout: ModernCheckoutPage,
    products: ModernShopPage,
  },
  schema: {
    settings: [
      {
        id: "accentColor",
        type: "color",
        label: "Accent Color",
        default: "#000000",
      },
      {
        id: "featuredImages",
        type: "image",
        label: "Featured Gallery",
      },
    ],
  },
};
