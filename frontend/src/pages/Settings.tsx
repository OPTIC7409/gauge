export function Settings() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Settings</h1>

      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 max-w-xl">
        <h2 className="text-lg font-semibold mb-4">API Configuration</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-slate-400 mb-1">API Endpoint</label>
            <input
              type="text"
              defaultValue="http://localhost:4000"
              className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm"
              readOnly
            />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">API Key</label>
            <input
              type="password"
              defaultValue="obs_key_xxx"
              className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-sm"
              readOnly
            />
          </div>
        </div>
      </div>

      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 max-w-xl">
        <h2 className="text-lg font-semibold mb-4">Data Retention</h2>
        <p className="text-sm text-slate-400">
          Metrics are retained for 30 days by default. Configure per-metric retention in the metric definitions.
        </p>
      </div>

      {/* TODO: notification preferences */}
      {/* TODO: user profile management */}
      {/* TODO: theme toggle */}
    </div>
  );
}
