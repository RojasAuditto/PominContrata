"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  function handleLogin() {
    setLoading(true);
    setTimeout(() => router.push("/dashboard"), 700);
  }

  return (
    <div className="flex min-h-screen w-full items-center justify-center px-4">
      <div className="w-full max-w-md space-y-5 rounded-xl border border-border bg-card p-8 text-center">
        <div className="hub-gradient mx-auto flex h-14 w-14 items-center justify-center rounded-[5px] text-xl font-bold text-primary-foreground">
          P
        </div>
        <div className="space-y-1.5">
          <h1 className="font-display text-xl font-semibold tracking-tight">PominContrata</h1>
          <p className="text-sm text-muted-foreground">
            Plataforma inteligente de Talent Acquisition do Grupo Pomin.
          </p>
        </div>
        <Button className="w-full" onClick={handleLogin} disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} /> : null}
          Entrar com Microsoft
        </Button>
        <p className="text-[12px] text-muted-foreground">
          Acesso restrito a colaboradores autorizados do Grupo Pomin.
        </p>
      </div>
    </div>
  );
}
