import type { ReactNode } from "react";
import { SidebarProvider } from "@/contexts/sidebar-context";
import { CommandPaletteProvider } from "@/contexts/command-palette-context";
import { AppShell } from "@/components/shell/app-shell";

export default function AppGroupLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <CommandPaletteProvider>
        <AppShell>{children}</AppShell>
      </CommandPaletteProvider>
    </SidebarProvider>
  );
}
