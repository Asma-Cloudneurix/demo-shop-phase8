import React, { useState } from 'react';
import { Task, TaskStatus } from '../../types';
import { Trash2, Loader2, CheckCircle2, Circle, Clock } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onUpdateStatus: (id: string, status: TaskStatus) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onUpdateStatus, onDelete }) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleStatusChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newStatus = e.target.value as TaskStatus;
    setIsUpdating(true);
    try {
      await onUpdateStatus(task.id, newStatus);
    } catch (error: unknown) {
      // Revert/Error handled by parent
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    
    setIsDeleting(true);
    try {
      await onDelete(task.id);
    } catch (error: unknown) {
      setIsDeleting(false);
    }
  };

  const getStatusIcon = () => {
    switch(task.status) {
      case 'Completed': return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      case 'In Progress': return <Clock className="h-5 w-5 text-amber-500" />;
      default: return <Circle className="h-5 w-5 text-slate-400" />;
    }
  };

  return (
    <div className={`p-4 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center gap-4 transition-all hover:shadow-md ${isUpdating || isDeleting ? 'opacity-50 pointer-events-none' : ''}`}>
      <div className="flex-shrink-0 mt-1 sm:mt-0">
        {getStatusIcon()}
      </div>
      
      <div className="flex-grow min-w-0">
        <h3 className={`text-base font-medium truncate ${task.status === 'Completed' ? 'text-slate-500 line-through' : 'text-slate-900'}`}>
          {task.title}
        </h3>
        {task.description && (
          <p className="mt-1 text-sm text-slate-600 line-clamp-2">{task.description}</p>
        )}
        <div className="mt-2 text-xs text-slate-400 font-medium">
          Created {new Date(task.created_at).toLocaleDateString()}
        </div>
      </div>
      
      <div className="flex items-center space-x-3 shrink-0 self-end sm:self-auto">
        <div className="relative">
          {isUpdating && (
            <div className="absolute right-8 top-1/2 -translate-y-1/2">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-indigo-500" />
            </div>
          )}
          <select
            value={task.status}
            onChange={handleStatusChange}
            disabled={isUpdating || isDeleting}
            className={`appearance-none bg-slate-50 border border-slate-200 text-slate-700 py-1.5 pl-3 pr-8 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white cursor-pointer font-medium transition-colors ${task.status === 'Completed' ? 'bg-green-50 text-green-700 border-green-200' : ''}`}
          >
            <option value="Todo">Todo</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
        
        <button
          onClick={handleDelete}
          disabled={isUpdating || isDeleting}
          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          title="Delete task"
        >
          {isDeleting ? <Loader2 className="h-5 w-5 animate-spin" /> : <Trash2 className="h-5 w-5" />}
        </button>
      </div>
    </div>
  );
};
