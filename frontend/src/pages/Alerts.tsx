import { useApi, post } from '../hooks/useApi';

export function Alerts() {
  const { data: rules, loading: rLoading } = useApi<any>('/v1/alerts/rules');
  const { data: alerts, loading: aLoading, error } = useApi<any>('/v1/alerts');

  const acknowledge = async (id: string) => {
    await post(`/v1/alerts/${id}/acknowledge`, { user: 'admin' });
    window.location.reload(); // FIXME: use proper state invalidation
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Alert Manager</h1>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Active Alerts</h2>
        {aLoading && <p className="text-slate-500">Loading...</p>}
        {error && <p className="text-red-400">{error}</p>}
        {alerts?.length === 0 && <p className="text-slate-500">No alerts</p>}

        {alerts?.map((a: any) => (
          <div
            key={a.id}
            className={`rounded-lg p-4 border ${
              a.status === 'FIRING'
                ? 'bg-red-900/20 border-red-800'
                : a.status === 'ACKNOWLEDGED'
                ? 'bg-yellow-900/20 border-yellow-800'
                : 'bg-slate-800 border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">{a.rule?.name || 'Unknown rule'}</h3>
                <p className="text-sm text-slate-400">Status: {a.status} · Value: {a.value}</p>
              </div>
              {a.status === 'FIRING' && (
                <button
                  onClick={() => acknowledge(a.id)}
                  className="px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded text-xs"
                >
                  Acknowledge
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Alert Rules</h2>
        {rLoading && <p className="text-slate-500">Loading...</p>}
        {rules?.map((r: any) => (
          <div key={r.id} className="bg-slate-800 rounded-lg p-4 border border-slate-700">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">{r.name}</h3>
                <p className="text-sm text-slate-400">
                  {r.metric?.name} {r.condition} · {r.severity}
                </p>
              </div>
              <span className={`text-xs px-2 py-1 rounded ${r.isEnabled ? 'bg-green-900/30 text-green-400' : 'bg-slate-700 text-slate-400'}`}>
                {r.isEnabled ? 'Enabled' : 'Disabled'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* TODO: create alert rule form */}
      {/* TODO: notification channel config */}
    </div>
  );
}
