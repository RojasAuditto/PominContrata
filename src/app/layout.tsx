import type { Metadata } from "next";
import { oxanium } from "@/lib/fonts";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "PominContrata",
    template: "%s · PominContrata",
  },
  description: "Plataforma inteligente de Talent Acquisition — Grupo Pomin",
};

const THEME_INIT_SCRIPT = `
(function () {
  try {
    var stored = localStorage.getItem('pomin-theme');
    if (stored === 'dark') document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={oxanium.variable} suppressHydrationWarning>
      <head>
        {/* Evita flash de tema errado antes da hidratação do ThemeProvider */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
