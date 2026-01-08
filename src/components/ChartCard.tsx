import React from 'react';

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export const ChartCard: React.FC<ChartCardProps> = ({ title, children, className = '' }) => {
  return (
    <div className={`chart-card ${className}`}>
      <h3 className="chart-card-title">{title}</h3>
      <div className="chart-card-content">{children}</div>
    </div>
  );
};

