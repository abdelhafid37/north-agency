import { cn } from "@/lib/cn";
import { HTMLAttributes } from "react";

export default function Container({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("w-full max-w-352 mx-auto px-8 lg:px-12", className)}
      {...props}
    />
  );
}
