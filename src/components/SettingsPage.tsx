import React, { useState } from 'react';
import { DashboardCard } from './DashboardCard';
import { 
  User, 
  Bell, 
  Shield, 
  CreditCard,
  Key,
  Mail,
  Smartphone,
  Globe,
  Save
} from 'lucide-react';

export function SettingsPage() {
  const [settings, setSettings] = useState({
    profile: {
      name: 'John Doe',
      email: 'john@company.com',
      timezone: 'UTC-5',
      subscription: 'Team'
    },
    notifications: {
      email: true,
      sms: false,
      slack: true,
      critical: true,
      high: true,
      medium: false,
      low: false
    },
    security: {
      twoFactor: true,
      apiKeys: 3,
      sessionTimeout: 24
    }
  });

  const handleSave = () => {
    // Simulate saving settings
    console.log('Settings saved:', settings);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-dark-text-primary">Settings</h1>
          <p className="text-dark-text-secondary mt-1">
            Manage your account preferences and security settings
          </p>
        </div>
        <button
          onClick={handleSave}
          className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Settings */}
        <DashboardCard>
          <div className="flex items-center space-x-3 mb-4">
            <User className="w-5 h-5 text-blue-400" />
            <h3 className="text-lg font-semibold text-dark-text-primary">Profile</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={settings.profile.name}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  profile: { ...prev.profile, name: e.target.value }
                }))}
                className="w-full bg-dark-bg border border-dark-border rounded-md px-3 py-2 text-dark-text-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={settings.profile.email}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  profile: { ...prev.profile, email: e.target.value }
                }))}
                className="w-full bg-dark-bg border border-dark-border rounded-md px-3 py-2 text-dark-text-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-2">
                Timezone
              </label>
              <select
                value={settings.profile.timezone}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  profile: { ...prev.profile, timezone: e.target.value }
                }))}
                className="w-full bg-dark-bg border border-dark-border rounded-md px-3 py-2 text-dark-text-primary"
              >
                <option value="UTC-8">Pacific Time (UTC-8)</option>
                <option value="UTC-7">Mountain Time (UTC-7)</option>
                <option value="UTC-6">Central Time (UTC-6)</option>
                <option value="UTC-5">Eastern Time (UTC-5)</option>
                <option value="UTC+0">UTC</option>
              </select>
            </div>
          </div>
        </DashboardCard>

        {/* Subscription */}
        <DashboardCard>
          <div className="flex items-center space-x-3 mb-4">
            <CreditCard className="w-5 h-5 text-green-400" />
            <h3 className="text-lg font-semibold text-dark-text-primary">Subscription</h3>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-dark-border rounded-lg">
              <div>
                <h4 className="font-medium text-dark-text-primary">Current Plan</h4>
                <p className="text-sm text-dark-text-secondary">Team Plan - $199/month</p>
              </div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-900/20 text-green-400">
                Active
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-dark-text-secondary">Monitored Services</span>
                <span className="text-dark-text-primary">42 / 100</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-dark-text-secondary">API Calls</span>
                <span className="text-dark-text-primary">156K / 500K</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-dark-text-secondary">Next Billing</span>
                <span className="text-dark-text-primary">Dec 15, 2024</span>
              </div>
            </div>

            <button className="w-full px-4 py-2 border border-blue-600 text-blue-400 rounded-md hover:bg-blue-600 hover:text-white transition-colors">
              Upgrade Plan
            </button>
          </div>
        </DashboardCard>

        {/* Notification Settings */}
        <DashboardCard>
          <div className="flex items-center space-x-3 mb-4">
            <Bell className="w-5 h-5 text-yellow-400" />
            <h3 className="text-lg font-semibold text-dark-text-primary">Notifications</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-dark-text-primary mb-3">Channels</h4>
              <div className="space-y-3">
                {[
                  { key: 'email', label: 'Email', icon: Mail },
                  { key: 'sms', label: 'SMS', icon: Smartphone },
                  { key: 'slack', label: 'Slack', icon: Globe }
                ].map(({ key, label, icon: Icon }) => (
                  <div key={key} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Icon className="w-4 h-4 text-dark-text-secondary" />
                      <span className="text-dark-text-primary">{label}</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.notifications[key as keyof typeof settings.notifications]}
                        onChange={(e) => setSettings(prev => ({
                          ...prev,
                          notifications: { ...prev.notifications, [key]: e.target.checked }
                        }))}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-dark-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-medium text-dark-text-primary mb-3">Alert Severity</h4>
              <div className="space-y-3">
                {[
                  { key: 'critical', label: 'Critical', color: 'text-red-400' },
                  { key: 'high', label: 'High', color: 'text-orange-400' },
                  { key: 'medium', label: 'Medium', color: 'text-yellow-400' },
                  { key: 'low', label: 'Low', color: 'text-blue-400' }
                ].map(({ key, label, color }) => (
                  <div key={key} className="flex items-center justify-between">
                    <span className={`text-dark-text-primary ${color}`}>{label}</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.notifications[key as keyof typeof settings.notifications]}
                        onChange={(e) => setSettings(prev => ({
                          ...prev,
                          notifications: { ...prev.notifications, [key]: e.target.checked }
                        }))}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-dark-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </DashboardCard>

        {/* Security Settings */}
        <DashboardCard>
          <div className="flex items-center space-x-3 mb-4">
            <Shield className="w-5 h-5 text-red-400" />
            <h3 className="text-lg font-semibold text-dark-text-primary">Security</h3>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-dark-text-primary">Two-Factor Authentication</h4>
                <p className="text-sm text-dark-text-secondary">Add extra security to your account</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.security.twoFactor}
                  onChange={(e) => setSettings(prev => ({
                    ...prev,
                    security: { ...prev.security, twoFactor: e.target.checked }
                  }))}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-dark-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Key className="w-4 h-4 text-dark-text-secondary" />
                <div>
                  <h4 className="font-medium text-dark-text-primary">API Keys</h4>
                  <p className="text-sm text-dark-text-secondary">{settings.security.apiKeys} active keys</p>
                </div>
              </div>
              <button className="text-blue-400 hover:text-blue-300 text-sm transition-colors">
                Manage
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-2">
                Session Timeout (hours)
              </label>
              <select
                value={settings.security.sessionTimeout}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  security: { ...prev.security, sessionTimeout: Number(e.target.value) }
                }))}
                className="w-full bg-dark-bg border border-dark-border rounded-md px-3 py-2 text-dark-text-primary"
              >
                <option value={1}>1 hour</option>
                <option value={8}>8 hours</option>
                <option value={24}>24 hours</option>
                <option value={168}>1 week</option>
              </select>
            </div>
          </div>
        </DashboardCard>
      </div>
    </div>
  );
}