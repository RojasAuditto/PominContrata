"use client";

import { Mail, Plug } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { LoadingState } from "@/components/shared/loading-state";
import { useConexoes, useToggleConexao } from "@/features/screening/hooks";

export function ConexoesTab() {
  const conexoes = useConexoes();
  const toggleConexao = useToggleConexao();

  if (conexoes.isLoading) return <LoadingState label="Carregando conexões..." />;

  return (
    <div className="space-y-4">
      <p className="text-[13px] text-muted-foreground">
        Conecte caixas de e-mail e sites de vagas para que currículos recebidos caiam automaticamente na Caixa de
        Entrada.
      </p>
      <section className="space-y-3 rounded-2xl border border-border/50 bg-card p-6">
        {conexoes.data?.map((conexao) => (
          <div key={conexao.id} className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-[5px] bg-muted">
                {conexao.tipo === "email" ? (
                  <Mail className="h-4 w-4 text-muted-foreground" strokeWidth={1.75} />
                ) : (
                  <Plug className="h-4 w-4 text-muted-foreground" strokeWidth={1.75} />
                )}
              </span>
              <div>
                <p className="text-sm">{conexao.nome}</p>
                <p className="text-[12px] text-muted-foreground">
                  {conexao.conectado ? "Conectado" : "Desconectado"}
                </p>
              </div>
            </div>
            <Switch checked={conexao.conectado} onCheckedChange={() => toggleConexao.mutate(conexao.id)} />
          </div>
        ))}
      </section>
    </div>
  );
}
