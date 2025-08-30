// components/ui/card.tsx
import { cn } from "../../lib/utils";
import { HTMLAttributes, forwardRef } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, glass = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-xl p-6",
          glass ? "glass" : "bg-white/5 border border-white/10",
          className
        )}
        {...props}
      />
    );
  }
);

Card.displayName = "Card";

export { Card };
