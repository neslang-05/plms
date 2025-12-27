import { BookCard, Button, Input } from '@platform/ui';

const book = {
  id: '1',
  title: 'Clean Code',
  authors: ['Robert C. Martin'],
  category: 'technical',
  isAvailable: true,
  coverImage: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=400&q=80'
};

export default function Page() {
  return (
    <main className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold">Your Library</h1>
          <p className="text-sm font-medium text-neutral-600">Discover and borrow instantly.</p>
        </div>
        <Button variant="secondary">My Loans</Button>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Input label="Search" placeholder="Title, author, ISBN" />
        <Input label="Category" placeholder="All" />
        <Button variant="primary">Search</Button>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <BookCard book={book} size="standard" />
        <BookCard book={{ ...book, id: '2', title: 'Atomic Habits', category: 'nonfiction' }} size="standard" />
        <BookCard book={{ ...book, id: '3', title: 'Dune', category: 'fiction' }} size="standard" />
      </div>
    </main>
  );
}
