import type { Product, User } from "@/types";

export type SetTokenOptions = {
  maxAgeSeconds?: number; // default: 30 days
  path?: string;
  sameSite?: "lax" | "strict" | "none";
  secure?: boolean;
  domain?: string;
};

export type AuthUniqueField = "email" | "phone";
export interface BaseApiRes {
  message: string;
}

export interface AuthApiRes extends BaseApiRes {
  token: string;
}

export interface PaymentApiRes extends BaseApiRes {
  reference: string;
}

export interface CreateApiRes extends BaseApiRes {
  product: Product;
}

export interface DashboardPageProps {
  user: User;
  products: Product[];
}

export type Params = Promise<Record<string, string | undefined>>;

export interface PageProps {
  searchParams: Params;
  params: Params;
}

/** For admin dashboard */
export type Person = { name: string; email: string; phone: string };
export type Payment = {
  id: string;
  customer: Person;
  product: { title: string; price: string };
  merchant: Person;
  created_at: string;
};

export interface AdminScreenProps {
  payments: Payment[];
}
