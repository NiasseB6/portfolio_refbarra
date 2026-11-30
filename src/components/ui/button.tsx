import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        principal:
          "h-12 bg-primary px-6 text-primary-foreground hover:bg-accent-hover active:translate-y-0.5",
        secondaire:
          "h-12 border-2 border-principal bg-transparent px-6 text-principal hover:bg-accent-hover hover:text-primary-foreground active:translate-y-0.5 dark:border-texte dark:text-texte",
        texte: "px-2 text-primary underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "principal",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

function Button({ className, variant, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp className={cn(buttonVariants({ variant }), className)} {...props} />
  );
}

export { Button, buttonVariants };
