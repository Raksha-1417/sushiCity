\"use client\";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { fetchMenu, type MenuItem } from "@/lib/api";
import { useCart } from "@/context/cart-context";

export function MenuGrid() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addItem } = useCart();

  useEffect(() => {
    let cancelled = false;

    fetchMenu()
      .then((data) => {
        if (!cancelled) {
          setItems(data);
          setError(null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("Menu is temporarily unavailable.");
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="mt-4 space-y-3">
      <div className="flex items-baseline justify-between">
        <h2 className="text-sm font-semibold tracking-tight text-neutral-50">
          Popular right now
        </h2>
        <span className="text-[11px] text-neutral-500">
          Powered by FastAPI · falls back gracefully if offline
        </span>
      </div>

      {loading ? (
        <p className="text-xs text-neutral-500">Loading menu…</p>
      ) : error ? (
        <p className="text-xs text-red-400">{error}</p>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {items.map((item) => (
            <Card
              key={item.id}
              className="group flex gap-3 overflow-hidden rounded-2xl border-neutral-800 bg-neutral-950/60 p-3 hover:border-neutral-600"
            >
              {item.image && (
                <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-neutral-50">
                      {item.name}
                    </h3>
                    {item.badge && (
                      <Badge className="rounded-full bg-neutral-900 px-2 py-0.5 text-[10px] text-emerald-300 ring-1 ring-emerald-500/40">
                        {item.badge}
                      </Badge>
                    )}
                  </div>
                  <p className="line-clamp-2 text-[11px] leading-snug text-neutral-400">
                    {item.description}
                  </p>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-neutral-50">
                    €{item.price.toFixed(2)}
                  </span>
                  <Button
                    size="sm"
                    className="h-8 rounded-full bg-emerald-500 px-3 text-xs font-medium text-black hover:bg-emerald-400"
                    onClick={() => addItem(item)}
                  >
                    Add
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}


