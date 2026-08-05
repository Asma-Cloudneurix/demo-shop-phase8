-- Create profiles table
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT,
    role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create tasks table
CREATE TABLE public.tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    status TEXT NOT NULL DEFAULT 'Todo' CHECK (status IN ('Todo', 'In Progress', 'Completed')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for optimal querying
CREATE INDEX idx_tasks_user_id ON public.tasks(user_id);
CREATE INDEX idx_profiles_role ON public.profiles(role);
CREATE INDEX idx_tasks_status ON public.tasks(status);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;

-- Security Definer Function to safely check if a user is an admin without recursion
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER SET search_path = public
AS $$
    SELECT EXISTS (
        SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'
    );
$$;

-- RLS POLICIES FOR PROFILES
CREATE POLICY "Users can read own profile" ON public.profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Admins can read all profiles" ON public.profiles
    FOR SELECT USING (public.is_admin());

-- RLS POLICIES FOR TASKS
CREATE POLICY "Users can CRUD own tasks" ON public.tasks
    FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can read all tasks" ON public.tasks
    FOR SELECT USING (public.is_admin());

-- Database trigger to create a profile automatically on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, role)
  VALUES (new.id, new.email, 'user');
  RETURN new;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- RPC Function for Admin Dashboard Statistics
CREATE OR REPLACE FUNCTION public.get_admin_stats()
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
DECLARE
    v_total_users INT;
    v_total_tasks INT;
    v_todo_tasks INT;
    v_in_progress_tasks INT;
    v_completed_tasks INT;
BEGIN
    -- Enforce admin only
    IF NOT public.is_admin() THEN
        RAISE EXCEPTION 'Access denied';
    END IF;

    SELECT COUNT(*) INTO v_total_users FROM public.profiles;
    SELECT COUNT(*) INTO v_total_tasks FROM public.tasks;
    SELECT COUNT(*) INTO v_todo_tasks FROM public.tasks WHERE status = 'Todo';
    SELECT COUNT(*) INTO v_in_progress_tasks FROM public.tasks WHERE status = 'In Progress';
    SELECT COUNT(*) INTO v_completed_tasks FROM public.tasks WHERE status = 'Completed';

    RETURN json_build_object(
        'totalUsers', v_total_users,
        'totalTasks', v_total_tasks,
        'todoTasks', v_todo_tasks,
        'inProgressTasks', v_in_progress_tasks,
        'completedTasks', v_completed_tasks
    );
END;
$$;
