import { useApi } from '../hooks/useApi';

export function Services() {
  const { data: agents, loading } = useApi<any>('/v1/agents');

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Services</h1>

      {loading && <p className="text-slate-500">Loading...</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {agents?.map((a: any) => (
          <div key={a.id} className="bg-slate-800 rounded-lg p-4 border border-slate-700">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold">{a.name}</h3>
              <span className={`w-2 h-2 rounded-full ${a.status === 'ACTIVE' ? 'bg-green-500' : 'bg-red-500'}`} />
            </div>
            <p className="text-sm text-slate-400">{a.service}</p>
            <p className="text-xs text-slate-500 mt-2">
              Last seen: {new Date(a.lastSeen).toLocaleString()}
            </p>
          </div>
        ))}
      </div>

      {/* TODO: service topology graph */}
      {/* TODO: auto-discovery of services */}
    </div>
  );
}
