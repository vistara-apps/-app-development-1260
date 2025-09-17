import React from 'react';
import { DashboardCard } from './DashboardCard';
import { DataTable } from './DataTable';
import { AlertNotification } from './AlertNotification';
import { MetricsChart } from './MetricsChart';
import { 
  AlertTriangle, 
  Shield, 
  TrendingUp, 
  Server,
  Activity,
  DollarSign,
  Clock,
  CheckCircle
} from 'lucide-react';
import { Alert, ResourceInsight, MonitoredService } from '../types';

interface DashboardProps {
  alerts: Alert[];
  insights: ResourceInsight[];
  services: MonitoredService[];
}

export function Dashboard({ alerts, insights, services }: DashboardProps) {
  const criticalAlerts = alerts.filter(a => a.severity === 'critical').length;
  const activeServices = services.filter(s => s.status === 'healthy').length;
  const totalCostSavings = insights.reduce((sum, insight) => sum + insight.costImpact, 0);
  const recentAlerts = alerts.slice(0, 5);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-dark-text-primary">Dashboard</h1>
          <p className="text-dark-text-secondary mt-1">
            AI-powered insights for your cloud infrastructure
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-900/20 text-green-400">
            <CheckCircle className="w-4 h-4 mr-2" />
            All Systems Operational
          </span>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard variant="withIcon">
          <div className="flex items-center space-x-4 w-full">
            <div className="p-3 bg-red-900/20 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-dark-text-secondary">Critical Alerts</p>
              <p className="text-2xl font-bold text-dark-text-primary">{criticalAlerts}</p>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard variant="withIcon">
          <div className="flex items-center space-x-4 w-full">
            <div className="p-3 bg-green-900/20 rounded-lg">
              <Shield className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-dark-text-secondary">Healthy Services</p>
              <p className="text-2xl font-bold text-dark-text-primary">{activeServices}/{services.length}</p>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard variant="withIcon">
          <div className="flex items-center space-x-4 w-full">
            <div className="p-3 bg-blue-900/20 rounded-lg">
              <DollarSign className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-dark-text-secondary">Cost Savings</p>
              <p className="text-2xl font-bold text-dark-text-primary">${totalCostSavings.toLocaleString()}</p>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard variant="withIcon">
          <div className="flex items-center space-x-4 w-full">
            <div className="p-3 bg-purple-900/20 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-dark-text-secondary">Uptime</p>
              <p className="text-2xl font-bold text-dark-text-primary">99.98%</p>
            </div>
          </div>
        </DashboardCard>
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardCard>
          <h3 className="text-lg font-semibold text-dark-text-primary mb-4">System Performance</h3>
          <MetricsChart />
        </DashboardCard>

        <DashboardCard>
          <h3 className="text-lg font-semibold text-dark-text-primary mb-4">Recent Alerts</h3>
          <div className="space-y-3">
            {recentAlerts.length > 0 ? (
              recentAlerts.map((alert) => (
                <AlertNotification
                  key={alert.alertId}
                  variant={alert.severity === 'critical' ? 'danger' : alert.severity === 'high' ? 'warning' : 'info'}
                  title={alert.title}
                  description={alert.description}
                  timestamp={alert.timestamp}
                />
              ))
            ) : (
              <p className="text-dark-text-secondary text-center py-4">No recent alerts</p>
            )}
          </div>
        </DashboardCard>
      </div>

      {/* Services Overview */}
      <DashboardCard>
        <h3 className="text-lg font-semibold text-dark-text-primary mb-4">Monitored Services</h3>
        <DataTable
          headers={['Service', 'Provider', 'Status', 'CPU', 'Memory', 'Last Scan']}
          data={services.slice(0, 10).map(service => ({
            id: service.serviceId,
            cells: [
              service.name,
              service.providerType,
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                service.status === 'healthy' ? 'bg-green-900/20 text-green-400' :
                service.status === 'warning' ? 'bg-yellow-900/20 text-yellow-400' :
                'bg-red-900/20 text-red-400'
              }`}>
                {service.status}
              </span>,
              `${service.metrics.cpu}%`,
              `${service.metrics.memory}%`,
              new Date(service.lastScanAt).toLocaleString()
            ]
          }))}
        />
      </DashboardCard>
    </div>
  );
}