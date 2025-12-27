import * as React from 'react';
import { cn } from '../utils/cn';
import { Button } from './Button';

export interface BookCardProps {
  book: {
    id: string;
    title: string;
    authors: string[];
    coverImage?: string;
    category: string;
    isAvailable: boolean;
  };
  size?: 'compact' | 'standard' | 'expanded';
  onBorrow?: () => void;
  onViewDetails?: () => void;
}

const sizeMap = {
  compact: 'w-40',
  standard: 'w-56',
  expanded: 'w-72'
};

export const BookCard: React.FC<BookCardProps> = ({
  book,
  size = 'standard',
  onBorrow,
  onViewDetails
}) => {
  return (
    <div
      className={cn(
        'rounded-md border-2 border-neutral-200 bg-neutral-0 p-4 shadow-md transition hover:-translate-y-1 hover:shadow-lg',
        sizeMap[size],
      )}
    >
      <div className="relative mb-3 aspect-[2/3] w-full overflow-hidden rounded-sm bg-neutral-100">
        {book.coverImage ? (
          <img
            src={book.coverImage}
            alt={book.title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-neutral-400">No Cover</div>
        )}
        <span className="absolute left-2 top-2 rounded-sm bg-primary-500 px-2 py-1 text-xs font-bold text-neutral-0 shadow-md">
          {book.category}
        </span>
      </div>
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1">
          <h3 className="text-base font-bold text-neutral-900 line-clamp-2">{book.title}</h3>
          <p className="text-sm font-medium text-neutral-600 line-clamp-1">{book.authors.join(', ')}</p>
          <div className="mt-2 flex items-center gap-2 text-xs font-semibold">
            <span
              className={cn(
                'h-2 w-2 rounded-full',
                book.isAvailable ? 'bg-success-500' : 'bg-error-500'
              )}
            />
            <span className={book.isAvailable ? 'text-success-600' : 'text-error-600'}>
              {book.isAvailable ? 'Available' : 'Unavailable'}
            </span>
          </div>
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        {onBorrow && (
          <Button size="sm" variant="primary" className="flex-1" onClick={onBorrow}>
            Borrow
          </Button>
        )}
        {onViewDetails && (
          <Button size="sm" variant="tertiary" className="flex-1" onClick={onViewDetails}>
            Details
          </Button>
        )}
      </div>
    </div>
  );
};
