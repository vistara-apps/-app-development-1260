import React from 'react';
import { 
  LayoutDashboard, 
  AlertTriangle, 
  Lightbulb, 
  Server, 
  Settings,
  Shield,
  Activity,
  TrendingUp
} from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

const navigation = [
  { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
  { id: 'alerts', name: 'Alerts', icon: AlertTriangle },
  { id: 'insights', name: 'Insights', icon: Lightbulb },
  { id: 'services', name: 'Services', icon: Server },
  { id: 'settings', name: 'Settings', icon: Settings },
];

const stats = [
  { label: 'Services Monitored', value: '42', icon: Server },
  { label: 'Uptime', value: '99.98%', icon: Activity },
  { label: 'Cost Saved', value: '$12.4K', icon: TrendingUp },
];

export function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  return (
    <div className="sidebar">
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-dark-text-primary">Proactive Insight</h1>
            <p className="text-xs text-dark-text-secondary">360 Monitoring</p>
          </div>
        </div>

        <nav className="space-y-2 mb-8">
          {navigation.map((item) => (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-left transition-colors ${
                currentPage === item.id
                  ? 'bg-blue-600 text-white'
                  : 'text-dark-text-secondary hover:bg-dark-border hover:text-dark-text-primary'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="space-y-4">
          <h3 className="text-sm font-medium text-dark-text-secondary uppercase tracking-wide">Quick Stats</h3>
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <stat.icon className="w-4 h-4 text-dark-text-secondary" />
                <span className="text-xs text-dark-text-secondary">{stat.label}</span>
              </div>
              <span className="text-sm font-semibold text-dark-text-primary">{stat.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}