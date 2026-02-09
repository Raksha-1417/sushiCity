import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

const categories = [
  "Popular",
  "Sushi Menus",
  "Inside-Out Rolls",
  "Nigiri",
  "Poke Bowls",
  "Warm Dishes",
  "Soups",
  "Desserts",
  "Drinks",
];

export function CategoryTabs() {
  return (
    <section className="mt-6">
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex gap-2 pb-2">
          {categories.map((category, index) => (
            <button
              key={category}
              className={[
                "rounded-full border px-3 py-1 text-xs transition-colors",
                index === 0
                  ? "border-emerald-500/60 bg-emerald-500/10 text-emerald-200"
                  : "border-neutral-800 bg-neutral-900 text-neutral-300 hover:border-neutral-600 hover:text-neutral-50",
              ].join(" ")}
            >
              {category}
            </button>
          ))}
        </div>
        <Separator className="border-neutral-800" />
      </ScrollArea>
    </section>
  );
}

