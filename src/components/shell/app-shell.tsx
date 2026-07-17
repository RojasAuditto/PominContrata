"use client";

import type { CSSProperties, ReactNode } from "react";
import { useSidebar } from "@/contexts/sidebar-context";
import { Sidebar } from "./sidebar";
import { MobileNav } from "./mobile-nav";
import { Header } from "./header";
import { CommandPalette } from "./command-palette";

/**
 * App shell executivo: sidebar hover-to-expand + header sticky + card de
 * conteúdo interno. `left` do card acompanha a largura da sidebar em
 * sincronia com o header (seção 7.1 do design system).
 */
export function AppShell({ children }: { children: ReactNode }) {
  const { expanded } = useSidebar();

  const style = {
    "--content-left": expanded ? "var(--sb-open)" : "var(--sb-closed)",
  } as CSSProperties;

  return (
    <div className="min-h-screen">
      <Sidebar />
      <MobileNav />
      <Header />
      <CommandPalette />

      <main
        style={style}
        className="hub-scroll fixed bottom-2 left-2 right-2 top-16 overflow-y-auto rounded-[5px] border border-black/[0.06] bg-white transition-[left] duration-500 ease-hub dark:border-white/[0.10] dark:bg-[#070707] sm:bottom-3 sm:left-3 sm:right-3 lg:left-[calc(var(--content-left)+0.75rem)]"
      >
        <div className="animate-fade-in p-3 sm:p-6">{children}</div>
      </main>
    </div>
  );
}
