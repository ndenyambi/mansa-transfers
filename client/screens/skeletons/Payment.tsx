export default function PaymentPageSkeleton() {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Left: Product + Merchant */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {/* Product image skeleton */}
            <div className="h-72 w-full animate-pulse bg-slate-200/70" />

            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="h-5 w-48 animate-pulse rounded bg-slate-200/70" />
                  <div className="mt-3 space-y-2">
                    <div className="h-4 w-full animate-pulse rounded bg-slate-200/60" />
                    <div className="h-4 w-5/6 animate-pulse rounded bg-slate-200/60" />
                    <div className="h-4 w-2/3 animate-pulse rounded bg-slate-200/60" />
                  </div>
                </div>

                <div className="h-10 w-28 animate-pulse rounded-xl bg-slate-200/70" />
              </div>

              {/* Merchant card skeleton */}
              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4">
                <div className="h-4 w-36 animate-pulse rounded bg-slate-200/70" />
                <div className="mt-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 animate-pulse rounded bg-slate-200/70" />
                    <div className="h-4 w-40 animate-pulse rounded bg-slate-200/60" />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 animate-pulse rounded bg-slate-200/70" />
                    <div className="h-4 w-32 animate-pulse rounded bg-slate-200/60" />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 animate-pulse rounded bg-slate-200/70" />
                    <div className="h-4 w-48 animate-pulse rounded bg-slate-200/60" />
                  </div>
                </div>
              </div>

              <div className="mt-4 h-3 w-72 animate-pulse rounded bg-slate-200/60" />
            </div>
          </div>

          {/* Right: Payment form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6">
              <div className="h-5 w-52 animate-pulse rounded bg-slate-200/70" />
              <div className="mt-2 h-4 w-80 animate-pulse rounded bg-slate-200/60" />
            </div>

            <div className="space-y-4">
              {/* Input skeletons */}
              <div>
                <div className="mb-2 h-4 w-24 animate-pulse rounded bg-slate-200/60" />
                <div className="h-11 w-full animate-pulse rounded-xl bg-slate-200/70" />
              </div>

              <div>
                <div className="mb-2 h-4 w-16 animate-pulse rounded bg-slate-200/60" />
                <div className="h-11 w-full animate-pulse rounded-xl bg-slate-200/70" />
              </div>

              <div>
                <div className="mb-2 h-4 w-56 animate-pulse rounded bg-slate-200/60" />
                <div className="h-11 w-full animate-pulse rounded-xl bg-slate-200/70" />
                <div className="mt-2 h-3 w-56 animate-pulse rounded bg-slate-200/60" />
              </div>

              {/* Button skeleton */}
              <div className="pt-2">
                <div className="h-11 w-full animate-pulse rounded-xl bg-slate-200/70" />
                <div className="mt-3 h-3 w-72 animate-pulse rounded bg-slate-200/60 mx-auto" />
              </div>
            </div>

            {/* Note box skeleton */}
            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="h-3 w-16 animate-pulse rounded bg-slate-200/60" />
              <div className="mt-2 h-3 w-full animate-pulse rounded bg-slate-200/60" />
              <div className="mt-2 h-3 w-5/6 animate-pulse rounded bg-slate-200/60" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
