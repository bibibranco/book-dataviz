import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { Book } from '../../types/book';

interface BooksByDecadeChartProps {
  filteredBooks: Book[];
}

export const BooksByDecadeChart: React.FC<BooksByDecadeChartProps> = ({ filteredBooks }) => {
  const data = useMemo(() => {
    // Calculate filtered books by decade
    const filteredBooksByDecade: Record<string, number> = {};
    filteredBooks.forEach((book) => {
      if (book.firstPublication !== null) {
        const decade = Math.floor(book.firstPublication / 10) * 10;
        const decadeKey = `${decade}s`;
        filteredBooksByDecade[decadeKey] = (filteredBooksByDecade[decadeKey] || 0) + 1;
      }
    });

    return Object.entries(filteredBooksByDecade)
      .map(([decade, count]) => ({
        decade: decade.replace('s', ''),
        count,
      }))
      .sort((a, b) => parseInt(a.decade) - parseInt(b.decade));
  }, [filteredBooks]);

  if (data.length === 0) {
    return <div className="chart-empty">Nenhum dado disponível</div>;
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
        <XAxis 
          dataKey="decade" 
          tick={{ fill: '#666', fontSize: 12 }}
          axisLine={{ stroke: '#ccc' }}
        />
        <YAxis 
          tick={{ fill: '#666', fontSize: 12 }}
          axisLine={{ stroke: '#ccc' }}
        />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'white', 
            border: '1px solid #e5e5e5', 
            borderRadius: '8px'
          }}
        />
        <Bar 
          dataKey="count" 
          fill="#8884d8" 
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

