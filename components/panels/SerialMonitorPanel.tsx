"use client";

type Props = {
  logs: string[];
};

export function SerialMonitorPanel({ logs }: Props) {
  return (
    <div className="panel-frame flex h-full min-h-[220px] flex-col p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="panel-title">Serial Monitor</p>
          <p className="panel-subtle">Console output from simulated sketch</p>
        </div>
        <span className="rounded bg-primary/10 px-2 py-1 text-xs text-primary">
          {logs.length} lines
        </span>
      </div>

      <div className="mt-3 flex-1 overflow-auto rounded-lg border border-text/10 bg-bg p-3 font-mono text-xs leading-5 text-text">
        {logs.length === 0 ? (
          <p className="text-text/50">// No output yet. Step the program.</p>
        ) : (
          logs.map((line, index) => <div key={`${index}-${line}`}>{line}</div>)
        )}
      </div>
    </div>
  );
}
