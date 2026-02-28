"use client";

type Props = {
  variables: Record<string, string | number | boolean>;
};

export function VariablesMemoryView({ variables }: Props) {
  const rows = Object.entries(variables).sort(([a], [b]) => a.localeCompare(b));

  return (
    <div className="panel-frame p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="panel-title">Variables Memory</p>
          <p className="panel-subtle">Python Tutor style table view</p>
        </div>
        <span className="rounded bg-primary/10 px-2 py-1 text-xs text-primary">
          {rows.length} vars
        </span>
      </div>

      <div className="mt-3 overflow-hidden rounded-lg border border-text/10">
        <table className="min-w-full divide-y divide-text/10 text-sm">
          <thead className="bg-primary/5 text-left text-xs uppercase tracking-wide text-text/70">
            <tr>
              <th className="px-3 py-2">Variable</th>
              <th className="px-3 py-2">Value</th>
              <th className="px-3 py-2">Type</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-text/10">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-3 py-4 text-center text-text/50">
                  No variables yet. Execute a step.
                </td>
              </tr>
            ) : (
              rows.map(([name, value]) => (
                <tr key={name} className="bg-bg">
                  <td className="px-3 py-2 font-mono text-xs text-primary">{name}</td>
                  <td className="px-3 py-2 font-mono text-xs text-text">{String(value)}</td>
                  <td className="px-3 py-2 text-xs text-text/70">{typeof value}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
