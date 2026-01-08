import { useState, useEffect, useMemo } from 'react';
import type { Book, BookFilters, BookStats } from '../types/book';
import { fetchBooksFromSheets } from '../utils/sheets';

export function useBookData(filters: BookFilters) {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function loadBooks() {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchBooksFromSheets();
        setBooks(data);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Falha ao carregar livros'));
      } finally {
        setLoading(false);
      }
    }

    loadBooks();
  }, []);

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      if (filters.yearRead.length > 0 && book.yearRead !== null && !filters.yearRead.includes(book.yearRead)) {
        return false;
      }
      if (filters.status.length > 0 && book.status) {
        // Split comma-separated statuses and check if any match the filters
        const bookStatuses = book.status.split(',').map(s => s.trim()).filter(s => s !== '');
        const hasMatchingStatus = bookStatuses.some(status => filters.status.includes(status));
        if (!hasMatchingStatus) {
          return false;
        }
      }
      return true;
    });
  }, [books, filters]);

  const stats = useMemo((): BookStats => {
    const booksByDecade: Record<string, number> = {};
    const booksByNationality: Record<string, number> = {};
    const booksByAuthor: Record<string, number> = {};
    const booksByYearRead: Record<string, number> = {};

    filteredBooks.forEach((book) => {
      // Books by decade
      if (book.firstPublication !== null) {
        const decade = Math.floor(book.firstPublication / 10) * 10;
        const decadeKey = `${decade}s`;
        booksByDecade[decadeKey] = (booksByDecade[decadeKey] || 0) + 1;
      }

      // Books by nationality
      if (book.authorCountry) {
        booksByNationality[book.authorCountry] =
          (booksByNationality[book.authorCountry] || 0) + 1;
      }

      // Books by author
      if (book.author) {
        booksByAuthor[book.author] = (booksByAuthor[book.author] || 0) + 1;
      }

      // Books by year read
      if (book.yearRead !== null) {
        const yearKey = book.yearRead.toString();
        booksByYearRead[yearKey] = (booksByYearRead[yearKey] || 0) + 1;
      }
    });

    return {
      totalBooks: filteredBooks.length,
      booksByDecade,
      booksByNationality,
      booksByAuthor,
      booksByYearRead,
    };
  }, [filteredBooks]);

  return {
    books: filteredBooks,
    allBooks: books,
    stats,
    loading,
    error,
  };
}

