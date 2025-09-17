import React from 'react';
import { AlertTriangle, Info, CheckCircle, X } from 'lucide-react';

interface AlertNotificationProps {
  variant: 'success' | 'info' | 'warning' | 'danger';
  title: string;
  description: string;
  timestamp?: Date;
  onDismiss?: () => void;
}

const icons = {
  success: CheckCircle,
  info: Info,
  warning: AlertTriangle,
  danger: AlertTriangle,
};

export function AlertNotification({ 
  variant, 
  title, 
  description, 
  timestamp,
  onDismiss 
}: AlertNotificationProps) {
  const Icon = icons[variant];

  return (
    <div className={`alert-notification ${variant}`}>
      <Icon className="w-5 h-5 flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-medium">{title}</h4>
        <p className="text-xs opacity-90 mt-1">{description}</p>
        {timestamp && (
          <p className="text-xs opacity-75 mt-1">
            {timestamp.toLocaleString()}
          </p>
        )}
      </div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="flex-shrink-0 ml-3 opacity-70 hover:opacity-100 transition-opacity"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}