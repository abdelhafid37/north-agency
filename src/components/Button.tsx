import { cn } from "@/lib/cn";
import { cva } from "class-variance-authority";
import Link from "next/link";
import React, { AnchorHTMLAttributes } from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-1.5 w-fit transition-colors svg:w-[1.1em] svg:h-auto focus-state",
  {
    variants: {
      variant: {
        primary:
          "bg-ui-brand-surface text-ui-surface border-2 border-ui-brand hover:bg-ui-brand",
        outline:
          "bg-transparent text-ui-foreground border-2 border-ui-foreground/45",
      },
      size: {
        md: "px-4 py-2 rounded-lg",
        lg: "px-6 py-3 rounded-lg",
        icon: "",
      },
    },
  },
);

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: "primary" | "outline";
  size?: "md" | "lg" | "icon";
}

export default function Button({
  href,
  className,
  variant = "outline",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
