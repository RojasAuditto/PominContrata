"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { NAV_ITEMS, type NavItem } from "@/lib/nav-items";

interface NavLinkProps {
  item: NavItem;
  expanded: boolean;
  onClick?: () => void;
}

function matches(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Item de navegação — o gradiente do estado ativo é a assinatura visual do shell. */
export function NavLink({ item, expanded, onClick }: NavLinkProps) {
  const pathname = usePathname();
  // Entre itens cujo href combina com a rota atual, só o mais específico (href mais longo) fica ativo.
  const bestMatch = NAV_ITEMS.filter((navItem) => matches(pathname, navItem.href)).sort(
    (a, b) => b.href.length - a.href.length
  )[0];
  const isActive = bestMatch?.href === item.href;
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={onClick}
      className={cn(
        "relative flex h-10 items-center gap-3 rounded-[5px] pl-2.5 text-[13.5px] transition-colors",
        isActive
          ? "nav-active-bg font-medium text-foreground"
          : "font-normal text-foreground/70 hover:bg-black/[0.04] hover:text-foreground dark:text-white/55 dark:hover:bg-white/[0.04] dark:hover:text-white"
      )}
    >
      {isActive && <span aria-hidden className="nav-active-border" />}
      <Icon className="h-[17px] w-[17px] shrink-0" strokeWidth={1.75} />
      <span
        className={cn(
          "truncate transition-opacity duration-300",
          expanded ? "opacity-100 delay-150" : "opacity-0"
        )}
      >
        {item.label}
      </span>
    </Link>
  );
}
