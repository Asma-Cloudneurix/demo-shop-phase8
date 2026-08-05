import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, Loader2 } from 'lucide-react';

const taskSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title is too long'),
  description: z.string().max(500, 'Description is too long').optional(),
});

type TaskFormData = z.infer<typeof taskSchema>;

interface TaskCreateFormProps {
  onSubmit: (title: string, description?: string) => Promise<void>;
}

export const TaskCreateForm: React.FC<TaskCreateFormProps> = ({ onSubmit }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
  });

  const submitHandler = async (data: TaskFormData) => {
    try {
      await onSubmit(data.title, data.description);
      reset();
      setIsExpanded(false);
    } catch (error: unknown) {
      // Error handled by parent component / state integrator
    }
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)} className="space-y-4">
      <div>
        <input
          {...register('title')}
          onFocus={() => setIsExpanded(true)}
          disabled={isSubmitting}
          type="text"
          placeholder="What needs to be done?"
          className={`w-full px-4 py-3 bg-slate-50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-colors ${errors.title ? 'border-red-300' : 'border-slate-200'} disabled:opacity-50`}
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
        )}
      </div>

      {isExpanded && (
        <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <div>
            <textarea
              {...register('description')}
              disabled={isSubmitting}
              placeholder="Add details (optional)..."
              rows={3}
              className={`w-full px-4 py-3 bg-slate-50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-colors resize-none ${errors.description ? 'border-red-300' : 'border-slate-200'} disabled:opacity-50`}
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
            )}
          </div>
          
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => {
                setIsExpanded(false);
                reset();
              }}
              disabled={isSubmitting}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 disabled:opacity-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-colors"
            >
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Plus className="h-4 w-4 mr-2" />
              )}
              Add Task
            </button>
          </div>
        </div>
      )}
    </form>
  );
};
