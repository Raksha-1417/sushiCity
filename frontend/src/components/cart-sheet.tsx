\"use client\";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import { useCart } from "@/context/cart-context";
import { createCheckout } from "@/lib/api";

type CartSheetProps = {
  inline?: boolean;
};

export function CartSheet({ inline }: CartSheetProps) {
  const { items, subtotal } = useCart();
  const [open, setOpen] = useState(false);

  if (inline) {
    return (
      <aside className="sticky top-4 flex h-[420px] flex-col rounded-2xl border border-neutral-800 bg-neutral-950/80 p-4">
        <CartContent subtotal={subtotal} />
      </aside>
    );
  }

  return (
    <>
      <div className="mt-4 flex items-center justify-between rounded-full border border-neutral-800 bg-neutral-950/90 px-4 py-3 text-xs text-neutral-200 shadow-2xl shadow-black/60 md:hidden">
        <div>
          <p className="font-medium">
            {items.length} items · €{subtotal.toFixed(2)}
          </p>
          <p className="text-[11px] text-neutral-500">View order & checkout</p>
        </div>
        <Button
          size="sm"
          className="h-8 rounded-full bg-emerald-500 px-4 text-xs font-semibold text-black hover:bg-emerald-400"
          onClick={() => setOpen(true)}
        >
          Open cart
        </Button>
      </div>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="bottom" className="h-[70vh] border-neutral-800 bg-neutral-950">
          <SheetHeader>
            <SheetTitle className="text-neutral-50">Your order</SheetTitle>
          </SheetHeader>
          <div className="mt-4 h-full">
            <CartContent subtotal={subtotal} />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}

function CartContent({ subtotal }: { subtotal: number }) {
  const { items } = useCart();

  const handleCheckout = async (provider: "stripe" | "paypal") => {
    try {
      const session = await createCheckout(items, provider);
      if (session.checkout_url) {
        window.location.href = session.checkout_url;
      }
    } catch (err) {
      // For now, just log; could show toast UI
      console.error("Checkout failed", err);
    }
  };

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="space-y-3 text-xs text-neutral-200">
        {items.length === 0 ? (
          <p className="text-[11px] text-neutral-500">
            Your cart is empty. Add a few rolls or a box to get started.
          </p>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-2 rounded-xl bg-neutral-900/80 px-3 py-2"
            >
              <div>
                <p className="text-[11px] text-neutral-500">
                  {item.quantity}×
                </p>
                <p className="text-xs font-medium text-neutral-100">
                  {item.name}
                </p>
              </div>
              <span className="text-xs font-semibold text-neutral-50">
                €{(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))
        )}
        <Separator className="border-neutral-800" />
        <div className="flex items-center justify-between text-[11px] text-neutral-400">
          <span>Subtotal</span>
          <span className="text-xs font-semibold text-neutral-50">
            €{subtotal.toFixed(2)}
          </span>
        </div>
        <div className="flex items-center justify-between text-[11px] text-neutral-400">
          <span>Delivery</span>
          <span>€0.00</span>
        </div>
      </div>
      <div className="mt-4 space-y-2 text-[11px] text-neutral-400">
        <div className="flex gap-2">
          <Button
            disabled={items.length === 0}
            className="h-9 w-full rounded-full bg-emerald-500 text-xs font-semibold text-black hover:bg-emerald-400"
            onClick={() => handleCheckout("stripe")}
          >
            Pay with Stripe
          </Button>
          <Button
            variant="outline"
            disabled={items.length === 0}
            className="h-9 w-full rounded-full border-neutral-700 bg-neutral-900 text-xs font-semibold text-neutral-100 hover:border-neutral-500"
            onClick={() => handleCheckout("paypal")}
          >
            Pay with PayPal
          </Button>
        </div>
        <p className="text-[10px] text-neutral-500">
          Payments are simulated: the backend returns demo checkout URLs for
          Stripe and PayPal. Swap in real keys & logic when you connect your
          live accounts.
        </p>
      </div>
    </div>
  );
}

