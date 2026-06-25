export interface MetricDefinition {
  id: number;
  name: string;
  type: 'COUNTER' | 'GAUGE' | 'HISTOGRAM';
  description?: string;
  unit?: string;
  retentionDays: number;
  createdAt: string;
}

export interface Metric {
  id: string;
  time: string;
  metricId: number;
  value: number;
  labels: Record<string, string>;
  service: string;
}

export interface AlertRule {
  id: string;
  name: string;
  metricId: number;
  condition: string;
  duration: string;
  severity: 'INFO' | 'WARNING' | 'CRITICAL';
  isEnabled: boolean;
}

export interface Alert {
  id: string;
  ruleId: string;
  status: 'PENDING' | 'FIRING' | 'RESOLVED' | 'ACKNOWLEDGED' | 'SILENCED';
  value: number;
  startsAt: string;
}

export interface Agent {
  id: string;
  name: string;
  service: string;
  status: 'ACTIVE' | 'IDLE' | 'OFFLINE';
  lastSeen: string;
}
