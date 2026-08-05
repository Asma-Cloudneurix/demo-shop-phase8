import React from 'react';
import { AdminStats, Profile } from '../types';
import { AdminStatsGrid } from '../components/admin/AdminStatsGrid';
import { UsersTable } from '../components/admin/UsersTable';

interface AdminDashboardPageProps {
  stats: AdminStats | null;
  users: Profile[];
  isLoading: boolean;
  error?: string | null;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({
  stats,
  users,
  isLoading,
  error
}) => {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
        <p className="text-sm text-slate-600 mt-1">System overview and user management.</p>
      </div>

      {error && (
        <div className="p-4 bg-red-50 text-red-700 rounded-md border border-red-200 text-sm flex items-center justify-between">
          <span>Failed to retrieve dashboard data. {error}</span>
          <button 
            onClick={() => window.location.reload()} 
            className="px-3 py-1 bg-red-100 text-red-700 hover:bg-red-200 rounded-md font-medium text-xs transition-colors"
          >
            Retry
          </button>
        </div>
      )}

      <div>
        <h2 className="text-lg font-semibold text-slate-800 mb-4">System Statistics</h2>
        <AdminStatsGrid stats={stats} isLoading={isLoading} />
      </div>

      <div>
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Registered Users</h2>
        <UsersTable users={users} isLoading={isLoading} />
      </div>
    </div>
  );
};
