import React, { useMemo } from 'react';
import type { Book, BookFilters } from '../types/book';
import { FilterChip } from './FilterChip';

interface FilterPanelProps {
  allBooks: Book[];
  filteredBooksCount: number;
  filters: BookFilters;
  toggleYearRead: (year: number) => void;
  toggleStatus: (status: string) => void;
  clearFilters: () => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  allBooks,
  filteredBooksCount,
  filters,
  toggleYearRead,
  toggleStatus,
  clearFilters,
}) => {
  const availableYears = useMemo(() => {
    const years = allBooks
      .map((book) => book.yearRead)
      .filter((year): year is number => year !== null)
      .sort((a, b) => b - a);
    return Array.from(new Set(years));
  }, [allBooks]);

  const availableStatuses = useMemo(() => {
    const statusSet = new Set<string>();
    allBooks.forEach((book) => {
      if (book.status && book.status.trim() !== '') {
        // Split by comma and trim each status tag
        const statusTags = book.status.split(',').map(s => s.trim()).filter(s => s !== '');
        statusTags.forEach(tag => statusSet.add(tag));
      }
    });
    return Array.from(statusSet).sort();
  }, [allBooks]);

  const hasActiveFilters = filters.yearRead.length > 0 || filters.status.length > 0;

  return (
    <nav className="filter-panel">
      <div className="filter-controls">
        <div className="filter-group">
          <label className="filter-group-label">Status</label>
          <div className="filter-chips">
            {availableStatuses.map((status) => (
              <FilterChip
                key={status}
                label={status}
                isSelected={filters.status.includes(status)}
                onClick={() => toggleStatus(status)}
              />
            ))}
          </div>
        </div>

        <div className="filter-group">
          <label className="filter-group-label">Ano Lido</label>
          <div className="filter-chips">
            {availableYears.map((year) => (
              <FilterChip
                key={year}
                label={year.toString()}
                isSelected={filters.yearRead.includes(year)}
                onClick={() => toggleYearRead(year)}
              />
            ))}
          </div>
        </div>

        <div className="filter-summary">
          <div className="filter-books-count">
            Total de livros: <strong>{filteredBooksCount}</strong>
          </div>
          {hasActiveFilters && (
            <button onClick={clearFilters} className="clear-filters-btn">
              Limpar Tudo
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};
