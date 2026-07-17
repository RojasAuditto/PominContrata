"use client";

import type { CSSProperties } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Menu, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSidebar } from "@/contexts/sidebar-context";
import { useTheme } from "@/contexts/theme-context";
import { CURRENT_USER } from "@/lib/mock-db";
import { UserAvatar } from "@/components/shared/user-avatar";
import { Breadcrumbs } from "./breadcrumbs";
import { NotificationCenter } from "./notification-center";

export function Header() {
  const { expanded, setMobileOpen } = useSidebar();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();

  const style = {
    "--current-sb-width": expanded ? "var(--sb-open)" : "var(--sb-closed)",
  } as CSSProperties;

  return (
    <header
      style={style}
      className="fixed inset-x-0 top-0 z-30 h-16 border-b border-black/[0.06] bg-white pl-0 transition-[padding-left] duration-500 ease-hub dark:border-white/[0.10] dark:bg-[#070707] lg:pl-[calc(var(--current-sb-width)+1rem)]"
    >
      <div className="flex h-full items-center justify-between gap-3 px-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Abrir menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          </Button>
          <Breadcrumbs />
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <NotificationCenter />
          <Button variant="ghost" size="icon" aria-label="Alternar tema" onClick={toggleTheme}>
            {theme === "dark" ? <Sun className="h-5 w-5" strokeWidth={1.75} /> : <Moon className="h-5 w-5" strokeWidth={1.75} />}
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="ml-1 rounded-[5px] outline-none ring-ring focus-visible:ring-2">
                <UserAvatar name={CURRENT_USER.nome} size={32} />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <p className="text-sm font-medium">{CURRENT_USER.nome}</p>
                <p className="text-[12px] font-normal text-muted-foreground">{CURRENT_USER.email}</p>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => router.push("/configuracoes/workflow")}>
                Configurações
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.push("/login")}>
                <LogOut className="mr-2 h-4 w-4" strokeWidth={1.75} />
                Sair
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
