"use client";

import { useRouter } from "next/navigation";
import { Plus, Search } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { useCommandPalette } from "@/contexts/command-palette-context";
import { NAV_ITEMS } from "@/lib/nav-items";

/** Command Palette do shell — atalho Ctrl+Q (exigência do design system). */
export function CommandPalette() {
  const { open, setOpen } = useCommandPalette();
  const router = useRouter();

  function go(href: string) {
    router.push(href);
    setOpen(false);
  }

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Buscar páginas, vagas, candidatos..." />
      <CommandList>
        <CommandEmpty>Nenhum resultado encontrado.</CommandEmpty>
        <CommandGroup heading="Ações rápidas">
          <CommandItem onSelect={() => go("/vagas/nova")}>
            <Plus className="mr-2 h-4 w-4" strokeWidth={1.75} />
            Criar nova vaga
          </CommandItem>
          <CommandItem onSelect={() => go("/triagem")}>
            <Search className="mr-2 h-4 w-4" strokeWidth={1.75} />
            Buscar na Triagem
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Navegação">
          {NAV_ITEMS.map((item) => (
            <CommandItem key={item.href} onSelect={() => go(item.href)}>
              <item.icon className="mr-2 h-4 w-4" strokeWidth={1.75} />
              {item.label}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
