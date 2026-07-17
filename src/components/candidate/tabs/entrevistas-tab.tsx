import { Calendar } from "lucide-react";
import { StatusBadge } from "@/components/shared/status-badge";
import { UserAvatar } from "@/components/shared/user-avatar";
import { getUsuario } from "@/lib/mock-db";
import { formatDateTime } from "@/lib/format";
import type { Candidato, Entrevista } from "@/types/entities";

const TIPO_LABEL: Record<Entrevista["tipo"], string> = {
  rh: "Entrevista RH",
  gestor: "Entrevista Gestor",
  tecnica: "Entrevista Técnica",
};

const STATUS_MAP: Record<Entrevista["status"], string> = {
  agendada: "pending",
  realizada: "completed",
  cancelada: "cancelled",
};

export function EntrevistasTab({ candidato }: { candidato: Candidato }) {
  if (candidato.entrevistas.length === 0) {
    return <p className="text-sm text-muted-foreground">Nenhuma entrevista registrada ainda.</p>;
  }

  return (
    <div className="space-y-2">
      {candidato.entrevistas.map((entrevista) => {
        const entrevistador = getUsuario(entrevista.entrevistadorId);
        return (
          <div key={entrevista.id} className="hub-row rounded-[5px] p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-[13px] font-medium">
                <Calendar className="h-3.5 w-3.5 text-muted-foreground" strokeWidth={1.75} />
                {TIPO_LABEL[entrevista.tipo]}
              </span>
              <StatusBadge status={STATUS_MAP[entrevista.status]} />
            </div>
            <p className="mt-1 text-[12px] text-muted-foreground">{formatDateTime(entrevista.data)}</p>
            {entrevistador && (
              <div className="mt-2 flex items-center gap-2">
                <UserAvatar name={entrevistador.nome} size={28} />
                <span className="text-[12px] text-muted-foreground">{entrevistador.nome}</span>
              </div>
            )}
            {entrevista.notas && <p className="mt-2 text-[13px] text-muted-foreground">{entrevista.notas}</p>}
          </div>
        );
      })}
    </div>
  );
}
