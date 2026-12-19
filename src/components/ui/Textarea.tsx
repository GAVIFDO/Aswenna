"use client";

import React, { useId, useState } from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
  showCount?: boolean;
  wrapperClassName?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    {
      id,
      label,
      error,
      hint,
      showCount = false,
      maxLength,
      wrapperClassName,
      className,
      disabled,
      required,
      value,
      defaultValue,
      onChange,
      rows = 4,
      ...props
    },
    ref
  ) {
    const generatedId = useId();
    const textareaId = id ?? generatedId;
    const errorId = `${textareaId}-error`;
    const hintId = `${textareaId}-hint`;
    const describedBy = error ? errorId : hint ? hintId : undefined;

    const [uncontrolledLength, setUncontrolledLength] = useState<number>(() =>
      typeof defaultValue === "string" ? defaultValue.length : 0
    );

    const currentLength =
      typeof value === "string" ? value.length : uncontrolledLength;

    const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      if (value === undefined) {
        setUncontrolledLength(event.target.value.length);
      }
      onChange?.(event);
    };

    return (
      <div className={cn("flex flex-col gap-1.5", wrapperClassName)}>
        {label && (
          <label
            htmlFor={textareaId}
            className="text-sm font-medium text-ink flex items-center gap-1"
          >
            <span>{label}</span>
            {required && (
              <span className="text-terracotta" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}

        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          disabled={disabled}
          required={required}
          maxLength={maxLength}
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            "w-full rounded-lg bg-card border px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/65 transition-colors duration-150 focus:outline-none focus:ring-2 resize-y min-h-24 disabled:bg-linen disabled:text-ink-muted disabled:cursor-not-allowed",
            error
              ? "border-terracotta focus:border-terracotta focus:ring-terracotta/15"
              : "border-warm-strong hover:border-ink-muted/55 focus:border-paddy focus:ring-paddy/15",
            className
          )}
          {...props}
        />

        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            {error ? (
              <p
                id={errorId}
                role="alert"
                className="text-xs font-medium text-terracotta"
              >
                {error}
              </p>
            ) : (
              hint && (
                <p id={hintId} className="text-xs text-ink-muted">
                  {hint}
                </p>
              )
            )}
          </div>

          {showCount && (
            <span className="text-xs font-mono text-ink-muted tabular-nums shrink-0">
              {maxLength ? `${currentLength}/${maxLength}` : currentLength}
            </span>
          )}
        </div>
      </div>
    );
  }
);
