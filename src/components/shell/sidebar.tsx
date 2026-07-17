"use client";

import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/contexts/sidebar-context";
import { useCommandPalette } from "@/contexts/command-palette-context";
import { NAV_ITEMS } from "@/lib/nav-items";
import { CURRENT_USER } from "@/lib/mock-db";
import { UserAvatar } from "@/components/shared/user-avatar";
import { NavLink } from "./nav-link";

/** Sidebar desktop — expande no hover (64px → 240px), assinatura visual do shell. */
export function Sidebar() {
  const { expanded, setExpanded } = useSidebar();
  const { toggle } = useCommandPalette();

  return (
    <aside
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      style={{ width: expanded ? "var(--sb-open)" : "var(--sb-closed)" }}
      className="fixed left-0 top-0 z-40 hidden h-full flex-col border-r border-black/[0.06] bg-white transition-[width] duration-500 ease-hub dark:border-white/[0.10] dark:bg-[#070707] lg:flex"
    >
      <div className="flex h-16 shrink-0 items-center gap-2.5 pl-[19px]">
        <div className="hub-gradient flex h-8 w-8 shrink-0 items-center justify-center rounded-[5px] text-sm font-bold text-primary-foreground">
          P
        </div>
        <span
          className={cn(
            "truncate font-display text-sm font-semibold transition-opacity duration-300",
            expanded ? "opacity-100 delay-150" : "opacity-0"
          )}
        >
          PominContrata
        </span>
      </div>

      <div className="px-2.5">
        <button
          type="button"
          onClick={toggle}
          className="flex h-10 w-full items-center gap-3 rounded-[5px] pl-2.5 pr-2 text-[13.5px] text-foreground/70 transition-colors hover:bg-black/[0.04] hover:text-foreground dark:text-white/55 dark:hover:bg-white/[0.04] dark:hover:text-white"
        >
          <Search className="h-[17px] w-[17px] shrink-0" strokeWidth={1.75} />
          <span
            className={cn(
              "truncate transition-opacity duration-300",
              expanded ? "opacity-100 delay-150" : "opacity-0"
            )}
          >
            Buscar
          </span>
          {expanded && (
            <kbd className="ml-auto shrink-0 rounded-[5px] border border-border px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
              Ctrl+Q
            </kbd>
          )}
        </button>
      </div>

      <nav className="hub-scroll flex-1 space-y-0.5 overflow-y-auto px-2.5 py-3">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.href} item={item} expanded={expanded} />
        ))}
      </nav>

      <div className="shrink-0 border-t border-black/[0.06] p-2.5 dark:border-white/[0.10]">
        <div className="flex h-10 items-center gap-2.5 rounded-[5px] pl-1">
          <UserAvatar name={CURRENT_USER.nome} size={28} />
          <div
            className={cn(
              "min-w-0 transition-opacity duration-300",
              expanded ? "opacity-100 delay-150" : "opacity-0"
            )}
          >
            <p className="truncate text-[13px] font-medium">{CURRENT_USER.nome}</p>
            <p className="truncate text-[11px] text-muted-foreground">{CURRENT_USER.cargo} · Grupo Pomin</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
