import type { ChartProps } from "@/types";
import { buildConicGradient, pieChartColors } from "@/utils";

export default function PieChart({ title, data }: ChartProps) {
  const total = data.reduce((s, x) => s + x.value, 0);

  if (!data.length || total === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
          <span className="text-xs text-slate-500">0 payments</span>
        </div>

        <div className="flex items-center gap-6">
          <div
            className="h-28 w-28 shrink-0 rounded-full border border-slate-200 bg-slate-50"
            aria-label="Pie chart (empty)"
          />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-slate-700">No data yet</p>
            <p className="mt-1 text-xs text-slate-500">
              Payments will show here once they start coming in.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const gradient = buildConicGradient(data);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
        <span className="text-xs text-slate-500">{total} payments</span>
      </div>

      <div className="flex items-center gap-6">
        <div
          className="h-28 w-28 shrink-0 rounded-full"
          style={{ background: gradient }}
          aria-label="Pie chart"
        />
        <div className="min-w-0 flex-1 space-y-2">
          {data.slice(0, 5).map((d, i) => {
            const pct = Math.round((d.value / total) * 100);
            return (
              <div
                key={d.label}
                className="flex items-center justify-between gap-3"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{
                      backgroundColor:
                        pieChartColors[i % pieChartColors.length],
                    }}
                  />
                  <p className="truncate text-xs font-medium text-slate-700">
                    {d.label}
                  </p>
                </div>
                <p className="text-xs font-semibold text-slate-900">{pct}%</p>
              </div>
            );
          })}
          {data.length > 5 ? (
            <p className="pt-1 text-[11px] text-slate-500">
              + {data.length - 5} more
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
