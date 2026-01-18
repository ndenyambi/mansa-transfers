export default function AdminSkeleton() {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="h-6 w-44 rounded-lg bg-slate-200/70 animate-pulse" />
            <div className="mt-2 h-4 w-80 rounded-lg bg-slate-200/60 animate-pulse" />
          </div>

          <div className="flex gap-3">
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <div className="h-3 w-20 rounded bg-slate-200/60 animate-pulse" />
              <div className="mt-2 h-6 w-32 rounded bg-slate-200/70 animate-pulse" />
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <div className="h-3 w-16 rounded bg-slate-200/60 animate-pulse" />
              <div className="mt-2 h-6 w-14 rounded bg-slate-200/70 animate-pulse" />
            </div>
          </div>
        </div>

        {/* Analytics */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Bar chart skeleton */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div className="h-4 w-32 rounded bg-slate-200/70 animate-pulse" />
              <div className="h-3 w-16 rounded bg-slate-200/60 animate-pulse" />
            </div>

            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <div className="h-3 w-28 rounded bg-slate-200/60 animate-pulse" />
                    <div className="h-3 w-20 rounded bg-slate-200/60 animate-pulse" />
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100">
                    <div
                      className="h-2 rounded-full bg-slate-200/70 animate-pulse"
                      style={{ width: `${70 - i * 10}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pie chart skeleton */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div className="h-4 w-36 rounded bg-slate-200/70 animate-pulse" />
              <div className="h-3 w-20 rounded bg-slate-200/60 animate-pulse" />
            </div>

            <div className="flex items-center gap-6">
              <div className="h-28 w-28 rounded-full bg-slate-200/70 animate-pulse" />
              <div className="flex-1 space-y-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2">
                      <div className="h-2.5 w-2.5 rounded-full bg-slate-200/70 animate-pulse" />
                      <div className="h-3 w-24 rounded bg-slate-200/60 animate-pulse" />
                    </div>
                    <div className="h-3 w-10 rounded bg-slate-200/60 animate-pulse" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-6 py-5">
            <div className="h-4 w-24 rounded bg-slate-200/70 animate-pulse" />
            <div className="mt-2 h-4 w-72 rounded bg-slate-200/60 animate-pulse" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-225 text-left text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3">
                    <div className="h-3 w-16 rounded bg-slate-200/60 animate-pulse" />
                  </th>
                  <th className="px-6 py-3">
                    <div className="h-3 w-16 rounded bg-slate-200/60 animate-pulse" />
                  </th>
                  <th className="px-6 py-3">
                    <div className="h-3 w-16 rounded bg-slate-200/60 animate-pulse" />
                  </th>
                  <th className="px-6 py-3">
                    <div className="h-3 w-20 rounded bg-slate-200/60 animate-pulse" />
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i}>
                    <td className="px-6 py-4 align-top">
                      <div className="h-3 w-28 rounded bg-slate-200/70 animate-pulse" />
                      <div className="mt-2 h-3 w-44 rounded bg-slate-200/60 animate-pulse" />
                      <div className="mt-2 h-3 w-24 rounded bg-slate-200/60 animate-pulse" />
                    </td>
                    <td className="px-6 py-4 align-top">
                      <div className="h-3 w-36 rounded bg-slate-200/70 animate-pulse" />
                      <div className="mt-2 h-3 w-28 rounded bg-slate-200/60 animate-pulse" />
                    </td>
                    <td className="px-6 py-4 align-top">
                      <div className="h-3 w-32 rounded bg-slate-200/70 animate-pulse" />
                      <div className="mt-2 h-3 w-40 rounded bg-slate-200/60 animate-pulse" />
                      <div className="mt-2 h-3 w-24 rounded bg-slate-200/60 animate-pulse" />
                    </td>
                    <td className="px-6 py-4 align-top">
                      <div className="h-3 w-36 rounded bg-slate-200/70 animate-pulse" />
                      <div className="mt-2 h-3 w-20 rounded bg-slate-200/60 animate-pulse" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-100 px-6 py-4">
            <div className="h-3 w-32 rounded bg-slate-200/60 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
