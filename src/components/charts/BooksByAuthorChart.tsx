import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { BookStats } from '../../types/book';

interface BooksByAuthorChartProps {
  stats: BookStats;
}

export const BooksByAuthorChart: React.FC<BooksByAuthorChartProps> = ({ stats }) => {
  const data = useMemo(() => {
    return Object.entries(stats.booksByAuthor)
      .map(([author, count]) => ({
        author: author.length > 20 ? author.substring(0, 20) + '...' : author,
        fullAuthor: author,
        count,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 15); // Top 15 authors
  }, [stats.booksByAuthor]);

  if (data.length === 0) {
    return <div className="chart-empty">Nenhum dado disponível</div>;
  }

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={data} layout="vertical" margin={{ left: 100, right: 20 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" />
        <YAxis dataKey="author" type="category" width={90} />
        <Tooltip
          formatter={(value: number | undefined) => [value ?? 0, 'Livros']}
          labelFormatter={(label, payload) => payload?.[0]?.payload?.fullAuthor || label}
        />
        <Bar dataKey="count" fill="#82ca9d" />
      </BarChart>
    </ResponsiveContainer>
  );
};

