import React from 'react';
import { LogOut, CheckSquare, LayoutDashboard } from 'lucide-react';
import { UserRole } from '../../types';
import { Footer } from './Footer';

interface MainLayoutProps {
  children: React.ReactNode;
  userEmail: string;
  userRole: UserRole;
  onLogout: () => void;
  onNavigateToAdmin?: () => void;
  onNavigateToTasks?: () => void;
}

export const MainLayout: React.FC<MainLayoutProps> = ({
  children,
  userEmail,
  userRole,
  onLogout,
  onNavigateToAdmin,
  onNavigateToTasks,
}) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-2">
              <CheckSquare className="h-6 w-6 text-indigo-600" />
              <span className="font-bold text-xl text-slate-900 hidden sm:block">TaskFlow</span>
            </div>
            
            <div className="flex items-center space-x-2 sm:space-x-4">
              {userRole === 'admin' && (
                <div className="flex items-center space-x-2 sm:space-x-4 border-r border-slate-200 pr-2 sm:pr-4">
                  <button 
                    onClick={onNavigateToTasks}
                    className="flex items-center space-x-1 text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors p-2 sm:p-0"
                    title="Tasks"
                  >
                    <CheckSquare className="h-5 w-5 sm:hidden" />
                    <span className="hidden sm:inline">Tasks</span>
                  </button>
                  <button 
                    onClick={onNavigateToAdmin}
                    className="flex items-center space-x-1 text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors p-2 sm:p-0"
                    title="Dashboard"
                  >
                    <LayoutDashboard className="h-5 w-5 sm:hidden" />
                    <span className="hidden sm:inline">Dashboard</span>
                  </button>
                </div>
              )}
              
              <span className="text-sm text-slate-600 hidden md:flex items-center">
                {userEmail}
                <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-800 uppercase">
                  {userRole}
                </span>
              </span>
              
              <button 
                onClick={onLogout}
                className="flex items-center space-x-1 text-sm font-medium text-slate-600 hover:text-red-600 transition-colors p-2 sm:p-0"
                title="Logout"
              >
                <span className="hidden sm:inline">Logout</span>
                <LogOut className="h-5 w-5 sm:h-4 sm:w-4" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
      
      <Footer />
    </div>
  );
};
