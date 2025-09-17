import { Alert, ResourceInsight, MonitoredService } from '../types';

class MockDataService {
  private generateRandomId(): string {
    return Math.random().toString(36).substring(2, 15);
  }

  generateRandomAlert(): Alert {
    const services = ['Web Server', 'Database', 'API Gateway', 'Cache Service', 'Load Balancer'];
    const severities: Alert['severity'][] = ['low', 'medium', 'high', 'critical'];
    const causes = [
      'High memory usage detected',
      'CPU threshold exceeded',
      'Disk space running low',
      'Network latency increased',
      'Error rate spike detected',
      'Connection pool exhausted'
    ];

    const severity = severities[Math.floor(Math.random() * severities.length)];
    const serviceName = services[Math.floor(Math.random() * services.length)];
    const cause = causes[Math.floor(Math.random() * causes.length)];

    return {
      alertId: this.generateRandomId(),
      serviceId: this.generateRandomId(),
      serviceName,
      timestamp: new Date(),
      severity,
      title: `${severity.charAt(0).toUpperCase() + severity.slice(1)} Alert: ${serviceName}`,
      description: cause,
      status: 'active',
      predictedRootCause: cause,
      aiConfidence: 0.7 + Math.random() * 0.3,
      remediation: Math.random() > 0.5 ? {
        steps: [
          'Scale up instance to handle increased load',
          'Clear cache to free up memory',
          'Restart affected services',
          'Monitor metrics for next 30 minutes'
        ],
        automated: Math.random() > 0.5
      } : undefined
    };
  }

  getAlerts(): Alert[] {
    const alerts: Alert[] = [];
    for (let i = 0; i < 15; i++) {
      alerts.push(this.generateRandomAlert());
    }
    return alerts;
  }

  getInsights(): ResourceInsight[] {
    const insights: ResourceInsight[] = [
      {
        insightId: this.generateRandomId(),
        serviceId: 'service-1',
        serviceName: 'Web Server Cluster',
        resourceType: 'compute',
        resourceId: 'i-1234567890abcdef0',
        insightType: 'cost-optimization',
        title: 'Underutilized EC2 Instance',
        description: 'Instance consistently running at <20% CPU utilization',
        recommendation: 'Consider downsizing from m5.large to m5.medium to save ~$500/month',
        costImpact: 500,
        priority: 'high',
        status: 'pending'
      },
      {
        insightId: this.generateRandomId(),
        serviceId: 'service-2',
        serviceName: 'Database',
        resourceType: 'database',
        resourceId: 'db-cluster-1',
        insightType: 'performance',
        title: 'High Connection Count',
        description: 'Database approaching maximum connection limit',
        recommendation: 'Implement connection pooling or increase max_connections parameter',
        costImpact: 0,
        priority: 'medium',
        status: 'pending'
      },
      {
        insightId: this.generateRandomId(),
        serviceId: 'service-3',
        serviceName: 'Storage',
        resourceType: 'storage',
        resourceId: 'vol-1234567890abcdef0',
        insightType: 'cost-optimization',
        title: 'Unused EBS Volume',
        description: 'Volume not attached to any instance for >30 days',
        recommendation: 'Delete unused volume to save $120/month',
        costImpact: 120,
        priority: 'low',
        status: 'pending'
      },
      {
        insightId: this.generateRandomId(),
        serviceId: 'service-4',
        serviceName: 'API Gateway',
        resourceType: 'network',
        resourceId: 'api-gw-1',
        insightType: 'scaling',
        title: 'Traffic Pattern Analysis',
        description: 'API usage shows 3x spike during peak hours',
        recommendation: 'Enable auto-scaling or implement request throttling',
        costImpact: 0,
        priority: 'medium',
        status: 'pending'
      },
      {
        insightId: this.generateRandomId(),
        serviceId: 'service-5',
        serviceName: 'Cache Layer',
        resourceType: 'compute',
        resourceId: 'cache-cluster-1',
        insightType: 'cost-optimization',
        title: 'Right-size Cache Cluster',
        description: 'Memory utilization consistently <40%',
        recommendation: 'Reduce cluster size from 3 to 2 nodes',
        costImpact: 800,
        priority: 'high',
        status: 'implemented'
      }
    ];

    return insights;
  }

  getServices(): MonitoredService[] {
    const providers: MonitoredService['providerType'][] = ['AWS', 'Azure', 'GCP'];
    const statuses: MonitoredService['status'][] = ['healthy', 'warning', 'critical'];
    
    const services: MonitoredService[] = [
      {
        serviceId: 'service-1',
        userId: 'user-1',
        name: 'Production Web Server',
        providerType: 'AWS',
        providerConfig: { region: 'us-east-1' },
        monitoringFrequency: 300,
        lastScanAt: new Date(Date.now() - 300000),
        status: 'healthy',
        metrics: { cpu: 45, memory: 62, disk: 30, network: 25 }
      },
      {
        serviceId: 'service-2',
        userId: 'user-1',
        name: 'Primary Database',
        providerType: 'AWS',
        providerConfig: { region: 'us-east-1' },
        monitoringFrequency: 300,
        lastScanAt: new Date(Date.now() - 150000),
        status: 'warning',
        metrics: { cpu: 78, memory: 85, disk: 45, network: 60 }
      },
      {
        serviceId: 'service-3',
        userId: 'user-1',
        name: 'API Gateway',
        providerType: 'Azure',
        providerConfig: { region: 'East US' },
        monitoringFrequency: 300,
        lastScanAt: new Date(Date.now() - 450000),
        status: 'healthy',
        metrics: { cpu: 35, memory: 55, disk: 20, network: 40 }
      },
      {
        serviceId: 'service-4',
        userId: 'user-1',
        name: 'Cache Cluster',
        providerType: 'GCP',
        providerConfig: { region: 'us-central1' },
        monitoringFrequency: 300,
        lastScanAt: new Date(Date.now() - 600000),
        status: 'healthy',
        metrics: { cpu: 25, memory: 40, disk: 15, network: 30 }
      },
      {
        serviceId: 'service-5',
        userId: 'user-1',
        name: 'Load Balancer',
        providerType: 'AWS',
        providerConfig: { region: 'us-west-2' },
        monitoringFrequency: 300,
        lastScanAt: new Date(Date.now() - 200000),
        status: 'critical',
        metrics: { cpu: 95, memory: 92, disk: 70, network: 85 }
      }
    ];

    // Generate additional random services
    for (let i = 6; i <= 20; i++) {
      const provider = providers[Math.floor(Math.random() * providers.length)];
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      
      services.push({
        serviceId: `service-${i}`,
        userId: 'user-1',
        name: `Service ${i}`,
        providerType: provider,
        providerConfig: { region: 'us-east-1' },
        monitoringFrequency: 300,
        lastScanAt: new Date(Date.now() - Math.random() * 3600000),
        status,
        metrics: {
          cpu: Math.floor(Math.random() * 100),
          memory: Math.floor(Math.random() * 100),
          disk: Math.floor(Math.random() * 100),
          network: Math.floor(Math.random() * 100)
        }
      });
    }

    return services;
  }
}

export const mockDataService = new MockDataService();