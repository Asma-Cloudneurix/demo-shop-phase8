import React from 'react';
import { TaskStatus } from '../../types';

export type FilterOption = TaskStatus | 'All';

interface TaskFilterProps {
  currentFilter: FilterOption;
  onFilterChange: (filter: FilterOption) => void;
}

export const TaskFilter: React.FC<TaskFilterProps> = ({ currentFilter, onFilterChange }) => {
  const options: FilterOption[] = ['All', 'Todo', 'In Progress', 'Completed'];

  return (
    <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg overflow-x-auto">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onFilterChange(option)}
          className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
            currentFilter === option 
              ? 'bg-white text-indigo-600 shadow-sm' 
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
};
