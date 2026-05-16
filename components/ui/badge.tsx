import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-gym-red-600/50 bg-gym-red-600/20 text-gym-red-400",
        secondary: "border-white/10 bg-white/10 text-gray-300",
        destructive: "border-transparent bg-destructive text-destructive-foreground",
        outline: "border-white/20 text-white bg-transparent",
        gold: "border-gym-gold-500/50 bg-gym-gold-500/20 text-gym-gold-400",
        green: "border-green-500/50 bg-green-500/20 text-green-400",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
