import type { Payment } from "@/types";
import { ENV, mobileCarriers } from "@/utils";

export function normalizeCameroonPhone(input: string) {
  const digits = input.replace(/\D/g, "");
  if (digits.startsWith("237") && digits.length === 12) return digits.slice(3);
  return digits;
}

export function isMtnOrOrangeCameroon(phoneLocal9: string) {
  if (!/^\d{9}$/.test(phoneLocal9)) return false;
  if (!phoneLocal9.startsWith("6")) return false;

  const p2 = phoneLocal9.slice(0, 2);
  const p3 = phoneLocal9.slice(0, 3);
  const { mtn, orange } = mobileCarriers;

  return (
    mtn[0].includes(p2) ||
    orange[0].includes(p2) ||
    mtn[1].includes(p3) ||
    orange[1].includes(p3)
  );
}

export function formatCurrencyXaf(value: number) {
  return new Intl.NumberFormat("fr-FR").format(value) + " XAF";
}

export function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString("en-GB", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function getImage(path: string) {
  return ENV.CLIENT_BASE_URL + "/public/" + path;
}

export function formatCmPhone(value: string | number): string {
  const digits = String(value).replace(/\D/g, "");
  // expects 9 digits (e.g., 675874066)
  return "+237 " + digits.replace(/(\d{3})(\d{3})(\d{3})/, "$1 $2 $3");
}

export function groupSumByProduct(rows: Payment[]) {
  const map = new Map<string, number>();
  for (const r of rows) {
    map.set(
      r.product.title,
      (map.get(r.product.title) ?? 0) + Number(r.product.price),
    );
  }
  return Array.from(map.entries())
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value);
}

export function groupCountByMerchant(rows: Payment[]) {
  const map = new Map<string, number>();
  for (const r of rows) {
    map.set(r.merchant.name, (map.get(r.merchant.name) ?? 0) + 1);
  }
  return Array.from(map.entries())
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value);
}

export function buildConicGradient(data: { label: string; value: number }[]) {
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
