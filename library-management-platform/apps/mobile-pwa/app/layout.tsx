import '../styles/globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Library PWA',
  description: 'Scan and borrow on the go.'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-50 text-neutral-900 antialiased">
        <div className="mx-auto max-w-xl p-4">{children}</div>
      </body>
    </html>
  );
}
