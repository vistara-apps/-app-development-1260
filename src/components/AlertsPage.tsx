import React, { useState } from 'react';
import { DashboardCard } from './DashboardCard';
import { DataTable } from './DataTable';
import { AlertNotification } from './AlertNotification';
import { 
  AlertTriangle, 
  Clock, 
  CheckCircle, 
  XCircle,
  Play,
  Eye
} from 'lucide-react';
import { Alert } from '../types';

interface AlertsPageProps {
  alerts: Alert[];
  setAlerts: React.Dispatch<React.SetStateAction<Alert[]>>;
}

export function AlertsPage({ alerts, setAlerts }: AlertsPageProps) {
  const [filter, setFilter] = useState('all');
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);

  const filteredAlerts = alerts.filter(alert => 
    filter === 'all' || alert.status === filter || alert.severity === filter
  );

  const handleAcknowledge = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.alertId === alertId 
        ? { ...alert, status: 'acknowledged' as const }
        : alert
    ));
  };

  const handleResolve = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.alertId === alertId 
        ? { ...alert, status: 'resolved' as const }
        : alert
    ));
  };

  const handleAutoRemediate = (alertId: string) => {
    const alert = alerts.find(a => a.alertId === alertId);
    if (alert?.remediation?.automated) {
      // Simulate auto-remediation
      setTimeout(() => {
        handleResolve(alertId);
      }, 2000);
    }
  };

  const severityStats = {
    critical: alerts.filter(a => a.severity === 'critical').length,
    high: alerts.filter(a => a.severity === 'high').length,
    medium: alerts.filter(a => a.severity === 'medium').length,
    low: alerts.filter(a => a.severity === 'low').length,
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-dark-text-primary">Predictive Alerts</h1>
          <p className="text-dark-text-secondary mt-1">
            AI-powered early warning system for your infrastructure
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-2">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-dark-surface border border-dark-border rounded-md px-3 py-2 text-dark-text-primary text-sm"
          >
            <option value="all">All Alerts</option>
            <option value="active">Active</option>
            <option value="acknowledged">Acknowledged</option>
            <option value="resolved">Resolved</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      {/* Alert Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-dark-text-secondary">Critical</p>
              <p className="text-2xl font-bold text-red-400">{severityStats.critical}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-400" />
          </div>
        </DashboardCard>

        <DashboardCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-dark-text-secondary">High</p>
              <p className="text-2xl font-bold text-orange-400">{severityStats.high}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-orange-400" />
          </div>
        </DashboardCard>

        <DashboardCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-dark-text-secondary">Medium</p>
              <p className="text-2xl font-bold text-yellow-400">{severityStats.medium}</p>
            </div>
            <Clock className="w-8 h-8 text-yellow-400" />
          </div>
        </DashboardCard>

        <DashboardCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-dark-text-secondary">Low</p>
              <p className="text-2xl font-bold text-blue-400">{severityStats.low}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-blue-400" />
          </div>
        </DashboardCard>
      </div>

      {/* Alerts Table */}
      <DashboardCard>
        <h3 className="text-lg font-semibold text-dark-text-primary mb-4">Active Alerts</h3>
        <DataTable
          headers={['Alert', 'Service', 'Severity', 'Status', 'AI Confidence', 'Actions']}
          data={filteredAlerts.map(alert => ({
            id: alert.alertId,
            cells: [
              <div key="alert">
                <p className="font-medium text-dark-text-primary">{alert.title}</p>
                <p className="text-xs text-dark-text-secondary">{alert.predictedRootCause}</p>
              </div>,
              alert.serviceName,
              <span 
                key="severity"
                className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  alert.severity === 'critical' ? 'bg-red-900/20 text-red-400' :
                  alert.severity === 'high' ? 'bg-orange-900/20 text-orange-400' :
                  alert.severity === 'medium' ? 'bg-yellow-900/20 text-yellow-400' :
                  'bg-blue-900/20 text-blue-400'
                }`}
              >
                {alert.severity}
              </span>,
              <span 
                key="status"
                className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  alert.status === 'active' ? 'bg-red-900/20 text-red-400' :
                  alert.status === 'acknowledged' ? 'bg-yellow-900/20 text-yellow-400' :
                  'bg-green-900/20 text-green-400'
                }`}
              >
                {alert.status}
              </span>,
              `${Math.round(alert.aiConfidence * 100)}%`,
              <div key="actions" className="flex space-x-2">
                <button
                  onClick={() => setSelectedAlert(alert)}
                  className="p-1 text-blue-400 hover:text-blue-300 transition-colors"
                  title="View Details"
                >
                  <Eye className="w-4 h-4" />
                </button>
                {alert.status === 'active' && (
                  <button
                    onClick={() => handleAcknowledge(alert.alertId)}
                    className="p-1 text-yellow-400 hover:text-yellow-300 transition-colors"
                    title="Acknowledge"
                  >
                    <Clock className="w-4 h-4" />
                  </button>
                )}
                {alert.remediation?.automated && alert.status !== 'resolved' && (
                  <button
                    onClick={() => handleAutoRemediate(alert.alertId)}
                    className="p-1 text-green-400 hover:text-green-300 transition-colors"
                    title="Auto Remediate"
                  >
                    <Play className="w-4 h-4" />
                  </button>
                )}
                {alert.status !== 'resolved' && (
                  <button
                    onClick={() => handleResolve(alert.alertId)}
                    className="p-1 text-green-400 hover:text-green-300 transition-colors"
                    title="Resolve"
                  >
                    <CheckCircle className="w-4 h-4" />
                  </button>
                )}
              </div>
            ]
          }))}
        />
      </DashboardCard>

      {/* Alert Detail Modal */}
      {selectedAlert && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-dark-surface rounded-lg p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-dark-text-primary">Alert Details</h3>
              <button
                onClick={() => setSelectedAlert(null)}
                className="text-dark-text-secondary hover:text-dark-text-primary"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-dark-text-primary">{selectedAlert.title}</h4>
                <p className="text-dark-text-secondary text-sm mt-1">{selectedAlert.description}</p>
              </div>
              
              <div>
                <h4 className="font-medium text-dark-text-primary mb-2">Predicted Root Cause</h4>
                <p className="text-dark-text-secondary text-sm">{selectedAlert.predictedRootCause}</p>
                <p className="text-xs text-dark-text-secondary mt-1">
                  AI Confidence: {Math.round(selectedAlert.aiConfidence * 100)}%
                </p>
              </div>

              {selectedAlert.remediation && (
                <div>
                  <h4 className="font-medium text-dark-text-primary mb-2">Remediation Steps</h4>
                  <ol className="list-decimal list-inside space-y-1 text-sm text-dark-text-secondary">
                    {selectedAlert.remediation.steps.map((step, index) => (
                      <li key={index}>{step}</li>
                    ))}
                  </ol>
                  {selectedAlert.remediation.automated && (
                    <p className="text-xs text-green-400 mt-2">
                      ✓ This remediation can be automated
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}