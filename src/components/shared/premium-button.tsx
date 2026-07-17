import { forwardRef } from "react";
import { cn } from "@/lib/utils";

/**
 * CTA premium com glow azul (.hub-btn-primary) — usar com parcimônia,
 * apenas para a ação de destaque de uma tela (seção 11.1 do design system).
 * Não combinar com <Button variant="default"> (bg-primary conflitaria).
 */
export const PremiumButton = forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "hub-btn-primary inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-md px-4 text-sm font-medium ring-offset-background transition-[filter] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
PremiumButton.displayName = "PremiumButton";
