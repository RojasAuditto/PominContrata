"use client";

import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useMarcarComoLida, useMarcarTodasComoLidas, useNotificacoes } from "@/features/notifications/hooks";
import { cn } from "@/lib/utils";
import { formatDateTime } from "@/lib/format";
import { Dot } from "@/components/shared/dot";
import type { Tone } from "@/lib/tone";

const TIPO_TONE: Record<string, Tone> = {
  sla: "rose",
  aprovacao: "amber",
  candidato: "blue",
  sistema: "indigo",
};

export function NotificationCenter() {
  const { data: notificacoes = [] } = useNotificacoes();
  const marcarComoLida = useMarcarComoLida();
  const marcarTodasComoLidas = useMarcarTodasComoLidas();
  const naoLidas = notificacoes.filter((n) => !n.lida).length;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Notificações" className="relative">
          <Bell className="h-5 w-5" strokeWidth={1.75} />
          {naoLidas > 0 && <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-destructive" />}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <p className="text-sm font-semibold">Notificações</p>
          {naoLidas > 0 && (
            <button
              onClick={() => marcarTodasComoLidas.mutate()}
              className="text-[12px] text-primary hover:underline"
            >
              Marcar todas como lidas
            </button>
          )}
        </div>
        <div className="hub-scroll max-h-96 overflow-y-auto">
          {notificacoes.length === 0 ? (
            <p className="p-4 text-sm text-muted-foreground">Nenhuma notificação.</p>
          ) : (
            notificacoes.map((n) => (
              <button
                key={n.id}
                onClick={() => marcarComoLida.mutate(n.id)}
                className={cn(
                  "flex w-full gap-2.5 border-b border-border/50 px-4 py-3 text-left transition-colors hover:bg-black/[0.025] dark:hover:bg-white/[0.025]",
                  !n.lida && "bg-primary/[0.04]"
                )}
              >
                <Dot tone={TIPO_TONE[n.tipo] ?? "neutral"} className="mt-1.5" />
                <div className="min-w-0 flex-1">
                  <p className={cn("text-[13px]", !n.lida ? "font-medium" : "text-foreground/80")}>{n.titulo}</p>
                  <p className="text-[12px] text-muted-foreground">{n.descricao}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground/70">{formatDateTime(n.criadaEm)}</p>
                </div>
              </button>
            ))
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
