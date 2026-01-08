import React from 'react';
import { useFilters } from '../hooks/useFilters';
import { useBookData } from '../hooks/useBookData';
import { FilterPanel } from './FilterPanel';
import { ChartCard } from './ChartCard';
import { BooksByDecadeChart } from './charts/BooksByDecadeChart';
import { BooksByNationalityChart } from './charts/BooksByNationalityChart';
// import { BooksByAuthorChart } from './charts/BooksByAuthorChart';
// import { BooksByYearReadChart } from './charts/BooksByYearReadChart';

export const Dashboard: React.FC = () => {
  const { filters, toggleYearRead, toggleStatus, clearFilters } = useFilters();
  const { books, allBooks, stats, loading, error } = useBookData(filters);

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner">Carregando dados dos livros...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <h2>Erro ao carregar dados</h2>
        <p>{error.message}</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <FilterPanel
          allBooks={allBooks}
          filteredBooksCount={books.length}
          filters={filters}
          toggleYearRead={toggleYearRead}
          toggleStatus={toggleStatus}
          clearFilters={clearFilters}
        />
      </header>

      <main className="dashboard-main">
        <div className="charts-grid">
          <ChartCard title="Livros por Década de Publicação">
            <BooksByDecadeChart filteredBooks={books} />
          </ChartCard>

          <ChartCard title="Livros por Nacionalidade do Autor">
            <BooksByNationalityChart stats={stats} />
          </ChartCard>

          {/* <ChartCard title="Livros por Autor (Top 15)">
            <BooksByAuthorChart stats={stats} />
          </ChartCard> */}

          {/* <ChartCard title="Livros Lidos por Ano">
            <BooksByYearReadChart stats={stats} />
          </ChartCard> */}
        </div>
      </main>
    </div>
  );
};

