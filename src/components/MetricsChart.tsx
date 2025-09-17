import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { time: '00:00', cpu: 45, memory: 62, network: 30 },
  { time: '04:00', cpu: 52, memory: 68, network: 35 },
  { time: '08:00', cpu: 78, memory: 85, network: 55 },
  { time: '12:00', cpu: 82, memory: 90, network: 70 },
  { time: '16:00', cpu: 75, memory: 82, network: 65 },
  { time: '20:00', cpu: 68, memory: 75, network: 45 },
  { time: '24:00', cpu: 55, memory: 70, network: 40 },
];

export function MetricsChart() {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis 
            dataKey="time" 
            stroke="#9CA3AF"
            fontSize={12}
          />
          <YAxis 
            stroke="#9CA3AF"
            fontSize={12}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1F2937',
              border: '1px solid #374151',
              borderRadius: '8px',
              color: '#F9FAFB'
            }}
          />
          <Line 
            type="monotone" 
            dataKey="cpu" 
            stroke="#3B82F6" 
            strokeWidth={2}
            name="CPU %"
          />
          <Line 
            type="monotone" 
            dataKey="memory" 
            stroke="#10B981" 
            strokeWidth={2}
            name="Memory %"
          />
          <Line 
            type="monotone" 
            dataKey="network" 
            stroke="#F59E0B" 
            strokeWidth={2}
            name="Network %"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}