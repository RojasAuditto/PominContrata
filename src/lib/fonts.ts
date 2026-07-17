import { Oxanium } from "next/font/google";

/**
 * Fonte única do Design System Pomin — aplicada globalmente via variável CSS.
 * Nenhuma outra fonte deve ser importada no projeto.
 */
export const oxanium = Oxanium({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-oxanium",
  display: "swap",
});
