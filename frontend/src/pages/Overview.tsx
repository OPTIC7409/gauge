import { useApi } from '../hooks/useApi';
import { StatCard } from '../components/StatCard';
import { MetricChart } from '../components/MetricChart';

export function Overview() {
  const { data: metrics, loading: mLoading } = useApi<any>('/v1/metrics/names');
  const { data: alerts, loading: aLoading } = useApi<any>('/v1/alerts');
  const { data: agents, loading: agLoading } = useApi<any>('/v1/agents');

  const sampleData = [
    { time: '00:00', value: 42 },
    { time: '01:00', value: 55 },
    { time: '02:00', value: 48 },
    { time: '03:00', value: 62 },
    { time: '04:00', value: 58 },
    { time: '05:00', value: 71 },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Metrics" value={mLoading ? '...' : metrics?.length ?? 0} icon="trending" trend="+3 today" />
        <StatCard title="Active Alerts" value={aLoading ? '...' : alerts?.filter((a: any) => a.status === 'FIRING')?.length ?? 0} icon="alert" />
        <StatCard title="Agents" value={agLoading ? '...' : agents?.length ?? 0} icon="server" />
        <StatCard title="Uptime" value="99.9%" icon="activity" trend="last 30 days" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h2 className="text-lg font-semibold mb-3">Request Rate</h2>
          <MetricChart data={sampleData} />
        </div>
        <div>
          <h2 className="text-lg font-semibold mb-3">Error Rate</h2>
          <MetricChart data={sampleData.map(d => ({ ...d, value: d.value * 0.05 }))} color="#ef4444" />
        </div>
      </div>

      {/* TODO: real-time websocket charts */}
      {/* TODO: service health grid */}
      {/* TODO: recent alerts panel */}
    </div>
  );
}
