import * as React from 'react';
import { cn } from '../utils/cn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  helperText?: string;
  isRequired?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, isRequired, leftIcon, rightIcon, className, ...props }, ref) => {
    return (
      <label className="flex w-full flex-col gap-2 text-sm font-semibold text-neutral-900">
        <span className="flex items-center gap-1">
          {label}
          {isRequired && <span className="text-error-500">*</span>}
        </span>
        <div
          className={cn(
            'flex h-10 items-center gap-2 rounded-sm border-2 bg-neutral-0 px-3 text-base shadow-inner focus-within:ring-2 focus-within:ring-primary-500',
            error ? 'border-error-500' : 'border-neutral-300',
            className,
          )}
        >
          {leftIcon && <span className="text-neutral-500">{leftIcon}</span>}
          <input
            ref={ref}
            className="h-full w-full border-none bg-transparent text-neutral-900 outline-none placeholder:text-neutral-500"
            aria-invalid={!!error}
            {...props}
          />
          {rightIcon && <span className="text-neutral-500">{rightIcon}</span>}
        </div>
        {helperText && !error && <span className="text-xs text-neutral-600">{helperText}</span>}
        {error && <span className="text-xs text-error-600">{error}</span>}
      </label>
    );
  },
);
Input.displayName = 'Input';
