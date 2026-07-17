import { formatDateTime } from "@/lib/format";
import type { TimelineEvento } from "@/types/entities";

export function ProcessTimeline({ eventos }: { eventos: TimelineEvento[] }) {
  const sorted = [...eventos].sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime());

  if (sorted.length === 0) {
    return <p className="text-sm text-muted-foreground">Nenhum evento registrado ainda.</p>;
  }

  return (
    <ol className="space-y-4">
      {sorted.map((evento, idx) => (
        <li key={evento.id} className="relative flex gap-3 pl-1">
          {idx < sorted.length - 1 && (
            <span className="absolute left-[4px] top-4 h-[calc(100%-4px)] w-px bg-border" />
          )}
          <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-hub-blue" />
          <div className="min-w-0 pb-1">
            <p className="text-[13px]">{evento.descricao}</p>
            <p className="text-[11px] text-muted-foreground">{formatDateTime(evento.data)}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
