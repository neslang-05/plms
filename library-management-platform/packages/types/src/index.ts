export type UserRole = 'ADMIN' | 'LIBRARIAN' | 'MEMBER' | 'GUEST';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export type BookCondition = 'NEW' | 'LIKE_NEW' | 'VERY_GOOD' | 'GOOD' | 'ACCEPTABLE' | 'POOR';
export type BookFormat = 'HARDCOVER' | 'PAPERBACK' | 'EBOOK' | 'AUDIOBOOK';

export interface Book {
  id: string;
  isbn10?: string;
  isbn13?: string;
  title: string;
  subtitle?: string;
  authors: string[];
  publisher?: string;
  publishedDate?: string;
  pageCount?: number;
  description?: string;
  coverImage?: string;
  coverImageThumb?: string;
  categories: string[];
  tags: string[];
  language: string;
  location?: string;
  condition?: BookCondition;
  format: BookFormat;
  barcode?: string;
  qrCode?: string;
  nfcTag?: string;
  purchaseDate?: string;
  purchasePrice?: string;
  vendor?: string;
  copiesAvailable: number;
  copiesTotal: number;
  createdAt: string;
  updatedAt: string;
}

export type LoanStatus = 'ACTIVE' | 'RETURNED' | 'OVERDUE' | 'RESERVED';

export interface Loan {
  id: string;
  bookId: string;
  userId: string;
  checkoutDate: string;
  dueDate: string;
  returnDate?: string;
  renewalCount: number;
  status: LoanStatus;
  createdAt: string;
  updatedAt: string;
}
