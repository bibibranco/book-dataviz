import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { BookStats } from '../../types/book';

interface BooksByYearReadChartProps {
  stats: BookStats;
}

export const BooksByYearReadChart: React.FC<BooksByYearReadChartProps> = ({ stats }) => {
  const data = useMemo(() => {
    return Object.entries(stats.booksByYearRead)
      .map(([year, count]) => ({
        year: parseInt(year),
        count,
      }))
      .sort((a, b) => a.year - b.year);
  }, [stats.booksByYearRead]);

  if (data.length === 0) {
    return <div className="chart-empty">Nenhum dado disponível</div>;
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="year" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="count" fill="#ffc658" />
      </BarChart>
    </ResponsiveContainer>
  );
};

