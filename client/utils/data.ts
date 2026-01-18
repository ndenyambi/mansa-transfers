import type { PaymentRow } from "@/types";

export const mobileCarriers = {
  mtn: [
    ["67", "68"],
    ["650", "651", "652", "653", "654"],
  ],
  orange: [["69"], ["655", "656", "657", "658", "659"]],
};

export const pieChartColors = [
  "#0f172a",
  "#334155",
  "#64748b",
  "#94a3b8",
  "#cbd5e1",
];

export const payments: PaymentRow[] = [
  {
    id: "pay_001",
    customer: {
      name: "John Doe",
      email: "john@example.com",
      phone: "675 874 066",
    },
    product: { title: "Leather Bracelet", price: "12990" },
    merchant: {
      name: "Kelanie Store",
      email: "sales@kelanie.com",
      phone: "690 111 222",
    },
    created_at: "2026-01-17T18:22:00.000Z",
  },
  {
    id: "pay_002",
    customer: {
      name: "Sarah Mbarga",
      email: "sarah@mail.com",
      phone: "678 990 120",
    },
    product: { title: "Silver Necklace", price: "25000" },
    merchant: {
      name: "Kelanie Store",
      email: "sales@kelanie.com",
      phone: "690 111 222",
    },
    created_at: "2026-01-16T09:10:00.000Z",
  },
  {
    id: "pay_003",
    customer: {
      name: "Wilfried N.",
      email: "wilfried@domain.com",
      phone: "655 222 909",
    },
    product: { title: "Premium Ring", price: "18000" },
    merchant: {
      name: "Mansa Shop",
      email: "hello@mansashop.com",
      phone: "699 444 001",
    },
    created_at: "2026-01-15T15:40:00.000Z",
  },
  {
    id: "pay_004",
    customer: {
      name: "Aline T.",
      email: "aline@domain.com",
      phone: "680 444 002",
    },
    product: { title: "Leather Bracelet", price: "12990" },
    merchant: {
      name: "Kelanie Store",
      email: "sales@kelanie.com",
      phone: "690 111 222",
    },
    created_at: "2026-01-14T11:05:00.000Z",
  },
  {
    id: "pay_005",
    customer: {
      name: "Chris N.",
      email: "chris@domain.com",
      phone: "657 301 443",
    },
    product: { title: "Travel Pouch", price: "9500" },
    merchant: {
      name: "Mansa Shop",
      email: "hello@mansashop.com",
      phone: "699 444 001",
    },
    created_at: "2026-01-13T20:13:00.000Z",
  },
];
