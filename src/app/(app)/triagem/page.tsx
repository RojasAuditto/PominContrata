"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { LoadingState } from "@/components/shared/loading-state";
import { CaixaEntradaTab } from "@/components/screening/caixa-entrada-tab";
import { BancoCandidatosTab } from "@/components/screening/banco-candidatos-tab";
import { CriteriosTab } from "@/components/screening/criterios-tab";
import { ConexoesTab } from "@/components/screening/conexoes-tab";

function TriagemContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  return (
    <Tabs defaultValue="candidatos">
      <TabsList>
        <TabsTrigger value="inbox">Caixa de Entrada</TabsTrigger>
        <TabsTrigger value="candidatos">Banco de Candidatos</TabsTrigger>
        <TabsTrigger value="criterios">Critérios</TabsTrigger>
        <TabsTrigger value="conexoes">Conexões</TabsTrigger>
      </TabsList>

      <TabsContent value="inbox" className="pt-6">
        <CaixaEntradaTab />
      </TabsContent>
      <TabsContent value="candidatos" className="pt-6">
        <BancoCandidatosTab initialQuery={initialQuery} />
      </TabsContent>
      <TabsContent value="criterios" className="pt-6">
        <CriteriosTab />
      </TabsContent>
      <TabsContent value="conexoes" className="pt-6">
        <ConexoesTab />
      </TabsContent>
    </Tabs>
  );
}

export default function TriagemPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Triagem" subtitle="Caixa de Entrada, Banco de Candidatos, Critérios e Conexões" />
      <Suspense fallback={<LoadingState />}>
        <TriagemContent />
      </Suspense>
    </div>
  );
}
