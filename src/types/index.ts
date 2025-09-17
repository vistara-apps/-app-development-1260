export interface User {
  userId: string;
  email: string;
  subscriptionTier: 'Developer' | 'Team' | 'Enterprise';
  createdAt: Date;
  updatedAt: Date;
}

export interface MonitoredService {
  serviceId: string;
  userId: string;
  name: string;
  providerType: 'AWS' | 'Azure' | 'GCP';
  providerConfig: Record<string, any>;
  monitoringFrequency: number;
  lastScanAt: Date;
  status: 'healthy' | 'warning' | 'critical';
  metrics: {
    cpu: number;
    memory: number;
    disk: number;
    network: number;
  };
}

export interface Alert {
  alertId: string;
  serviceId: string;
  serviceName: string;
  timestamp: Date;
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  status: 'active' | 'acknowledged' | 'resolved';
  predictedRootCause: string;
  aiConfidence: number;
  remediation?: {
    steps: string[];
    automated: boolean;
  };
}

export interface ResourceInsight {
  insightId: string;
  serviceId: string;
  serviceName: string;
  resourceType: 'compute' | 'storage' | 'network' | 'database';
  resourceId: string;
  insightType: 'cost-optimization' | 'performance' | 'security' | 'scaling';
  title: string;
  description: string;
  recommendation: string;
  costImpact: number;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'implemented' | 'dismissed';
}