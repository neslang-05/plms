import * as React from 'react';
import { cn } from '../utils/cn';

export interface CardProps {
  variant?: 'default' | 'bordered' | 'elevated';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick?: () => void;
  isHoverable?: boolean;
}

const paddingMap = {
  none: 'p-0',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6'
};

export const Card: React.FC<CardProps> = ({
  variant = 'default',
  padding = 'md',
  children,
  onClick,
  isHoverable
}) => {
  const base = 'rounded-md border-2 bg-neutral-0 transition';
  const variants: Record<typeof variant, string> = {
    default: 'border-neutral-200',
    bordered: 'border-neutral-300',
    elevated: 'border-neutral-200 shadow-md'
  };
  return (
    <div
      className={cn(
        base,
        variants[variant],
        paddingMap[padding],
        isHoverable && 'hover:-translate-y-0.5 hover:shadow-lg',
        onClick ? 'cursor-pointer' : '',
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
};
