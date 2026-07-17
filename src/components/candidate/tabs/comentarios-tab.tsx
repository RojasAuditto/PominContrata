"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { UserAvatar } from "@/components/shared/user-avatar";
import { useAddComment } from "@/features/candidates/hooks";
import { formatDateTime } from "@/lib/format";
import { getUsuario } from "@/lib/mock-db";
import type { Candidato } from "@/types/entities";

export function ComentariosTab({ candidato }: { candidato: Candidato }) {
  const [texto, setTexto] = useState("");
  const addComment = useAddComment();

  function handleSubmit() {
    if (!texto.trim()) return;
    addComment.mutate({ id: candidato.id, texto, autorId: candidato.responsavelId });
    setTexto("");
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Textarea
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Adicionar um comentário..."
          className="min-h-[80px]"
        />
        <div className="flex justify-end">
          <Button size="sm" onClick={handleSubmit} disabled={addComment.isPending || !texto.trim()}>
            Comentar
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        {candidato.comentarios.map((comentario) => {
          const autor = getUsuario(comentario.autorId);
          return (
            <div key={comentario.id} className="flex gap-2.5">
              <UserAvatar name={autor?.nome ?? "Usuário"} size={28} />
              <div className="min-w-0 flex-1 rounded-[5px] bg-muted/50 p-2.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-[13px] font-medium">{autor?.nome ?? "Usuário"}</p>
                  <p className="shrink-0 text-[11px] text-muted-foreground">{formatDateTime(comentario.criadoEm)}</p>
                </div>
                <p className="mt-0.5 text-[13px] text-muted-foreground">{comentario.texto}</p>
              </div>
            </div>
          );
        })}
        {candidato.comentarios.length === 0 && (
          <p className="text-sm text-muted-foreground">Nenhum comentário ainda.</p>
        )}
      </div>
    </div>
  );
}
