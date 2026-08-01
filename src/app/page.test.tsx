import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "@/app/page";
import { books } from "@/data/books";

describe("Home", () => {
  it("renders the page heading", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Book Manager" }),
    ).toBeInTheDocument();
  });

  it("renders a card for every book", () => {
    render(<Home />);

    const titles = screen
      .getAllByRole("heading", { level: 2 })
      .map((heading) => heading.textContent);

    expect(titles).toEqual(books.map((book) => book.title));
  });
});
