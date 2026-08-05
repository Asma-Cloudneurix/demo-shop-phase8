import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';

const authSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export type AuthFormData = z.infer<typeof authSchema>;

interface AuthPageProps {
  onSubmit: (type: 'login' | 'signup', data: AuthFormData) => Promise<void>;
  error?: string | null;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onSubmit, error }) => {
  const [isLogin, setIsLogin] = useState(true);
  
  const { register, handleSubmit, clearErrors, reset, formState: { errors, isSubmitting } } = useForm<AuthFormData>({
    resolver: zodResolver(authSchema),
  });

  const submitHandler = async (data: AuthFormData) => {
    try {
      await onSubmit(isLogin ? 'login' : 'signup', data);
    } catch (err: unknown) {
      // Error handled via props by state integrator
    }
  };

  const handleToggle = () => {
    setIsLogin(!isLogin);
    clearErrors();
    reset(); // Optionally clear the form as well when switching
  };

  return (
    <div className="w-full">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          {isLogin ? 'Welcome back' : 'Create an account'}
        </h1>
        <p className="text-sm text-slate-600 mt-2">
          {isLogin ? 'Enter your details to access your tasks.' : 'Sign up to start managing your tasks.'}
        </p>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-md">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(submitHandler)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
          <input
            {...register('email')}
            type="email"
            disabled={isSubmitting}
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${errors.email ? 'border-red-300' : 'border-slate-300'} disabled:opacity-50 bg-white`}
            placeholder="you@example.com"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
          <input
            {...register('password')}
            type="password"
            disabled={isSubmitting}
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${errors.password ? 'border-red-300' : 'border-slate-300'} disabled:opacity-50 bg-white`}
            placeholder="••••••••"
          />
          {errors.password && (
            <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex justify-center items-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 h-10 transition-colors"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin mr-2" />
              Processing...
            </>
          ) : (
            isLogin ? 'Sign in' : 'Sign up'
          )}
        </button>
      </form>

      <div className="mt-6 text-center">
        <button
          onClick={handleToggle}
          disabled={isSubmitting}
          className="text-sm text-indigo-600 hover:text-indigo-500 disabled:opacity-50 font-medium"
        >
          {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
        </button>
      </div>
    </div>
  );
};
