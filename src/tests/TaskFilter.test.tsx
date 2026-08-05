import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TaskFilter } from '../components/tasks/TaskFilter';

describe('TaskFilter', () => {
  it('renders all filter options', () => {
    const handleFilterChange = vi.fn();
    render(<TaskFilter currentFilter="All" onFilterChange={handleFilterChange} />);
    
    expect(screen.getByText('All')).toBeInTheDocument();
    expect(screen.getByText('Todo')).toBeInTheDocument();
    expect(screen.getByText('In Progress')).toBeInTheDocument();
    expect(screen.getByText('Completed')).toBeInTheDocument();
  });

  it('calls onFilterChange when a filter button is clicked', () => {
    const handleFilterChange = vi.fn();
    render(<TaskFilter currentFilter="All" onFilterChange={handleFilterChange} />);
    
    fireEvent.click(screen.getByText('Todo'));
    expect(handleFilterChange).toHaveBeenCalledWith('Todo');
  });

  it('highlights the current filter', () => {
    const handleFilterChange = vi.fn();
    render(<TaskFilter currentFilter="In Progress" onFilterChange={handleFilterChange} />);
    
    const activeFilter = screen.getByText('In Progress');
    expect(activeFilter.className).toContain('text-indigo-600');
    expect(activeFilter.className).toContain('bg-white');
  });
});
