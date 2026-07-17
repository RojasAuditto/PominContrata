"use client";

import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { useSidebar } from "@/contexts/sidebar-context";
import { NAV_ITEMS } from "@/lib/nav-items";
import { NavLink } from "./nav-link";

export function MobileNav() {
  const { mobileOpen, setMobileOpen } = useSidebar();

  return (
    <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
      <SheetContent side="left" className="flex w-[280px] flex-col gap-0 bg-white p-0 dark:bg-[#070707]">
        <SheetTitle className="sr-only">Menu de navegação</SheetTitle>
        <div className="flex h-16 shrink-0 items-center gap-2.5 border-b border-border px-4">
          <div className="hub-gradient flex h-8 w-8 shrink-0 items-center justify-center rounded-[5px] text-sm font-bold text-primary-foreground">
            P
          </div>
          <span className="font-display text-sm font-semibold">PominContrata</span>
        </div>
        <nav className="flex-1 space-y-0.5 overflow-y-auto p-2.5">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.href} item={item} expanded onClick={() => setMobileOpen(false)} />
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
