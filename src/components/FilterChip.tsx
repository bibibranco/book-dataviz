import React from 'react';

interface FilterChipProps {
  label: string;
  isSelected: boolean;
  onClick: () => void;
}

export const FilterChip: React.FC<FilterChipProps> = ({ label, isSelected, onClick }) => {
  return (
    <button
      className={`filter-chip ${isSelected ? 'filter-chip-selected' : ''}`}
      onClick={onClick}
      type="button"
    >
      {label}
    </button>
  );
};

