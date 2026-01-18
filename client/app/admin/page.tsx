type Person = { name: string; email: string; phone: string };
type PaymentRow = {
  id: string;
  customer: Person;
  product: { title: string; price: number };
  merchant: Person;
  paid_at: string; // ISO
};

const payments: PaymentRow[] = [
  {
    id: "pay_001",
    customer: {
      name: "John Doe",
      email: "john@example.com",
      phone: "675 874 066",
    },
    product: { title: "Leather Bracelet", price: 12990 },
    merchant: {
      name: "Kelanie Store",
      email: "sales@kelanie.com",
      phone: "690 111 222",
    },
    paid_at: "2026-01-17T18:22:00.000Z",
  },
  {
    id: "pay_002",
    customer: {
      name: "Sarah Mbarga",
      email: "sarah@mail.com",
      phone: "678 990 120",
    },
    product: { title: "Silver Necklace", price: 25000 },
    merchant: {
      name: "Kelanie Store",
      email: "sales@kelanie.com",
      phone: "690 111 222",
    },
    paid_at: "2026-01-16T09:10:00.000Z",
  },
  {
    id: "pay_003",
    customer: {
      name: "Wilfried N.",
      email: "wilfried@domain.com",
      phone: "655 222 909",
    },
    product: { title: "Premium Ring", price: 18000 },
    merchant: {
      name: "Mansa Shop",
      email: "hello@mansashop.com",
      phone: "699 444 001",
    },
    paid_at: "2026-01-15T15:40:00.000Z",
  },
  {
    id: "pay_004",
    customer: {
      name: "Aline T.",
      email: "aline@domain.com",
      phone: "680 444 002",
    },
    product: { title: "Leather Bracelet", price: 12990 },
    merchant: {
      name: "Kelanie Store",
      email: "sales@kelanie.com",
      phone: "690 111 222",
    },
    paid_at: "2026-01-14T11:05:00.000Z",
  },
  {
    id: "pay_005",
    customer: {
      name: "Chris N.",
      email: "chris@domain.com",
      phone: "657 301 443",
    },
    product: { title: "Travel Pouch", price: 9500 },
    merchant: {
      name: "Mansa Shop",
      email: "hello@mansashop.com",
      phone: "699 444 001",
    },
    paid_at: "2026-01-13T20:13:00.000Z",
  },
];

function formatCurrencyXaf(value: number) {
  return `${new Intl.NumberFormat("fr-FR").format(value)} XAF`;
}

function formatDateTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString("en-GB", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function groupSumByProduct(rows: PaymentRow[]) {
  const map = new Map<string, number>();
  for (const r of rows) {
    map.set(r.product.title, (map.get(r.product.title) ?? 0) + r.product.price);
  }
  return Array.from(map.entries())
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value);
}

function groupCountByMerchant(rows: PaymentRow[]) {
  const map = new Map<string, number>();
  for (const r of rows) {
    map.set(r.merchant.name, (map.get(r.merchant.name) ?? 0) + 1);
  }
  return Array.from(map.entries())
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value);
}

function buildConicGradient(data: { label: string; value: number }[]) {
  const total = data.reduce((s, x) => s + x.value, 0) || 1;

  // neutral “professional” palette via CSS vars-like slate tones
  const colors = ["#0f172a", "#334155", "#64748b", "#94a3b8", "#cbd5e1"];

  let acc = 0;
  const parts = data.map((d, i) => {
    const start = (acc / total) * 100;
    acc += d.value;
    const end = (acc / total) * 100;
    const color = colors[i % colors.length];
    return `${color} ${start.toFixed(2)}% ${end.toFixed(2)}%`;
  });

  return `conic-gradient(${parts.join(", ")})`;
}

function BarChart({
  title,
  data,
}: {
  title: string;
  data: { label: string; value: number }[];
}) {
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

function PieChart({
  title,
  data,
}: {
  title: string;
  data: { label: string; value: number }[];
}) {
  const total = data.reduce((s, x) => s + x.value, 0) || 1;
  const gradient = buildConicGradient(data);
  const colors = ["#0f172a", "#334155", "#64748b", "#94a3b8", "#cbd5e1"];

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
                    style={{ backgroundColor: colors[i % colors.length] }}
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

export default function AdminDashboardPage() {
  const totalSales = payments.reduce((sum, p) => sum + p.product.price, 0);
  const totalPayments = payments.length;

  const salesByProduct = groupSumByProduct(payments);
  const paymentsByMerchant = groupCountByMerchant(payments);

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        {/* Header */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-xl font-semibold text-slate-900">
              Admin Dashboard
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Overview of payments and sales (static example).
            </p>
          </div>

          <div className="flex gap-3">
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <p className="text-xs font-medium text-slate-500">Total Sales</p>
              <p className="mt-1 text-lg font-semibold text-slate-900">
                {formatCurrencyXaf(totalSales)}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <p className="text-xs font-medium text-slate-500">Payments</p>
              <p className="mt-1 text-lg font-semibold text-slate-900">
                {totalPayments}
              </p>
            </div>
          </div>
        </div>

        {/* Analytics */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <BarChart title="Sales by product" data={salesByProduct} />
          <PieChart title="Payments by merchant" data={paymentsByMerchant} />
        </div>

        {/* Table */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-6 py-5">
            <h2 className="text-sm font-semibold text-slate-900">
              All payments
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Customer, product, merchant, and payment date.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-225 text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-6 py-3">Customer</th>
                  <th className="px-6 py-3">Product</th>
                  <th className="px-6 py-3">Merchant</th>
                  <th className="px-6 py-3">Payment date</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {payments.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/60">
                    <td className="px-6 py-4 align-top">
                      <p className="font-semibold text-slate-900">
                        {p.customer.name}
                      </p>
                      <p className="text-xs text-slate-600">
                        {p.customer.email}
                      </p>
                      <p className="text-xs text-slate-600">
                        {p.customer.phone}
                      </p>
                    </td>

                    <td className="px-6 py-4 align-top">
                      <p className="font-semibold text-slate-900">
                        {p.product.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-600">
                        Amount paid:{" "}
                        <span className="font-semibold text-slate-900">
                          {formatCurrencyXaf(p.product.price)}
                        </span>
                      </p>
                    </td>

                    <td className="px-6 py-4 align-top">
                      <p className="font-semibold text-slate-900">
                        {p.merchant.name}
                      </p>
                      <p className="text-xs text-slate-600">
                        {p.merchant.email}
                      </p>
                      <p className="text-xs text-slate-600">
                        {p.merchant.phone}
                      </p>
                    </td>

                    <td className="px-6 py-4 align-top">
                      <p className="font-semibold text-slate-900">
                        {formatDateTime(p.paid_at)}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">{p.id}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-100 px-6 py-4 text-xs text-slate-500">
            Showing {payments.length} payments
          </div>
        </div>
      </div>
    </div>
  );
}
