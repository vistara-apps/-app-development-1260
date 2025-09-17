import React from 'react';

interface DashboardCardProps {
  children: React.ReactNode;
  variant?: 'default' | 'withIcon' | 'alert';
  className?: string;
}

export function DashboardCard({ children, variant = 'default', className = '' }: DashboardCardProps) {
  const baseClasses = 'dashboard-card';
  const variantClasses = {
    default: '',
    withIcon: 'with-icon',
    alert: 'alert'
  };

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </div>
  );
}