import React from 'react';
import { LogOut, LayoutDashboard, CheckSquare } from 'lucide-react';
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
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-2">
              <CheckSquare className="h-6 w-6 text-indigo-600" />
              <span className="font-bold text-xl text-slate-900">TaskFlow</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-slate-600 hidden sm:block">{userEmail}</span>
              
              {userRole === 'admin' && (
                <div className="flex items-center space-x-2 border-r border-slate-200 pr-4 mr-4">
                  <button 
                    onClick={onNavigateToTasks}
                    className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-slate-100 rounded-md transition-colors"
                    title="Tasks"
                  >
                    <CheckSquare className="h-5 w-5" />
                  </button>
                  <button 
                    onClick={onNavigateToAdmin}
                    className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-slate-100 rounded-md transition-colors"
                    title="Admin Dashboard"
                  >
                    <LayoutDashboard className="h-5 w-5" />
                  </button>
                </div>
              )}
              
              <button 
                onClick={onLogout}
                className="flex items-center space-x-1 text-sm font-medium text-slate-600 hover:text-red-600 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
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
