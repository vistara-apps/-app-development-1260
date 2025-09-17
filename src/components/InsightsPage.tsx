import React, { useState } from 'react';
import { DashboardCard } from './DashboardCard';
import { DataTable } from './DataTable';
import { 
  Lightbulb, 
  DollarSign, 
  TrendingUp, 
  Server,
  CheckCircle,
  XCircle,
  Eye
} from 'lucide-react';
import { ResourceInsight } from '../types';

interface InsightsPageProps {
  insights: ResourceInsight[];
}

export function InsightsPage({ insights }: InsightsPageProps) {
  const [filter, setFilter] = useState('all');
  const [selectedInsight, setSelectedInsight] = useState<ResourceInsight | null>(null);

  const filteredInsights = insights.filter(insight => 
    filter === 'all' || insight.insightType === filter || insight.priority === filter
  );

  const totalSavings = insights
    .filter(i => i.status === 'implemented')
    .reduce((sum, insight) => sum + insight.costImpact, 0);

  const potentialSavings = insights
    .filter(i => i.status === 'pending')
    .reduce((sum, insight) => sum + insight.costImpact, 0);

  const insightStats = {
    'cost-optimization': insights.filter(i => i.insightType === 'cost-optimization').length,
    'performance': insights.filter(i => i.insightType === 'performance').length,
    'security': insights.filter(i => i.insightType === 'security').length,
    'scaling': insights.filter(i => i.insightType === 'scaling').length,
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-dark-text-primary">Resource Insights</h1>
          <p className="text-dark-text-secondary mt-1">
            AI-driven recommendations for optimization and cost savings
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-2">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-dark-surface border border-dark-border rounded-md px-3 py-2 text-dark-text-primary text-sm"
          >
            <option value="all">All Insights</option>
            <option value="cost-optimization">Cost Optimization</option>
            <option value="performance">Performance</option>
            <option value="security">Security</option>
            <option value="scaling">Scaling</option>
            <option value="high">High Priority</option>
          </select>
        </div>
      </div>

      {/* Savings Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-dark-text-secondary">Total Savings</p>
              <p className="text-2xl font-bold text-green-400">${totalSavings.toLocaleString()}</p>
            </div>
            <DollarSign className="w-8 h-8 text-green-400" />
          </div>
        </DashboardCard>

        <DashboardCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-dark-text-secondary">Potential Savings</p>
              <p className="text-2xl font-bold text-blue-400">${potentialSavings.toLocaleString()}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-blue-400" />
          </div>
        </DashboardCard>

        <DashboardCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-dark-text-secondary">Cost Insights</p>
              <p className="text-2xl font-bold text-yellow-400">{insightStats['cost-optimization']}</p>
            </div>
            <Lightbulb className="w-8 h-8 text-yellow-400" />
          </div>
        </DashboardCard>

        <DashboardCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-dark-text-secondary">Performance</p>
              <p className="text-2xl font-bold text-purple-400">{insightStats.performance}</p>
            </div>
            <Server className="w-8 h-8 text-purple-400" />
          </div>
        </DashboardCard>
      </div>

      {/* Insights Table */}
      <DashboardCard>
        <h3 className="text-lg font-semibold text-dark-text-primary mb-4">Optimization Recommendations</h3>
        <DataTable
          headers={['Insight', 'Service', 'Type', 'Priority', 'Cost Impact', 'Status', 'Actions']}
          data={filteredInsights.map(insight => ({
            id: insight.insightId,
            cells: [
              <div key="insight">
                <p className="font-medium text-dark-text-primary">{insight.title}</p>
                <p className="text-xs text-dark-text-secondary">{insight.description}</p>
              </div>,
              insight.serviceName,
              <span 
                key="type"
                className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  insight.insightType === 'cost-optimization' ? 'bg-green-900/20 text-green-400' :
                  insight.insightType === 'performance' ? 'bg-blue-900/20 text-blue-400' :
                  insight.insightType === 'security' ? 'bg-red-900/20 text-red-400' :
                  'bg-purple-900/20 text-purple-400'
                }`}
              >
                {insight.insightType.replace('-', ' ')}
              </span>,
              <span 
                key="priority"
                className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  insight.priority === 'high' ? 'bg-red-900/20 text-red-400' :
                  insight.priority === 'medium' ? 'bg-yellow-900/20 text-yellow-400' :
                  'bg-blue-900/20 text-blue-400'
                }`}
              >
                {insight.priority}
              </span>,
              insight.costImpact > 0 ? `+$${insight.costImpact.toLocaleString()}` : '-',
              <span 
                key="status"
                className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  insight.status === 'pending' ? 'bg-yellow-900/20 text-yellow-400' :
                  insight.status === 'implemented' ? 'bg-green-900/20 text-green-400' :
                  'bg-gray-900/20 text-gray-400'
                }`}
              >
                {insight.status}
              </span>,
              <div key="actions" className="flex space-x-2">
                <button
                  onClick={() => setSelectedInsight(insight)}
                  className="p-1 text-blue-400 hover:text-blue-300 transition-colors"
                  title="View Details"
                >
                  <Eye className="w-4 h-4" />
                </button>
                {insight.status === 'pending' && (
                  <button
                    className="p-1 text-green-400 hover:text-green-300 transition-colors"
                    title="Implement"
                  >
                    <CheckCircle className="w-4 h-4" />
                  </button>
                )}
              </div>
            ]
          }))}
        />
      </DashboardCard>

      {/* Insight Detail Modal */}
      {selectedInsight && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-dark-surface rounded-lg p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-dark-text-primary">Insight Details</h3>
              <button
                onClick={() => setSelectedInsight(null)}
                className="text-dark-text-secondary hover:text-dark-text-primary"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-dark-text-primary">{selectedInsight.title}</h4>
                <p className="text-dark-text-secondary text-sm mt-1">{selectedInsight.description}</p>
              </div>
              
              <div>
                <h4 className="font-medium text-dark-text-primary mb-2">Recommendation</h4>
                <p className="text-dark-text-secondary text-sm">{selectedInsight.recommendation}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-dark-text-primary mb-1">Resource Type</h4>
                  <p className="text-dark-text-secondary text-sm capitalize">{selectedInsight.resourceType}</p>
                </div>
                <div>
                  <h4 className="font-medium text-dark-text-primary mb-1">Priority</h4>
                  <p className="text-dark-text-secondary text-sm capitalize">{selectedInsight.priority}</p>
                </div>
                <div>
                  <h4 className="font-medium text-dark-text-primary mb-1">Cost Impact</h4>
                  <p className="text-green-400 text-sm font-medium">
                    {selectedInsight.costImpact > 0 ? `+$${selectedInsight.costImpact.toLocaleString()}` : 'No direct cost impact'}
                  </p>
                </div>
                <div>
                  <h4 className="font-medium text-dark-text-primary mb-1">Status</h4>
                  <p className="text-dark-text-secondary text-sm capitalize">{selectedInsight.status}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}