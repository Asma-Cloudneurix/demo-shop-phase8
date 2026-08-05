import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AuthLayout } from './components/layout/AuthLayout';
import { MainLayout } from './components/layout/MainLayout';
import { AuthPage, AuthFormData } from './pages/AuthPage';
import { TaskBoardPage } from './pages/TaskBoardPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { supabase } from './lib/supabase';
import { Task, TaskStatus, AdminStats, Profile } from './types';

// Auth Route Wrapper
const AuthWrapper: React.FC = () => {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user && !isLoading) {
      navigate('/', { replace: true });
    }
  }, [user, isLoading, navigate]);

  const handleAuthSubmit = async (type: 'login' | 'signup', data: AuthFormData) => {
    setError(null);
    try {
      if (type === 'signup') {
        const { error: signUpError } = await supabase.auth.signUp({
          email: data.email,
          password: data.password,
        });
        if (signUpError) throw signUpError;
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: data.email,
          password: data.password,
        });
        if (signInError) throw signInError;
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred during authentication.');
      }
      throw err; // Re-throw so the form can finish submitting visually if needed, though react-hook-form handles it.
    }
  };

  if (isLoading) return <div className="flex h-screen items-center justify-center">Loading...</div>;

  return (
    <AuthLayout>
      <AuthPage onSubmit={handleAuthSubmit} error={error} />
    </AuthLayout>
  );
};

// Task Board Wrapper
const TaskBoardWrapper: React.FC = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    
    let mounted = true;
    const fetchTasks = async () => {
      try {
        const { data, error } = await supabase
          .from('tasks')
          .select('*')
          .order('created_at', { ascending: false });
        
        if (error) throw error;
        
        if (mounted) setTasks(data as Task[]);
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('Failed to fetch tasks.');
        }
      } finally {
        if (mounted) setIsLoading(false);
      }
    };
    
    fetchTasks();
    
    return () => {
      mounted = false;
    };
  }, [user]);

  const handleAddTask = async (title: string, description?: string) => {
    if (!user) return;
    try {
      const newTask = {
        user_id: user.id,
        title,
        description: description || null,
        status: 'Todo' as TaskStatus,
      };
      
      const { data, error } = await supabase
        .from('tasks')
        .insert(newTask)
        .select()
        .single();
        
      if (error) throw error;
      
      setTasks(prev => [data as Task, ...prev]);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      }
      throw err;
    }
  };

  const handleUpdateStatus = async (id: string, status: TaskStatus) => {
    // Optimistic update
    const previousTasks = [...tasks];
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status } : t));
    
    try {
      const { error } = await supabase
        .from('tasks')
        .update({ status })
        .eq('id', id);
        
      if (error) throw error;
    } catch (err: unknown) {
      // Revert
      setTasks(previousTasks);
      if (err instanceof Error) {
        setError(err.message);
      }
      throw err;
    }
  };

  const handleDeleteTask = async (id: string) => {
    // Optimistic update
    const previousTasks = [...tasks];
    setTasks(prev => prev.filter(t => t.id !== id));
    
    try {
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', id);
        
      if (error) throw error;
    } catch (err: unknown) {
      // Revert
      setTasks(previousTasks);
      if (err instanceof Error) {
        setError(err.message);
      }
      throw err;
    }
  };

  return (
    <TaskBoardPage 
      tasks={tasks}
      isLoading={isLoading}
      error={error}
      onAddTask={handleAddTask}
      onUpdateTaskStatus={handleUpdateStatus}
      onDeleteTask={handleDeleteTask}
    />
  );
};

// Admin Dashboard Wrapper
const AdminDashboardWrapper: React.FC = () => {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [users, setUsers] = useState<Profile[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    
    const fetchAdminData = async () => {
      try {
        const [statsResponse, usersResponse] = await Promise.all([
          supabase.rpc('get_admin_stats'),
          supabase.from('profiles').select('*').order('created_at', { ascending: false })
        ]);
        
        if (statsResponse.error) throw statsResponse.error;
        if (usersResponse.error) throw usersResponse.error;
        
        if (mounted) {
          setStats(statsResponse.data as AdminStats);
          setUsers(usersResponse.data as Profile[]);
        }
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('Failed to load admin data.');
        }
      } finally {
        if (mounted) setIsLoading(false);
      }
    };
    
    fetchAdminData();
    
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <AdminDashboardPage 
      stats={stats}
      users={users}
      isLoading={isLoading}
      error={error}
    />
  );
};

// Layout Wrapper
const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, role, isLoading, signOut } = useAuth();
  const navigate = useNavigate();

  if (isLoading) {
    return <div className="flex h-screen items-center justify-center">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <MainLayout
      userEmail={user.email || ''}
      userRole={role || 'user'}
      onLogout={signOut}
      onNavigateToAdmin={() => navigate('/admin')}
      onNavigateToTasks={() => navigate('/')}
    >
      {children}
    </MainLayout>
  );
};

// Admin Route Guard
const AdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { role, isLoading } = useAuth();
  
  if (isLoading) return <div className="flex h-screen items-center justify-center">Loading...</div>;
  
  if (role !== 'admin') {
    return <Navigate to="/" replace />;
  }
  
  return <>{children}</>;
};

// Main App Component
const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<AuthWrapper />} />
          
          <Route path="/" element={<AppLayout><TaskBoardWrapper /></AppLayout>} />
          
          <Route 
            path="/admin" 
            element={
              <AppLayout>
                <AdminRoute>
                  <AdminDashboardWrapper />
                </AdminRoute>
              </AppLayout>
            } 
          />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
