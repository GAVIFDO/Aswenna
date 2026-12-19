import React, { useId } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  hint?: string;
  placeholder?: string;
  options?: SelectOption[];
  wrapperClassName?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  function Select(
    {
      id,
      label,
      error,
      hint,
      placeholder,
      options,
      wrapperClassName,
      className,
      disabled,
      required,
      children,
      ...props
    },
    ref
  ) {
    const generatedId = useId();
    const selectId = id ?? generatedId;
    const errorId = `${selectId}-error`;
    const hintId = `${selectId}-hint`;
    const describedBy = error ? errorId : hint ? hintId : undefined;

    return (
      <div className={cn("flex flex-col gap-1.5", wrapperClassName)}>
        {label && (
          <label
            htmlFor={selectId}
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

        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            disabled={disabled}
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={cn(
              "w-full h-10 appearance-none rounded-lg bg-card border pl-3.5 pr-9 text-sm text-ink transition-colors duration-150 focus:outline-none focus:ring-2 disabled:bg-linen disabled:text-ink-muted disabled:cursor-not-allowed cursor-pointer",
              error
                ? "border-terracotta focus:border-terracotta focus:ring-terracotta/15"
                : "border-warm-strong hover:border-ink-muted/55 focus:border-paddy focus:ring-paddy/15",
              className
            )}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options
              ? options.map((option) => (
                  <option
                    key={option.value}
                    value={option.value}
                    disabled={option.disabled}
                  >
                    {option.label}
                  </option>
                ))
              : children}
          </select>

          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted"
            aria-hidden="true"
          />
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
