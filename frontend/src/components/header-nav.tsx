import { NavigationMenu, NavigationMenuList } from "@/components/ui/navigation-menu";
import { Badge } from "@/components/ui/badge";

export function NavigationMenuDemo() {
  return (
    <header className="flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-900/70 px-4 py-3 backdrop-blur md:px-6">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-lg font-semibold text-black shadow-lg shadow-emerald-500/40">
          SC
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold tracking-wide">
            SushiCity Köpenick
          </span>
          <span className="text-xs text-neutral-400">
            Fresh rolls · Bowls · Drinks
          </span>
        </div>
        <Badge className="hidden rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-500/40 md:inline-flex">
          Open · 30–45 min
        </Badge>
      </div>

      <div className="hidden items-center gap-6 md:flex">
        <NavigationMenu>
          <NavigationMenuList className="gap-3 text-xs text-neutral-400">
            <span className="cursor-pointer rounded-full bg-neutral-800 px-3 py-1 text-neutral-50">
              Menu
            </span>
            <span className="cursor-pointer hover:text-neutral-100">
              Info
            </span>
            <span className="cursor-pointer hover:text-neutral-100">
              Reviews
            </span>
          </NavigationMenuList>
        </NavigationMenu>
        <button className="rounded-full border border-neutral-700 bg-neutral-900 px-3 py-1 text-xs text-neutral-200 hover:border-neutral-500">
          Login / Signup
        </button>
      </div>
    </header>
  );
}

