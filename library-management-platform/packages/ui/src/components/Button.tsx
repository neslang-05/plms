import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';

const buttonStyles = cva(
  'inline-flex items-center justify-center font-semibold transition active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 rounded-sm border-2 shadow-sm',
  {
    variants: {
      variant: {
        primary: 'bg-primary-500 text-neutral-0 border-primary-600 hover:bg-primary-600 hover:shadow-md',
        secondary: 'bg-secondary-500 text-neutral-950 border-secondary-600 hover:bg-secondary-600 hover:shadow-md',
        tertiary: 'bg-neutral-100 text-neutral-800 border-neutral-300 hover:bg-neutral-200',
        danger: 'bg-error-500 text-neutral-0 border-error-600 hover:bg-error-600 hover:shadow-md',
        ghost: 'bg-transparent text-neutral-900 border-transparent hover:bg-neutral-100'
      },
      size: {
        sm: 'h-8 px-3 text-sm',
        md: 'h-10 px-4 text-base',
        lg: 'h-12 px-5 text-lg'
      }
    },
    defaultVariants: { variant: 'primary', size: 'md' }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonStyles> {
  isLoading?: boolean;
  isDisabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant,
  size,
  isLoading,
  isDisabled,
  leftIcon,
  rightIcon,
  className,
  ...props
}) => (
  <button
    className={cn(buttonStyles({ variant, size }), className)}
    disabled={isDisabled || isLoading}
    {...props}
  >
    {isLoading ? (
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-neutral-0 border-t-transparent" />
    ) : (
      <>
        {leftIcon && <span className="mr-2 inline-flex">{leftIcon}</span>}
        <span>{children}</span>
        {rightIcon && <span className="ml-2 inline-flex">{rightIcon}</span>}
      </>
    )}
  </button>
);
