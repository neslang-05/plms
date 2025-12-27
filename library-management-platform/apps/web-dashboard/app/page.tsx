import { BookCard, Button, Card, Input } from '@platform/ui';

const sampleBook = {
  id: '1',
  title: 'The Pragmatic Programmer',
  authors: ['Andrew Hunt', 'David Thomas'],
  category: 'technical',
  isAvailable: true,
  coverImage: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=400&q=80'
};

export default function Page() {
  return (
    <main className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-neutral-900">Admin Dashboard</h1>
          <p className="text-sm font-medium text-neutral-600">Sharp, high-contrast control center.</p>
        </div>
        <Button variant="primary" size="md">
          Add Book
        </Button>
      </div>

      <Card variant="elevated" padding="lg" isHoverable>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Input label="Search" placeholder="Search books" />
          <Input label="Category" placeholder="All" />
          <Button variant="secondary" size="md">
            Filter
          </Button>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <BookCard book={sampleBook} size="standard" onBorrow={() => {}} onViewDetails={() => {}} />
        <BookCard book={{ ...sampleBook, id: '2', isAvailable: false }} size="standard" />
        <BookCard book={{ ...sampleBook, id: '3' }} size="standard" />
      </div>
    </main>
  );
}
