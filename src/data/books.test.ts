import { describe, expect, it } from "vitest";
import { books } from "@/data/books";

describe("books", () => {
  it("is a non-empty list", () => {
    expect(books.length).toBeGreaterThan(0);
  });

  it("has unique ids", () => {
    const ids = books.map((book) => book.id);

    expect(new Set(ids).size).toBe(books.length);
  });

  it("has complete entries", () => {
    for (const book of books) {
      expect(book.title.trim()).not.toBe("");
      expect(book.author.trim()).not.toBe("");
      expect(Number.isInteger(book.year)).toBe(true);
    }
  });
});
