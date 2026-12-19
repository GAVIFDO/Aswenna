import React from "react";
import { Sprout } from "lucide-react";
import { cn } from "@/lib/utils";

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
  secondaryAction?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  secondaryAction,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center rounded-2xl border border-dashed border-warm-strong bg-card/85 px-6 py-12 sm:py-14",
        className
      )}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-paddy-tint text-paddy border border-[#CBE0D2]">
        {icon ?? <Sprout className="h-5 w-5" aria-hidden="true" />}
      </div>
      <h3 className="font-display text-lg font-semibold text-ink tracking-tight">
        {title}
      </h3>
      <p className="mt-1.5 max-w-md text-sm text-ink-muted leading-relaxed">
        {description}
      </p>
      {(action || secondaryAction) && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {action}
          {secondaryAction}
        </div>
      )}
    </div>
  );
}
