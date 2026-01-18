import {
  TemplateProps,
  ProductPageProps,
  Template,
  CartPageProps,
  CheckoutPageProps,
  ProductsPageProps,
  TemplateLayoutProps,
} from "../index";
import Link from "next/link";
import {
  Store,
  ShoppingCart,
  Minus,
  Plus,
  Trash2,
  CheckCircle,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const CART_KEY = "shopee_cart";

const ClassicTemplate: React.FC<TemplateProps> = ({
  shop,
  products,
  slug,
  formatCurrency,
}) => {
  const bannerImage = shop.templateConfig?.bannerImage;

  return (
    <>
      <section className="relative">
        <div
          className={`w-full overflow-hidden ${bannerImage ? "h-[300px] md:h-[450px]" : "h-[150px] md:h-[200px] bg-secondary/20"}`}
        >
          {bannerImage ? (
            <img
              src={bannerImage}
              alt={shop.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-linear-to-r from-muted/50 to-muted" />
          )}
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative -mt-16 md:-mt-24 text-center">
          <div className="inline-block p-2 bg-background rounded-full shadow-xl">
            {shop.logo ? (
              <img
                src={shop.logo}
                alt={shop.name}
                className="h-32 w-32 md:h-48 md:w-48 rounded-full object-cover border-4 border-background"
              />
            ) : (
              <div className="h-32 w-32 md:h-48 md:w-48 rounded-full bg-primary text-primary-foreground flex items-center justify-center border-4 border-background">
                <Store className="h-16 w-16" />
              </div>
            )}
          </div>
          <div className="mt-6 mb-16 space-y-2">
            <h1 className="text-4xl font-bold tracking-tight text-foreground">
              {shop.name}
            </h1>
            {shop.description && (
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-serif italic">
                {shop.description}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="border-t pt-8 mb-12 flex items-center justify-between">
          <h2 className="text-3xl font-serif font-semibold uppercase tracking-widest text-muted-foreground/80 text-center flex-1">
            Our Collection
          </h2>
          <Link
            href={`/store/${slug}/shop`}
            className="text-sm font-bold uppercase tracking-widest text-primary hover:italic"
          >
            View All Collection &rarr;
          </Link>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 6).map((product) => (
              <Link
                key={product.id}
                href={`/store/${slug}/product/${product.id}`}
                className="group flex flex-col items-center text-center space-y-4"
              >
                <div className="aspect-square w-full overflow-hidden rounded-sm bg-muted relative">
                  {product.images && product.images.length > 0 ? (
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-muted">
                      <Store className="h-12 w-12 text-muted-foreground/30" />
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif text-xl text-foreground group-hover:italic transition-all">
                    {product.title}
                  </h3>
                  <p className="text-primary font-semibold text-lg">
                    {formatCurrency(product.price)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 border rounded-lg italic font-serif">
            <h3 className="text-lg font-medium">No products found</h3>
          </div>
        )}
      </section>

      {shop.templateConfig?.featuredImages &&
        shop.templateConfig.featuredImages.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-muted/30">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-serif font-semibold uppercase tracking-widest text-muted-foreground/80">
                Gallery
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {(shop.templateConfig.featuredImages as string[]).map(
                (url, i) => (
                  <div
                    key={i}
                    className="aspect-square overflow-hidden rounded-sm border"
                  >
                    <img
                      src={url}
                      alt={`Feature ${i}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ),
              )}
            </div>
          </section>
        )}
    </>
  );
};

const ClassicShopPage: React.FC<ProductsPageProps> = ({
  products,
  slug,
  formatCurrency,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="border-b-4 border-double border-muted-foreground/30 pb-8 mb-16 text-center">
        <h1 className="text-5xl font-serif font-bold uppercase tracking-[0.3em] text-foreground">
          The Full Collection
        </h1>
        <p className="mt-4 text-muted-foreground italic font-serif">
          Browse our complete selection of {products.length} curated items
        </p>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/store/${slug}/product/${product.id}`}
              className="group flex flex-col items-center text-center space-y-4"
            >
              <div className="aspect-square w-full overflow-hidden rounded-sm bg-muted relative shadow-sm border border-muted-foreground/10">
                {product.images && product.images.length > 0 ? (
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-muted">
                    <Store className="h-12 w-12 text-muted-foreground/30" />
                  </div>
                )}
                {product.inventory === 0 && (
                  <div className="absolute inset-0 bg-background/40 backdrop-blur-[1px] flex items-center justify-center">
                    <Badge
                      variant="secondary"
                      className="font-serif uppercase tracking-widest bg-background/80"
                    >
                      Archive Only
                    </Badge>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <h3 className="font-serif text-2xl text-foreground group-hover:italic transition-all duration-300">
                  {product.title}
                </h3>
                <p className="text-primary font-bold text-xl tracking-tight">
                  {formatCurrency(product.price)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 border-2 border-double border-muted-foreground/20 rounded-sm italic font-serif">
          <p className="text-xl font-serif text-muted-foreground">
            The collection is currently unavailable
          </p>
        </div>
      )}
    </div>
  );
};

const ClassicProductPage: React.FC<ProductPageProps> = ({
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
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid md:grid-cols-2 gap-16">
        <div className="aspect-square bg-muted rounded-sm overflow-hidden shadow-inner">
          {product.images && product.images.length > 0 ? (
            <img
              src={product.images[0]}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-muted">
              <Store className="h-24 w-24 text-muted-foreground/30" />
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <div className="border-b pb-8 mb-8">
            <h1 className="text-4xl font-serif font-bold text-foreground mb-4 uppercase tracking-widest">
              {product.title}
            </h1>
            <p className="text-2xl font-serif italic text-primary">
              {formatCurrency(product.price)}
            </p>
          </div>

          <div className="space-y-8 flex-1">
            {product.description && (
              <div className="prose prose-neutral dark:prose-invert max-w-none">
                <p className="text-muted-foreground leading-relaxed font-serif text-lg italic">
                  {product.description}
                </p>
              </div>
            )}

            <div className="flex items-center gap-4">
              {product.inventory > 0 ? (
                <Badge variant="outline" className="font-serif">
                  {product.inventory} Available
                </Badge>
              ) : (
                <Badge variant="destructive" className="font-serif">
                  Sold Out
                </Badge>
              )}
            </div>

            {product.inventory > 0 && (
              <div className="space-y-6 pt-8 border-t border-dashed">
                <div className="flex items-center justify-between max-w-[200px]">
                  <span className="text-sm font-serif uppercase tracking-widest text-muted-foreground">
                    Quantity
                  </span>
                  <div className="flex items-center border rounded-sm">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 rounded-none border-r"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-10 text-center font-medium">
                      {quantity}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 rounded-none border-l"
                      onClick={() =>
                        setQuantity(Math.min(product.inventory, quantity + 1))
                      }
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>

                <Button
                  className="w-full h-12 rounded-sm text-lg font-serif uppercase tracking-widest"
                  onClick={addToCart}
                >
                  <ShoppingCart className="h-5 w-5 mr-3" />
                  Add To Collection
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ClassicCartPage: React.FC<CartPageProps> = ({
  cart,
  formatCurrency,
  updateQuantity,
  removeItem,
  total,
  onCheckout,
  onContinueShopping,
}) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12 border-b pb-8">
        <h1 className="text-4xl font-serif font-bold text-foreground mb-4 uppercase tracking-widest">
          Your Collection
        </h1>
        <Button
          variant="link"
          className="text-muted-foreground font-serif italic"
          onClick={onContinueShopping}
        >
          &larr; Return to Gallery
        </Button>
      </div>

      {cart.length > 0 ? (
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            {cart.map((item) => (
              <div
                key={item.productId}
                className="flex gap-6 border-b border-dashed pb-8 last:border-0"
              >
                <div className="w-32 h-32 rounded-sm bg-muted overflow-hidden shrink-0 shadow-sm border border-muted-foreground/10">
                  {item.product.images && item.product.images.length > 0 ? (
                    <img
                      src={item.product.images[0]}
                      alt={item.product.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Store className="h-10 w-10 text-muted-foreground/30" />
                    </div>
                  )}
                </div>
                <div className="flex-1 flex flex-col justify-between py-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-serif text-foreground font-medium mb-1">
                        {item.product.title}
                      </h3>
                      <p className="text-primary font-serif italic">
                        {formatCurrency(item.product.price)}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-muted-foreground hover:text-destructive h-8 w-8 p-0 rounded-full"
                      onClick={() => removeItem(item.productId)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border rounded-sm bg-background">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 rounded-none border-r"
                        onClick={() => updateQuantity(item.productId, -1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-10 text-center font-serif text-sm">
                        {item.quantity}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 rounded-none border-l"
                        onClick={() => updateQuantity(item.productId, 1)}
                        disabled={item.quantity >= item.product.inventory}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                    <p className="font-serif text-lg font-bold">
                      {formatCurrency(item.product.price * item.quantity)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="border border-double border-muted-foreground/30 p-8 rounded-sm sticky top-24 bg-muted/5">
              <h3 className="font-serif text-2xl font-bold mb-6 text-center uppercase tracking-tighter">
                Summary
              </h3>
              <div className="space-y-4 mb-8 font-serif pb-6 border-b">
                <div className="flex justify-between text-muted-foreground italic">
                  <span>Subtotal</span>
                  <span>{formatCurrency(total)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground italic">
                  <span>Delivery</span>
                  <span>Complimentary</span>
                </div>
              </div>
              <div className="flex justify-between text-xl font-bold mb-8 font-serif">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
              <Button
                className="w-full h-12 rounded-sm font-serif uppercase tracking-widest text-lg"
                onClick={onCheckout}
              >
                Proceed to Checkout
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-32 border border-double border-muted-foreground/20 rounded-sm italic font-serif">
          <p className="text-muted-foreground mb-8 font-serif text-lg">
            Your collection is currently empty
          </p>
          <Button
            onClick={onContinueShopping}
            variant="outline"
            className="rounded-sm font-serif uppercase tracking-widest px-8"
          >
            Explore the Collection
          </Button>
        </div>
      )}
    </div>
  );
};

const ClassicCheckoutPage: React.FC<CheckoutPageProps> = ({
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
      <div className="min-h-[60vh] flex items-center justify-center p-4 font-serif">
        <div className="max-w-lg w-full text-center space-y-8 animate-in fade-in zoom-in duration-500">
          <div className="h-24 w-24 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
            <CheckCircle className="h-12 w-12 text-primary" />
          </div>
          <div className="space-y-4">
            <h1 className="text-4xl font-serif font-bold text-foreground uppercase tracking-widest">
              Order Received
            </h1>
            <p className="text-muted-foreground italic text-lg leading-relaxed">
              We appreciate your business. Your order has been registered and is
              being prepared with care.
            </p>
          </div>
          <div className="py-2 px-6 border border-dashed rounded-full inline-block">
            <p className="text-sm text-muted-foreground uppercase tracking-widest">
              Reference: #{orderId?.slice(0, 8).toUpperCase()}
            </p>
          </div>
          <div className="pt-8">
            <Button
              onClick={onContinueShopping}
              variant="outline"
              size="lg"
              className="w-full rounded-sm uppercase tracking-widest"
            >
              Back to Storefront
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-16 font-serif">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-foreground mb-4 uppercase tracking-[0.2em]">
          Finalize Order
        </h1>
        <Button
          variant="link"
          className="text-muted-foreground italic lg:hidden"
          onClick={onBackToCart}
        >
          &larr; Back to cart
        </Button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-7 space-y-16">
            <section className="space-y-10">
              <div className="flex items-center gap-4 border-b pb-4">
                <span className="flex items-center justify-center w-8 h-8 rounded-full border border-primary text-primary font-bold text-sm">
                  1
                </span>
                <h2 className="text-2xl font-bold uppercase tracking-widest">
                  Customer Details
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label
                    htmlFor="name"
                    className="uppercase tracking-widest text-xs"
                  >
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="E.g. Alexander Hamilton"
                    className="rounded-none border-x-0 border-t-0 border-b-2 bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary transition-colors h-10 shadow-none border-muted-foreground/30"
                    required
                  />
                </div>
                <div className="space-y-3">
                  <Label
                    htmlFor="email"
                    className="uppercase tracking-widest text-xs"
                  >
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alexander@example.com"
                    className="rounded-none border-x-0 border-t-0 border-b-2 bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary transition-colors h-10 shadow-none border-muted-foreground/30"
                    required
                  />
                </div>
              </div>
              <div className="space-y-3">
                <Label
                  htmlFor="phone"
                  className="uppercase tracking-widest text-xs"
                >
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="rounded-none border-x-0 border-t-0 border-b-2 bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary transition-colors h-10 shadow-none border-muted-foreground/30"
                />
              </div>
            </section>

            <section className="space-y-10">
              <div className="flex items-center gap-4 border-b pb-4">
                <span className="flex items-center justify-center w-8 h-8 rounded-full border border-primary text-primary font-bold text-sm">
                  2
                </span>
                <h2 className="text-2xl font-bold uppercase tracking-widest">
                  Shipping Destination
                </h2>
              </div>
              <div className="space-y-3">
                <Label
                  htmlFor="address"
                  className="uppercase tracking-widest text-xs"
                >
                  Full Address *
                </Label>
                <Textarea
                  id="address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street, unit number, city, and province..."
                  rows={4}
                  className="rounded-none border-2 bg-transparent focus-visible:ring-0 focus-visible:border-primary transition-colors resize-none shadow-none border-muted-foreground/30"
                  required
                />
              </div>
            </section>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-double border-muted-foreground/30 p-10 rounded-sm sticky top-24 bg-muted/5">
              <h3 className="text-2xl font-bold mb-8 text-center uppercase tracking-widest pb-4 border-b">
                Order Overview
              </h3>
              <div className="space-y-4 max-h-[30vh] overflow-y-auto pr-4 mb-8">
                {cart.map((item) => (
                  <div
                    key={item.productId}
                    className="flex justify-between items-baseline gap-4 italic"
                  >
                    <span className="text-muted-foreground">
                      {item.product.title} × {item.quantity}
                    </span>
                    <span className="font-bold shrink-0">
                      {formatCurrency(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="space-y-4 border-t pt-8 mb-8 pb-8 border-b">
                <div className="flex justify-between text-muted-foreground italic">
                  <span>Subtotal</span>
                  <span>{formatCurrency(total)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground italic">
                  <span>Delivery</span>
                  <span>Complimentary</span>
                </div>
              </div>
              <div className="flex justify-between text-2xl font-bold mb-8">
                <span>Grand Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
              <Button
                type="submit"
                className="w-full h-14 rounded-none uppercase tracking-[0.3em] font-bold text-lg hover:italic transition-all"
                disabled={isSubmitting}
              >
                {isSubmitting && (
                  <Loader2 className="h-5 w-5 animate-spin mr-3 shrink-0" />
                )}
                Finalize Purchase
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

const ClassicLayout: React.FC<TemplateLayoutProps> = ({
  shop,
  slug,
  children,
}) => {
  return (
    <div
      className="min-h-screen bg-background text-foreground flex flex-col font-serif"
      style={
        {
          "--primary": shop.templateConfig?.accentColor || undefined,
        } as React.CSSProperties
      }
    >
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <Link href={`/store/${slug}`} className="flex items-center gap-4">
              {shop.logo ? (
                <img
                  src={shop.logo}
                  alt={shop.name}
                  className="h-10 w-10 rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              ) : (
                <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center border-2 border-primary/20">
                  <Store className="h-5 w-5" />
                </div>
              )}
              <span className="font-bold text-xl uppercase tracking-[0.2em]">
                {shop.name}
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-8">
              <Link
                href={`/store/${slug}`}
                className="text-xs font-bold uppercase tracking-[0.2em] hover:text-primary transition-colors"
              >
                Home
              </Link>
              <Link
                href={`/store/${slug}/shop`}
                className="text-xs font-bold uppercase tracking-[0.2em] hover:text-primary transition-colors border-l pl-8 border-muted-foreground/30"
              >
                Collection
              </Link>
            </nav>
          </div>

          <Link href={`/store/${slug}/cart`}>
            <Button
              variant="link"
              className="gap-2 uppercase tracking-widest text-xs font-bold hover:italic"
            >
              <ShoppingCart className="h-4 w-4" />
              Bag
            </Button>
          </Link>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t bg-muted/30 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4 text-center md:text-left">
              <h3 className="text-2xl font-bold uppercase tracking-[0.3em]">
                {shop.name}
              </h3>
              {shop.description && (
                <p className="text-sm italic text-muted-foreground max-w-sm">
                  {shop.description}
                </p>
              )}
            </div>
            <div className="text-center md:text-right space-y-2">
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold">
                Est. {new Date().getFullYear()}
              </p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest">
                © {shop.name}. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export const classicTemplate: Template = {
  id: "classic",
  name: "Classic Retail",
  description: "Traditional layout with a focus on products",
  layout: ClassicLayout,
  pages: {
    home: ClassicTemplate,
    product: ClassicProductPage,
    cart: ClassicCartPage,
    checkout: ClassicCheckoutPage,
    products: ClassicShopPage,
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
        id: "bannerImage",
        type: "image",
        label: "Banner Image",
      },
      {
        id: "featuredImages",
        type: "image",
        label: "Featured Gallery",
      },
    ],
  },
};
