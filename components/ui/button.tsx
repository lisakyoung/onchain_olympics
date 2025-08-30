// components/ui/button.tsx
import { cn } from "../../lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "gold" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200",
          "focus:outline-none focus:ring-2 focus:ring-gold/50 focus:ring-offset-2 focus:ring-offset-charcoal",
          "disabled:opacity-50 disabled:pointer-events-none",
          {
            "bg-gold text-charcoal hover:bg-gold/90 shadow-lg shadow-gold/20":
              variant === "default",
            "gold-gradient text-charcoal hover:opacity-90 shadow-xl shadow-gold/30":
              variant === "gold",
            "hover:bg-white/10 text-offwhite": variant === "ghost",
            "border border-white/20 hover:bg-white/10 text-offwhite":
              variant === "outline",
          },
          {
            "px-3 py-1.5 text-sm": size === "sm",
            "px-5 py-2.5 text-base": size === "md",
            "px-7 py-3 text-lg": size === "lg",
          },
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
