import React from 'react';
import { AdminStats } from '../../types';
import { Users, LayoutList, ListTodo, Timer, CheckCircle } from 'lucide-react';

interface AdminStatsGridProps {
  stats: AdminStats | null;
  isLoading: boolean;
}

export const AdminStatsGrid: React.FC<AdminStatsGridProps> = ({ stats, isLoading }) => {
  const cards = [
    { title: 'Total Users', value: stats?.totalUsers, icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
    { title: 'Total Tasks', value: stats?.totalTasks, icon: LayoutList, color: 'text-indigo-600', bg: 'bg-indigo-100' },
    { title: 'Todo', value: stats?.todoTasks, icon: ListTodo, color: 'text-slate-600', bg: 'bg-slate-100' },
    { title: 'In Progress', value: stats?.inProgressTasks, icon: Timer, color: 'text-amber-600', bg: 'bg-amber-100' },
    { title: 'Completed', value: stats?.completedTasks, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100' },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 h-28 animate-pulse shadow-sm" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <div key={index} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">{card.title}</p>
              <p className="text-2xl font-bold text-slate-900">{card.value !== undefined ? card.value : 0}</p>
            </div>
            <div className={`p-3 rounded-lg ${card.bg}`}>
              <Icon className={`h-6 w-6 ${card.color}`} />
            </div>
          </div>
        );
      })}
    </div>
  );
};
