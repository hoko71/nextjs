import { Book } from "@/types/book";

interface Props {
  book: Book;
}

export default function BookCard({ book }: Props) {
  return (
    <div className="border p-4 rounded-lg">
      <h2 className="font-bold text-xl">
        {book.title}
      </h2>

      <p>{book.author}</p>

      <p>{book.year}</p>
    </div>
  );
}