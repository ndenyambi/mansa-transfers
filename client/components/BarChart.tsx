import type { ChartProps } from "@/types";
import { formatCurrencyXaf } from "@/utils";

export default function BarChart({ title, data }: ChartProps) {
  if (!data.length) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
          <span className="text-xs text-slate-500">Top 0</span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm font-medium text-slate-700">No data yet</p>
          <p className="mt-1 text-xs text-slate-500">
            Sales will appear here once payments are recorded.
          </p>
        </div>
      </div>
    );
  }

  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
        <span className="text-xs text-slate-500">
          Top {Math.min(5, data.length)}
        </span>
      </div>

      <div className="space-y-3">
        {data.slice(0, 5).map((d) => {
          const pct = Math.round((d.value / max) * 100);
          return (
            <div key={d.label}>
              <div className="mb-1 flex items-center justify-between gap-3">
                <p className="text-xs font-medium text-slate-700">{d.label}</p>
                <p className="text-xs font-semibold text-slate-900">
                  {formatCurrencyXaf(d.value)}
                </p>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-100">
                <div
                  className="h-2 rounded-full bg-slate-900"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
