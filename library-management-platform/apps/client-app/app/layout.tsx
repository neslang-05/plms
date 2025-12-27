import '../styles/globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Library Client',
  description: 'Browse and borrow books.'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-50 text-neutral-900 antialiased">
        <div className="mx-auto max-w-5xl p-6">{children}</div>
      </body>
    </html>
  );
}
