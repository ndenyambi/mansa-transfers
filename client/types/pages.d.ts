export type Product = {
  id: string;
  title: string;
  imageUrl: string;
  description?: string | null;
  price: number;
  quantity?: number | null;
  created_at: string;
};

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
