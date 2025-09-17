import React, { useState } from 'react';
import { DashboardCard } from './DashboardCard';
import { DataTable } from './DataTable';
import { 
  Server, 
  Plus, 
  Settings, 
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock
} from 'lucide-react';
import { MonitoredService } from '../types';

interface ServicesPageProps {
  services: MonitoredService[];
  setServices: React.Dispatch<React.SetStateAction<MonitoredService[]>>;
}

export function ServicesPage({ services, setServices }: ServicesPageProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newService, setNewService] = useState({
    name: '',
    providerType: 'AWS' as const,
    region: '',
    frequency: 300
  });

  const healthyServices = services.filter(s => s.status === 'healthy').length;
  const warningServices = services.filter(s => s.status === 'warning').length;
  const criticalServices = services.filter(s => s.status === 'critical').length;

  const handleAddService = () => {
    const service: MonitoredService = {
      serviceId: `service-${Date.now()}`,
      userId: 'user-1',
      name: newService.name,
      providerType: newService.providerType,
      providerConfig: { region: newService.region },
      monitoringFrequency: newService.frequency,
      lastScanAt: new Date(),
      status: 'healthy',
      metrics: {
        cpu: Math.floor(Math.random() * 100),
        memory: Math.floor(Math.random() * 100),
        disk: Math.floor(Math.random() * 100),
        network: Math.floor(Math.random() * 100),
      }
    };

    setServices(prev => [...prev, service]);
    setNewService({ name: '', providerType: 'AWS', region: '', frequency: 300 });
    setShowAddModal(false);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-dark-text-primary">Monitored Services</h1>
          <p className="text-dark-text-secondary mt-1">
            Manage and monitor your cloud infrastructure services
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Service
        </button>
      </div>

      {/* Service Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-dark-text-secondary">Total Services</p>
              <p className="text-2xl font-bold text-dark-text-primary">{services.length}</p>
            </div>
            <Server className="w-8 h-8 text-blue-400" />
          </div>
        </DashboardCard>

        <DashboardCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-dark-text-secondary">Healthy</p>
              <p className="text-2xl font-bold text-green-400">{healthyServices}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-400" />
          </div>
        </DashboardCard>

        <DashboardCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-dark-text-secondary">Warning</p>
              <p className="text-2xl font-bold text-yellow-400">{warningServices}</p>
            </div>
            <Clock className="w-8 h-8 text-yellow-400" />
          </div>
        </DashboardCard>

        <DashboardCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-dark-text-secondary">Critical</p>
              <p className="text-2xl font-bold text-red-400">{criticalServices}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-400" />
          </div>
        </DashboardCard>
      </div>

      {/* Services Table */}
      <DashboardCard>
        <h3 className="text-lg font-semibold text-dark-text-primary mb-4">All Services</h3>
        <DataTable
          headers={['Service', 'Provider', 'Status', 'CPU', 'Memory', 'Disk', 'Network', 'Last Scan', 'Actions']}
          data={services.map(service => ({
            id: service.serviceId,
            cells: [
              <div key="service" className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${
                  service.status === 'healthy' ? 'bg-green-400' :
                  service.status === 'warning' ? 'bg-yellow-400' :
                  'bg-red-400'
                }`} />
                <span className="font-medium text-dark-text-primary">{service.name}</span>
              </div>,
              <div key="provider" className="flex items-center space-x-2">
                <span className="text-dark-text-primary">{service.providerType}</span>
                <span className="text-xs text-dark-text-secondary">
                  {service.providerConfig.region || 'Global'}
                </span>
              </div>,
              <span 
                key="status"
                className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  service.status === 'healthy' ? 'bg-green-900/20 text-green-400' :
                  service.status === 'warning' ? 'bg-yellow-900/20 text-yellow-400' :
                  'bg-red-900/20 text-red-400'
                }`}
              >
                {service.status}
              </span>,
              <div key="cpu" className="flex items-center space-x-2">
                <span className="text-dark-text-primary">{service.metrics.cpu}%</span>
                <div className="w-12 h-2 bg-dark-border rounded-full">
                  <div 
                    className={`h-full rounded-full ${
                      service.metrics.cpu > 80 ? 'bg-red-400' :
                      service.metrics.cpu > 60 ? 'bg-yellow-400' :
                      'bg-green-400'
                    }`}
                    style={{ width: `${service.metrics.cpu}%` }}
                  />
                </div>
              </div>,
              <div key="memory" className="flex items-center space-x-2">
                <span className="text-dark-text-primary">{service.metrics.memory}%</span>
                <div className="w-12 h-2 bg-dark-border rounded-full">
                  <div 
                    className={`h-full rounded-full ${
                      service.metrics.memory > 80 ? 'bg-red-400' :
                      service.metrics.memory > 60 ? 'bg-yellow-400' :
                      'bg-green-400'
                    }`}
                    style={{ width: `${service.metrics.memory}%` }}
                  />
                </div>
              </div>,
              <div key="disk" className="flex items-center space-x-2">
                <span className="text-dark-text-primary">{service.metrics.disk}%</span>
                <div className="w-12 h-2 bg-dark-border rounded-full">
                  <div 
                    className={`h-full rounded-full ${
                      service.metrics.disk > 80 ? 'bg-red-400' :
                      service.metrics.disk > 60 ? 'bg-yellow-400' :
                      'bg-green-400'
                    }`}
                    style={{ width: `${service.metrics.disk}%` }}
                  />
                </div>
              </div>,
              `${service.metrics.network}%`,
              new Date(service.lastScanAt).toLocaleString(),
              <div key="actions" className="flex space-x-2">
                <button
                  className="p-1 text-blue-400 hover:text-blue-300 transition-colors"
                  title="Configure"
                >
                  <Settings className="w-4 h-4" />
                </button>
                <button
                  className="p-1 text-green-400 hover:text-green-300 transition-colors"
                  title="View Metrics"
                >
                  <Activity className="w-4 h-4" />
                </button>
              </div>
            ]
          }))}
        />
      </DashboardCard>

      {/* Add Service Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-dark-surface rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold text-dark-text-primary mb-4">Add New Service</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-dark-text-primary mb-2">
                  Service Name
                </label>
                <input
                  type="text"
                  value={newService.name}
                  onChange={(e) => setNewService(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-dark-bg border border-dark-border rounded-md px-3 py-2 text-dark-text-primary"
                  placeholder="Enter service name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-text-primary mb-2">
                  Cloud Provider
                </label>
                <select
                  value={newService.providerType}
                  onChange={(e) => setNewService(prev => ({ ...prev, providerType: e.target.value as any }))}
                  className="w-full bg-dark-bg border border-dark-border rounded-md px-3 py-2 text-dark-text-primary"
                >
                  <option value="AWS">Amazon Web Services</option>
                  <option value="Azure">Microsoft Azure</option>
                  <option value="GCP">Google Cloud Platform</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-text-primary mb-2">
                  Region
                </label>
                <input
                  type="text"
                  value={newService.region}
                  onChange={(e) => setNewService(prev => ({ ...prev, region: e.target.value }))}
                  className="w-full bg-dark-bg border border-dark-border rounded-md px-3 py-2 text-dark-text-primary"
                  placeholder="e.g., us-east-1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-text-primary mb-2">
                  Monitoring Frequency (seconds)
                </label>
                <select
                  value={newService.frequency}
                  onChange={(e) => setNewService(prev => ({ ...prev, frequency: Number(e.target.value) }))}
                  className="w-full bg-dark-bg border border-dark-border rounded-md px-3 py-2 text-dark-text-primary"
                >
                  <option value={60}>Every minute</option>
                  <option value={300}>Every 5 minutes</option>
                  <option value={900}>Every 15 minutes</option>
                  <option value={3600}>Every hour</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 text-dark-text-secondary hover:text-dark-text-primary transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddService}
                disabled={!newService.name}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Add Service
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}