import { NavigationMenuDemo } from "@/components/header-nav";
import { HeroSection } from "@/components/hero-section";
import { CategoryTabs } from "@/components/category-tabs";
import { MenuGrid } from "@/components/menu-grid";
import { CartSheet } from "@/components/cart-sheet";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 pb-8 pt-4 md:px-8">
        <NavigationMenuDemo />
        <HeroSection />
        <CategoryTabs />
        <div className="mt-6 flex gap-6">
          <div className="flex-1">
            <MenuGrid />
          </div>
          <div className="hidden w-80 md:block">
            <CartSheet inline />
          </div>
        </div>
        <CartSheet />
      </div>
    </div>
  );
}
