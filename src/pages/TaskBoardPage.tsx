import React, { useState } from 'react';
import { Task, TaskStatus } from '../types';
import { TaskCreateForm } from '../components/tasks/TaskCreateForm';
import { TaskFilter, FilterOption } from '../components/tasks/TaskFilter';
import { TaskList } from '../components/tasks/TaskList';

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

  const filteredTasks = tasks.filter(task => 
    filter === 'All' ? true : task.status === filter
  );

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Create New Task</h2>
        <TaskCreateForm onSubmit={onAddTask} />
      </div>

      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-slate-900">Your Tasks</h2>
          <TaskFilter currentFilter={filter} onFilterChange={setFilter} />
        </div>

        {error && (
          <div className="p-4 bg-red-50 text-red-700 rounded-md border border-red-200 text-sm">
            {error}
          </div>
        )}

        <TaskList 
          tasks={filteredTasks} 
          isLoading={isLoading} 
          onUpdateStatus={onUpdateTaskStatus}
          onDelete={onDeleteTask}
        />
      </div>
    </div>
  );
};
