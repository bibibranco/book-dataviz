import { useState, useCallback } from 'react';
import type { BookFilters } from '../types/book';

export function useFilters() {
  const [filters, setFilters] = useState<BookFilters>({
    yearRead: [],
    status: [],
  });

  const toggleYearRead = useCallback((year: number) => {
    setFilters((prev) => {
      const newYears = prev.yearRead.includes(year)
        ? prev.yearRead.filter((y) => y !== year)
        : [...prev.yearRead, year];
      return { ...prev, yearRead: newYears };
    });
  }, []);

  const toggleStatus = useCallback((status: string) => {
    setFilters((prev) => {
      const newStatuses = prev.status.includes(status)
        ? prev.status.filter((s) => s !== status)
        : [...prev.status, status];
      return { ...prev, status: newStatuses };
    });
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({
      yearRead: [],
      status: [],
    });
  }, []);

  return {
    filters,
    toggleYearRead,
    toggleStatus,
    clearFilters,
  };
}

