"use server";

import { Product, User } from "@/types";
import { api } from "@/utils";

export async function getDashboardData() {
  const user = await api.get<User>("/profile");
  const products = await api.get<Product[]>("/products");
  return { user, products };
}
