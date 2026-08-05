import React from 'react';
import { Plus } from 'lucide-react';

interface TaskHeaderProps {
  onAddTask: () => void;
}

export const TaskHeader: React.FC<TaskHeaderProps> = ({ onAddTask }) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Your Tasks</h1>
        <p className="text-sm text-slate-600 mt-1">Manage and track your personal tasks.</p>
      </div>
      <button
        onClick={onAddTask}
        className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
      >
        <Plus className="h-4 w-4 mr-2" />
        Add Task
      </button>
    </div>
  );
};
