import { Check, Clock, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/format";
import { UserAvatar } from "./user-avatar";

interface ApprovalTimelineItem {
  usuarioId: string;
  nome: string;
  status: "pendente" | "aprovado" | "rejeitado";
  decididoEm?: string;
  comentario?: string;
}

export function ApprovalTimeline({ items, className }: { items: ApprovalTimelineItem[]; className?: string }) {
  return (
    <ol className={cn("space-y-4", className)}>
      {items.map((item, idx) => (
        <li key={item.usuarioId} className="relative flex gap-3 pl-1">
          {idx < items.length - 1 && (
            <span className="absolute left-[19px] top-8 h-[calc(100%-8px)] w-px bg-border" />
          )}
          <div className="relative shrink-0">
            <UserAvatar name={item.nome} size={32} />
            <span
              className={cn(
                "absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-background",
                item.status === "aprovado" && "bg-success text-success-foreground",
                item.status === "rejeitado" && "bg-destructive text-destructive-foreground",
                item.status === "pendente" && "bg-warning text-warning-foreground"
              )}
            >
              {item.status === "aprovado" && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
              {item.status === "rejeitado" && <X className="h-2.5 w-2.5" strokeWidth={3} />}
              {item.status === "pendente" && <Clock className="h-2.5 w-2.5" strokeWidth={3} />}
            </span>
          </div>
          <div className="min-w-0 pb-1">
            <p className="text-sm font-medium">{item.nome}</p>
            <p className="text-[12px] text-muted-foreground">
              {item.status === "pendente"
                ? "Aguardando aprovação"
                : `${item.status === "aprovado" ? "Aprovado" : "Rejeitado"} em ${formatDate(item.decididoEm!)}`}
            </p>
            {item.comentario && <p className="mt-1 text-[13px] text-muted-foreground">{item.comentario}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
