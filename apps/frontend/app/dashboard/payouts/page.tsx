"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import { payoutsApi, PayoutAccount, CreatePayoutDto } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "sonner";
import { Loader2, CreditCard, Building, User } from "lucide-react";

export default function PayoutsPage() {
  const { token, activeShop } = useAuth();
  const [payout, setPayout] = useState<PayoutAccount | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountHolder, setAccountHolder] = useState("");

  useEffect(() => {
    const fetchPayout = async () => {
      if (!token || !activeShop) return;
      setIsLoading(true);
      try {
        const data = await payoutsApi.get(activeShop.id, token);
        if (data) {
          setPayout(data);
          setBankName(data.bankName);
          setAccountNumber(data.accountNumber);
          setAccountHolder(data.accountHolder);
        }
      } catch {
        // No payout account yet
      } finally {
        setIsLoading(false);
      }
    };

    fetchPayout();
  }, [token, activeShop]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !activeShop) return;
    setIsSaving(true);

    try {
      const data: CreatePayoutDto = {
        bankName,
        accountNumber,
        accountHolder,
      };
      const result = await payoutsApi.create(activeShop.id, data, token);
      setPayout(result);
      toast.success("Payout account saved successfully!");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to save payout account",
      );
    } finally {
      setIsSaving(false);
    }
  };

  if (!activeShop) {
    return null;
  }

  return (
    <div className="flex-1 space-y-4 p-8 pt-6 max-w-2xl">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Payouts</h2>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Bank Account</CardTitle>
          <CardDescription>
            Where you&apos;ll receive your earnings
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              <div className="h-10 bg-muted rounded animate-pulse" />
              <div className="h-10 bg-muted rounded animate-pulse" />
              <div className="h-10 bg-muted rounded animate-pulse" />
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="bankName">Bank Name</Label>
                <div className="relative">
                  <Building className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="bankName"
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    placeholder="Chase Bank"
                    className="pl-9"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="accountNumber">Account Number</Label>
                <div className="relative">
                  <CreditCard className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="accountNumber"
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    placeholder="••••••••1234"
                    className="pl-9"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="accountHolder">Account Holder Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="accountHolder"
                    value={accountHolder}
                    onChange={(e) => setAccountHolder(e.target.value)}
                    placeholder="John Doe"
                    className="pl-9"
                    required
                  />
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <Button type="submit" disabled={isSaving}>
                  {isSaving && (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  )}
                  {payout ? "Update Account" : "Add Account"}
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>

      <div className="mt-6 p-4 bg-muted/50 border rounded-lg">
        <p className="text-sm text-muted-foreground">
          <strong>Note:</strong> This is a demo application. No real payments
          will be processed.
        </p>
      </div>
    </div>
  );
}
