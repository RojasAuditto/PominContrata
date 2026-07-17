import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-muted px-4">
      <div className="text-center">
        <h1 className="font-display text-4xl font-bold tracking-tight">404</h1>
        <p className="mt-2 text-sm text-muted-foreground">Esta página não existe ou foi movida.</p>
        <Link href="/dashboard" className="mt-4 inline-block text-sm text-primary underline">
          Voltar ao Dashboard
        </Link>
      </div>
    </div>
  );
}
