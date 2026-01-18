"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { shopsApi } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { Loader2, Store, Plus } from "lucide-react";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { AppSidebar } from "./app-sidebar";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const {
    user,
    token,
    activeShop,
    shops,
    isLoading,
    setActiveShop,
    refreshShops,
  } = useAuth();
  const router = useRouter();
  const [showCreateShop, setShowCreateShop] = useState(false);
  const [newShopName, setNewShopName] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [user, isLoading, router]);

  const handleCreateShop = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setIsCreating(true);

    try {
      const newShop = await shopsApi.create({ name: newShopName }, token);
      await refreshShops();
      setActiveShop(newShop);
      setShowCreateShop(false);
      setNewShopName("");
      toast.success("Shop created successfully!");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to create shop",
      );
    } finally {
      setIsCreating(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <SidebarProvider>
      <AppSidebar onCreateShop={() => setShowCreateShop(true)} />
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-2 border-b bg-background/80 px-4 backdrop-blur-md transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <div className="font-medium">{activeShop?.name || "Dashboard"}</div>
          </div>
        </header>

        <main className="flex flex-1 flex-col gap-4 p-4 pt-0">
          {activeShop ? (
            <div className="flex-1 space-y-4 p-4 pt-6">{children}</div>
          ) : shops.length === 0 ? (
            <div className="flex items-center justify-center h-full min-h-[50vh]">
              <div className="text-center">
                <div className="h-20 w-20 mx-auto mb-6 rounded-2xl bg-muted/50 flex items-center justify-center">
                  <Store className="h-10 w-10 text-muted-foreground" />
                </div>
                <h2 className="text-2xl font-bold mb-2">
                  Create your first shop
                </h2>
                <p className="text-muted-foreground mb-6">
                  Get started by creating your online store
                </p>
                <Button onClick={() => setShowCreateShop(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Shop
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full min-h-[50vh]">
              <p className="text-muted-foreground">Select a shop to continue</p>
            </div>
          )}
        </main>

        <Dialog open={showCreateShop} onOpenChange={setShowCreateShop}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create a new shop</DialogTitle>
              <DialogDescription>
                Give your shop a name to get started. You can customize it
                later.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleCreateShop}>
              <div className="py-4">
                <Label htmlFor="shopName">Shop name</Label>
                <Input
                  id="shopName"
                  value={newShopName}
                  onChange={(e) => setNewShopName(e.target.value)}
                  placeholder="My Awesome Store"
                  className="mt-2"
                  required
                />
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowCreateShop(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isCreating}>
                  {isCreating && (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  )}
                  Create Shop
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </SidebarInset>
    </SidebarProvider>
  );
}
