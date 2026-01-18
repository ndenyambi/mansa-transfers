"use client";

import { BarChart, PieChart } from "@/components";
import { AdminScreenProps } from "@/types";
import {
  formatCmPhone,
  formatCurrencyXaf,
  formatDate,
  groupCountByMerchant,
  groupSumByProduct,
} from "@/utils";

export default function AdminScreen({ payments }: AdminScreenProps) {
  const totalSales = payments.reduce(
    (sum, p) => sum + Number(p.product.price),
    0,
  );

  const totalPayments = payments.length.toString().padStart(2, "0");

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
                        {formatCmPhone(p.customer.phone)}
                      </p>
                    </td>

                    <td className="px-6 py-4 align-top">
                      <p className="font-semibold text-slate-900">
                        {p.product.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-600">
                        Amount paid:{" "}
                        <span className="font-semibold text-slate-900">
                          {formatCurrencyXaf(Number(p.product.price))}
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
                        {formatCmPhone(p.merchant.phone)}
                      </p>
                    </td>

                    <td className="px-6 py-4 align-top">
                      <p className="font-semibold text-slate-900">
                        {formatDate(p.created_at)}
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
