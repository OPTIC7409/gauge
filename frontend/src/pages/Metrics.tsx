import { useState } from 'react';
import { useApi } from '../hooks/useApi';
import { MetricChart } from '../components/MetricChart';

export function Metrics() {
  const { data, loading } = useApi<any>('/v1/metrics/names');
  const [search, setSearch] = useState('');

  const filtered = data?.filter((m: any) =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  const sampleData = [
    { time: '00:00', value: 120 },
    { time: '04:00', value: 145 },
    { time: '08:00', value: 180 },
    { time: '12:00', value: 160 },
    { time: '16:00', value: 210 },
    { time: '20:00', value: 195 },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Metric Explorer</h1>

      <input
        type="text"
        placeholder="Search metrics..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="w-full max-w-md bg-slate-800 border border-slate-700 rounded-md px-4 py-2 text-sm focus:outline-none focus:border-blue-500"
      />

      {loading && <p className="text-slate-500">Loading metrics...</p>}

      <div className="space-y-4">
        {filtered?.map((m: any) => (
          <div key={m.id} className="bg-slate-800 rounded-lg p-4 border border-slate-700">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="font-semibold">{m.name}</h3>
                <span className="text-xs text-slate-500 uppercase">{m.type}</span>
              </div>
              <span className="text-xs bg-slate-700 px-2 py-1 rounded">ID: {m.id}</span>
            </div>
            <MetricChart data={sampleData} />
          </div>
        ))}
      </div>

      {/* TODO: PromQL query input */}
      {/* TODO: time range selector */}
      {/* FIXME: sample data hardcoded — wire to real API */}
    </div>
  );
}
