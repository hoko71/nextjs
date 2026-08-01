import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import BookCard from "@/components/BookCard";
import { Book } from "@/types/book";

const book: Book = {
  id: 42,
  title: "The Republic",
  author: "Plato",
  year: -375,
};

describe("BookCard", () => {
  it("renders the title as a level 2 heading", () => {
    render(<BookCard book={book} />);

    expect(
      screen.getByRole("heading", { level: 2, name: "The Republic" }),
    ).toBeInTheDocument();
  });

  it("renders the author and year", () => {
    render(<BookCard book={book} />);

    expect(screen.getByText("Plato")).toBeInTheDocument();
    expect(screen.getByText("-375")).toBeInTheDocument();
  });

  it("renders empty strings without crashing", () => {
    render(<BookCard book={{ id: 1, title: "", author: "", year: 0 }} />);

    expect(screen.getByText("0")).toBeInTheDocument();
  });
});
