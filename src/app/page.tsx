import BookCard from "@/components/BookCard";
import { books } from "@/data/books";

export default function Home() {
  return (
    <main className="max-w-5xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">
        Book Manager
      </h1>

      <div className="grid gap-4">
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
          />
        ))}
      </div>
    </main>
  );
}