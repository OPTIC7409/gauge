import { Activity, AlertTriangle, Server, TrendingUp } from 'lucide-react';

interface Props {
  title: string;
  value: string | number;
  icon: 'activity' | 'alert' | 'server' | 'trending';
  trend?: string;
}

const icons = {
  activity: Activity,
  alert: AlertTriangle,
  server: Server,
  trending: TrendingUp,
};

export function StatCard({ title, value, icon, trend }: Props) {
  const Icon = icons[icon];
  return (
    <div className="bg-slate-800 rounded-lg p-5 border border-slate-700">
      <div className="flex items-center justify-between mb-3">
        <span className="text-slate-400 text-sm font-medium">{title}</span>
        <Icon className="w-5 h-5 text-slate-400" />
      </div>
      <div className="text-2xl font-bold text-white">{value}</div>
      {trend && <div className="text-xs text-slate-500 mt-1">{trend}</div>}
    </div>
  );
}
