import type { Product, User } from "@/types";

export type SetTokenOptions = {
  maxAgeSeconds?: number; // default: 30 days
  path?: string;
  sameSite?: "lax" | "strict" | "none";
  secure?: boolean;
  domain?: string;
};

export type AuthUniqueField = "email" | "phone";

export interface AuthApiRes {
  message: string;
  token: string;
}

export interface DashboardPageProps {
  user: User;
  products: Product[];
}

export interface CreateApiRes {
  message: string;
  product: Product;
}

export type Params = Promise<Record<string, string | undefined>>;

export interface PageProps {
  searchParams: Params;
  params: Params;
}
