import React from 'react';
import { Task, TaskStatus } from '../../types';
import { TaskItem } from './TaskItem';
import { LayoutList, Plus } from 'lucide-react';

interface TaskGridProps {
  tasks: Task[];
  isLoading: boolean;
  onUpdateStatus: (id: string, status: TaskStatus) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onAddTaskClick?: () => void;
  hasAnyTasks?: boolean;
}

export const TaskGrid: React.FC<TaskGridProps> = ({ 
  tasks, 
  isLoading, 
  onUpdateStatus, 
  onDelete,
  onAddTaskClick,
  hasAnyTasks = true
}) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="h-40 bg-white border border-slate-200 rounded-xl animate-pulse shadow-sm" />
        ))}
      </div>
    );
  }

  if (!hasAnyTasks) {
    return (
      <div className="text-center py-16 px-4 bg-white rounded-xl border border-dashed border-slate-300">
        <LayoutList className="h-12 w-12 text-slate-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-slate-900">You have no tasks yet.</h3>
        <p className="text-slate-500 mt-1 mb-6">Create a task to get started.</p>
        {onAddTaskClick && (
          <button
            onClick={onAddTaskClick}
            className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create your first task
          </button>
        )}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="text-center py-16 px-4 bg-white rounded-xl border border-dashed border-slate-300">
        <LayoutList className="h-10 w-10 text-slate-300 mx-auto mb-3" />
        <h3 className="text-base font-medium text-slate-900">No tasks found for this status.</h3>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
      {tasks.map((task) => (
        <TaskItem 
          key={task.id} 
          task={task} 
          onUpdateStatus={onUpdateStatus}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};
