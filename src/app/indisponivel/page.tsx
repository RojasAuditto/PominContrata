import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function IndisponivelPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center px-4">
      <div className="max-w-md space-y-4 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-muted">
          <ShieldAlert className="h-7 w-7 text-muted-foreground" strokeWidth={1.75} />
        </div>
        <h1 className="font-display text-xl font-semibold tracking-tight">Acesso indisponível</h1>
        <p className="text-sm text-muted-foreground">
          Você não tem permissão para acessar esta área do PominContrata. Fale com o administrador do sistema
          caso acredite que isso seja um engano.
        </p>
        <Button asChild variant="outline">
          <Link href="/dashboard">Voltar ao Dashboard</Link>
        </Button>
      </div>
    </div>
  );
}
