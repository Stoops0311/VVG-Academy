"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, CheckCircle2, AlertTriangle, CreditCard, Shield } from "lucide-react";

const investmentTiers = [
  { value: "explorer", label: "Explorer Tier", amount: "$1,000" },
  { value: "growth", label: "Growth Tier", amount: "$5,000" },
  { value: "premium", label: "Premium Tier", amount: "$25,000" },
  { value: "elite", label: "Elite Tier", amount: "$50,000" },
  { value: "strategic", label: "Strategic Partner", amount: "$100,000" },
  { value: "enterprise", label: "Enterprise Partner", amount: "$200,000" },
];

export default function MockPaymentPage() {
  const [selectedTier, setSelectedTier] = useState("");
  const [processing, setProcessing] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [refNumber, setRefNumber] = useState("");

  const currentTier = investmentTiers.find((t) => t.value === selectedTier);

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTier) return;

    setProcessing(true);
    // Simulate 2-second processing delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const ref = `VVG-PAY-${Date.now().toString(36).toUpperCase()}`;
    setRefNumber(ref);
    setProcessing(false);
    setCompleted(true);
  };

  if (completed) {
    return (
      <div className="px-6 py-16">
        <div className="mx-auto max-w-lg">
          {/* Demo Banner */}
          <div className="mb-6 flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-[0.85rem] text-amber-800">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>This is a <strong>demo/mock</strong> payment portal. No real transactions are processed.</span>
          </div>

          <div className="rounded-xl border border-border bg-white p-10 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="font-heading text-[1.8rem] font-bold text-primary">
              Payment Successful
            </h2>
            <p className="mt-2 text-[0.92rem] text-muted-foreground">
              Your investment has been processed successfully.
            </p>

            <div className="mt-6 rounded-lg bg-muted p-4">
              <div className="mb-2 text-[0.78rem] font-semibold tracking-wider text-muted-foreground uppercase">
                Transaction Reference
              </div>
              <div className="font-heading text-[1.3rem] font-bold text-primary">
                {refNumber}
              </div>
            </div>

            <div className="mt-4 rounded-lg border border-border p-4 text-left">
              <div className="flex justify-between text-[0.88rem]">
                <span className="text-muted-foreground">Tier</span>
                <span className="font-medium text-foreground">
                  {currentTier?.label}
                </span>
              </div>
              <div className="mt-2 flex justify-between text-[0.88rem]">
                <span className="text-muted-foreground">Amount</span>
                <span className="font-bold text-primary">
                  {currentTier?.amount}
                </span>
              </div>
              <div className="mt-2 flex justify-between text-[0.88rem]">
                <span className="text-muted-foreground">Status</span>
                <span className="font-medium text-green-600">Confirmed</span>
              </div>
            </div>

            <Button
              onClick={() => {
                setCompleted(false);
                setSelectedTier("");
              }}
              className="mt-6 bg-primary px-8 py-3 font-semibold text-white hover:bg-secondary"
            >
              Make Another Payment
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-6 py-16">
      <div className="mx-auto max-w-lg">
        {/* Demo Banner */}
        <div className="mb-6 flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-[0.85rem] text-amber-800">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>This is a <strong>demo/mock</strong> payment portal. No real transactions are processed.</span>
        </div>

        {/* Payment Summary Card */}
        <div className="mb-6 rounded-xl border border-border bg-primary p-6 text-white shadow-sm">
          <div className="flex items-center gap-3">
            <CreditCard className="h-6 w-6 text-accent" />
            <h1 className="font-heading text-[1.5rem] font-bold">
              Investment Payment
            </h1>
          </div>
          <p className="mt-2 text-[0.88rem] text-white/60">
            WBG Investment Portal — Secure mock payment processing
          </p>

          <div className="mt-4">
            <Label className="text-[0.82rem] font-medium text-white/70">
              Select Investment Tier
            </Label>
            <Select value={selectedTier} onValueChange={setSelectedTier}>
              <SelectTrigger className="mt-1.5 h-11 w-full border-white/20 bg-white/10 text-white">
                <SelectValue placeholder="Choose a tier..." />
              </SelectTrigger>
              <SelectContent>
                {investmentTiers.map((tier) => (
                  <SelectItem key={tier.value} value={tier.value}>
                    {tier.label} — {tier.amount}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {currentTier && (
            <div className="mt-4 flex items-center justify-between rounded-lg bg-white/10 px-4 py-3">
              <span className="text-[0.88rem] text-white/70">Total Amount</span>
              <span className="font-heading text-[1.6rem] font-bold text-accent">
                {currentTier.amount}
              </span>
            </div>
          )}
        </div>

        {/* Payment Form */}
        <form onSubmit={handlePayment}>
          <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
            <h3 className="mb-4 font-heading text-[1.2rem] font-bold text-primary">
              Card Details
            </h3>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <Label className="text-[0.82rem] font-medium text-foreground">
                  Cardholder Name
                </Label>
                <Input
                  placeholder="John Doe"
                  required
                  className="h-10"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="text-[0.82rem] font-medium text-foreground">
                  Card Number
                </Label>
                <Input
                  placeholder="4242 4242 4242 4242"
                  required
                  maxLength={19}
                  className="h-10 font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <Label className="text-[0.82rem] font-medium text-foreground">
                    Expiry Date
                  </Label>
                  <Input
                    placeholder="MM/YY"
                    required
                    maxLength={5}
                    className="h-10"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label className="text-[0.82rem] font-medium text-foreground">
                    CVC
                  </Label>
                  <Input
                    placeholder="123"
                    required
                    maxLength={4}
                    className="h-10 font-mono"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-[0.78rem] text-muted-foreground">
              <Shield className="h-3.5 w-3.5" />
              <span>Demo mode — no real payment will be processed</span>
            </div>

            <Button
              type="submit"
              disabled={!selectedTier || processing}
              className="mt-5 w-full bg-accent py-3 text-[0.92rem] font-semibold text-primary hover:bg-accent/90 disabled:opacity-50"
            >
              {processing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing Payment...
                </>
              ) : (
                <>Process Payment{currentTier ? ` — ${currentTier.amount}` : ""}</>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
