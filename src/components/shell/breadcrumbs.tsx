"use client";

import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/nav-items";

function labelFor(segment: string): string {
  if (segment.startsWith("vaga-")) return "Detalhe da vaga";
  if (segment.startsWith("cand-")) return "Candidato";
  const navMatch = NAV_ITEMS.find((item) => item.href.endsWith(`/${segment}`));
  if (navMatch) return navMatch.label;
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) return null;

  const crumbs = segments.map((segment, idx) => ({
    label: labelFor(segment),
    isLast: idx === segments.length - 1,
  }));

  return (
    <nav className="hidden items-center gap-1.5 font-mono text-[12px] font-semibold sm:flex sm:text-[13px]">
      {crumbs.map((crumb, idx) => (
        <span key={idx} className="flex items-center gap-1.5">
          <span className={crumb.isLast ? "text-foreground" : "text-muted-foreground"}>{crumb.label}</span>
          {!crumb.isLast && <span className="text-muted-foreground/50">/</span>}
        </span>
      ))}
    </nav>
  );
}
