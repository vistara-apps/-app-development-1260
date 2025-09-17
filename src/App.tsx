import React, { useState, useEffect } from 'react';
import { AppShell } from './components/AppShell';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { AlertsPage } from './components/AlertsPage';
import { InsightsPage } from './components/InsightsPage';
import { ServicesPage } from './components/ServicesPage';
import { SettingsPage } from './components/SettingsPage';
import { mockDataService } from './services/mockDataService';
import { Alert, ResourceInsight, MonitoredService } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [insights, setInsights] = useState<ResourceInsight[]>([]);
  const [services, setServices] = useState<MonitoredService[]>([]);

  useEffect(() => {
    // Initialize mock data
    setAlerts(mockDataService.getAlerts());
    setInsights(mockDataService.getInsights());
    setServices(mockDataService.getServices());

    // Simulate real-time updates
    const interval = setInterval(() => {
      const newAlert = mockDataService.generateRandomAlert();
      if (Math.random() > 0.7) { // 30% chance of new alert
        setAlerts(prev => [newAlert, ...prev.slice(0, 9)]);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard alerts={alerts} insights={insights} services={services} />;
      case 'alerts':
        return <AlertsPage alerts={alerts} setAlerts={setAlerts} />;
      case 'insights':
        return <InsightsPage insights={insights} />;
      case 'services':
        return <ServicesPage services={services} setServices={setServices} />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <Dashboard alerts={alerts} insights={insights} services={services} />;
    }
  };

  return (
    <AppShell>
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="flex-1 overflow-y-auto">
        {renderCurrentPage()}
      </main>
    </AppShell>
  );
}