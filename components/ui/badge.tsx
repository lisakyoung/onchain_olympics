// components/ui/badge.tsx
import { cn } from "../../lib/utils";
import { HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "gold" | "teal";
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
        {
          "bg-white/10 text-offwhite": variant === "default",
          "bg-gold/20 text-gold border border-gold/30": variant === "gold",
          "bg-teal/20 text-teal border border-teal/30": variant === "teal",
        },
        className
      )}
      {...props}
    />
  );
}
