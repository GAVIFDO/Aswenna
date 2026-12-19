import React, { useId } from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftElement?: React.ReactNode;
  rightElement?: React.ReactNode;
  wrapperClassName?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  function Input(
    {
      id,
      label,
      error,
      hint,
      leftElement,
      rightElement,
      wrapperClassName,
      className,
      disabled,
      required,
      ...props
    },
    ref
  ) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;
    const hintId = `${inputId}-hint`;
    const describedBy = error ? errorId : hint ? hintId : undefined;

    return (
      <div className={cn("flex flex-col gap-1.5", wrapperClassName)}>
        {label && (
          <label
            htmlFor={inputId}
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

        <div className="relative flex items-center">
          {leftElement && (
            <div className="absolute left-3 flex items-center pointer-events-none text-ink-muted">
              {leftElement}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={cn(
              "w-full h-10 rounded-lg bg-card border text-sm text-ink placeholder:text-ink-muted/65 transition-colors duration-150 focus:outline-none focus:ring-2 disabled:bg-linen disabled:text-ink-muted disabled:cursor-not-allowed",
              leftElement ? "pl-10" : "pl-3.5",
              rightElement ? "pr-10" : "pr-3.5",
              error
                ? "border-terracotta focus:border-terracotta focus:ring-terracotta/15"
                : "border-warm-strong hover:border-ink-muted/55 focus:border-paddy focus:ring-paddy/15",
              className
            )}
            {...props}
          />

          {rightElement && (
            <div className="absolute right-3 flex items-center text-ink-muted">
              {rightElement}
            </div>
          )}
        </div>

        {error ? (
          <p id={errorId} role="alert" className="text-xs font-medium text-terracotta">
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
    );
  }
);
