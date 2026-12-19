import React from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant = "paddy" | "terracotta" | "amber" | "neutral" | "outline";
export type BadgeSize = "sm" | "md";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  icon?: React.ReactNode;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  paddy: "bg-paddy-tint text-paddy border-[#CBE0D2]",
  terracotta: "bg-terracotta-tint text-[#9E3C1A] border-[#EFC9BA]",
  amber: "bg-amber-tint text-[#8A5A10] border-[#EAD5A4]",
  neutral: "bg-linen text-ink-muted border-warm",
  outline: "bg-card text-ink border-warm-strong",
};

const DOT_CLASSES: Record<BadgeVariant, string> = {
  paddy: "bg-paddy",
  terracotta: "bg-terracotta",
  amber: "bg-harvest-amber",
  neutral: "bg-ink-muted",
  outline: "bg-ink",
};

const SIZE_CLASSES: Record<BadgeSize, string> = {
  sm: "px-2 py-0.5 text-[11px] gap-1",
  md: "px-2.5 py-1 text-xs gap-1.5",
};

export function Badge({
  variant = "neutral",
  size = "md",
  dot = false,
  icon,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-medium rounded-full border leading-none tracking-[-0.01em] whitespace-nowrap",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn("h-1.5 w-1.5 rounded-full shrink-0", DOT_CLASSES[variant])}
          aria-hidden="true"
        />
      )}
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}
