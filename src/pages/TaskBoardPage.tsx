import React, { useState } from 'react';
import { Task, TaskStatus } from '../types';
import { TaskFormModal } from '../components/tasks/TaskFormModal';
import { TaskFilter, FilterOption } from '../components/tasks/TaskFilter';
import { TaskGrid } from '../components/tasks/TaskGrid';
import { TaskHeader } from '../components/tasks/TaskHeader';

interface TaskBoardPageProps {
  tasks: Task[];
  isLoading: boolean;
  error?: string | null;
  onAddTask: (title: string, description?: string) => Promise<void>;
  onUpdateTaskStatus: (id: string, status: TaskStatus) => Promise<void>;
  onDeleteTask: (id: string) => Promise<void>;
}

export const TaskBoardPage: React.FC<TaskBoardPageProps> = ({
  tasks,
  isLoading,
  error,
  onAddTask,
  onUpdateTaskStatus,
  onDeleteTask
}) => {
  const [filter, setFilter] = useState<FilterOption>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredTasks = tasks.filter(task => 
    filter === 'All' ? true : task.status === filter
  );

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <TaskHeader onAddTask={() => setIsModalOpen(true)} />

      {error && (
        <div className="p-4 bg-red-50 text-red-700 rounded-md border border-red-200 text-sm flex items-center justify-between">
          <span>Failed to load tasks. Please refresh the page.</span>
          <button onClick={() => window.location.reload()} className="text-red-700 font-medium hover:underline text-xs">
            Refresh
          </button>
        </div>
      )}

      <div className="space-y-4">
        <div className="flex justify-start">
          <TaskFilter currentFilter={filter} onFilterChange={setFilter} />
        </div>

        <TaskGrid 
          tasks={filteredTasks} 
          isLoading={isLoading} 
          onUpdateStatus={onUpdateTaskStatus}
          onDelete={onDeleteTask}
          hasAnyTasks={tasks.length > 0}
          onAddTaskClick={() => setIsModalOpen(true)}
        />
      </div>

      <TaskFormModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={onAddTask}
      />
    </div>
  );
};
