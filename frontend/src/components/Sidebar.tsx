import { Link, useLocation } from 'react-router-dom';
import { Gauge, BarChart3, Bell, Settings, Server } from 'lucide-react';

const navItems = [
  { path: '/', label: 'Overview', icon: Gauge },
  { path: '/metrics', label: 'Metrics', icon: BarChart3 },
  { path: '/alerts', label: 'Alerts', icon: Bell },
  { path: '/services', label: 'Services', icon: Server },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
  const { pathname } = useLocation();

  return (
    <aside className="w-56 bg-slate-900 border-r border-slate-800 min-h-screen flex flex-col">
      <div className="p-5 flex items-center gap-2">
        <Gauge className="w-6 h-6 text-blue-500" />
        <span className="text-lg font-bold">Gauge</span>
      </div>
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map(item => {
          const Icon = item.icon;
          const active = pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                active
                  ? 'bg-blue-600/10 text-blue-400'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 text-xs text-slate-600 border-t border-slate-800">
        v0.1.0 · MVP
      </div>
    </aside>
  );
}
