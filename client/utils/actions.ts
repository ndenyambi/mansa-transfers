"use server";

import type { Params, Payment, Product, SingleProduct, User } from "@/types";
import { api } from "@/utils";
import { notFound } from "next/navigation";

export async function getDashboardData() {
  const user = await api.get<User>("/profile");
  const products = await api.get<Product[]>("/products");
  return { user, products };
}

export async function getSingleProduct(params: Params) {
  try {
    const { id } = await params;
    const product = await api.get<SingleProduct | null>(`/products/${id}`);

    if (!product) return notFound();
    return product;
  } catch (error) {
    return notFound();
  }
}

export async function getAdminData() {
  return api.get<Payment[]>("/payments");
}
