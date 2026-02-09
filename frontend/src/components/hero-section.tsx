import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function HeroSection() {
  return (
    <section className="mt-6 grid gap-4 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-500/40">
            Berlin · Friedrichshagen
          </Badge>
          <span className="text-xs text-neutral-400">
            Today · 11:30 – 22:30
          </span>
        </div>
        <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          Order modern Japanese food with{" "}
          <span className="bg-gradient-to-r from-emerald-300 via-cyan-300 to-sky-300 bg-clip-text text-transparent">
            beautiful presentation
          </span>
          .
        </h1>
        <p className="max-w-xl text-sm text-neutral-400 md:text-sm">
          Crafted rolls, poke bowls, and warm dishes. Curated for Lieferando
          but designed here with a smoother, high-end ordering flow.
        </p>
        <div className="flex flex-wrap gap-3 text-xs text-neutral-300">
          <span className="rounded-full bg-neutral-900 px-3 py-1">
            ⭐ 4.7 · 1.2k+ ratings
          </span>
          <span className="rounded-full bg-neutral-900 px-3 py-1">
            €€ · Free delivery above 30€
          </span>
          <span className="rounded-full bg-neutral-900 px-3 py-1">
            Sushi · Bowls · Drinks
          </span>
        </div>
      </div>

      <Card className="flex items-center justify-between gap-4 rounded-2xl border-neutral-800 bg-gradient-to-br from-neutral-900 via-neutral-900 to-neutral-950 px-4 py-4 md:px-5">
        <div className="space-y-2 text-xs text-neutral-300">
          <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-500">
            Delivery snapshot
          </p>
          <div className="flex gap-4">
            <div>
              <p className="text-[11px] text-neutral-400">Delivery time</p>
              <p className="text-sm font-semibold text-neutral-50">
                30–45 min
              </p>
            </div>
            <div>
              <p className="text-[11px] text-neutral-400">Min. order</p>
              <p className="text-sm font-semibold text-neutral-50">€15.00</p>
            </div>
            <div>
              <p className="text-[11px] text-neutral-400">Delivery fee</p>
              <p className="text-sm font-semibold text-neutral-50">from €0</p>
            </div>
          </div>
          <p className="text-[11px] text-neutral-500">
            This is a design-only clone inspired by the Lieferando listing for
            SushiCity Berlin Friedrichshagen.
          </p>
        </div>
      </Card>
    </section>
  );
}

