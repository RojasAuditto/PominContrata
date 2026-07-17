"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

interface SidebarContextValue {
  /** Sidebar desktop expandida (hover) — usada para sincronizar padding-left do header. */
  expanded: boolean;
  setExpanded: (value: boolean) => void;
  /** Sheet lateral (mobile). */
  mobileOpen: boolean;
  setMobileOpen: (value: boolean) => void;
}

const SidebarContext = createContext<SidebarContextValue | undefined>(undefined);

export function SidebarProvider({ children }: { children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const value = useMemo(
    () => ({ expanded, setExpanded, mobileOpen, setMobileOpen }),
    [expanded, mobileOpen]
  );

  return <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>;
}

export function useSidebar() {
  const ctx = useContext(SidebarContext);
  if (!ctx) throw new Error("useSidebar deve ser usado dentro de SidebarProvider");
  return ctx;
}
