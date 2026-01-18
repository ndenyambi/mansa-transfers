"use client";

import { Plus, Package, LogOut } from "lucide-react";
import { Button, CreateProductModal, ProductCard } from "@/components";
import type { DashboardPageProps, Product } from "@/types";
import { clearToken, SIGNIN_ROUTE } from "@/utils";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage({
  products: initialProducts,
  user,
}: DashboardPageProps) {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>(initialProducts);

  const openModal = () => setIsModalOpen(true);

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const onLogout = () => {
    clearToken();
    router.push(SIGNIN_ROUTE);
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-xl font-semibold text-slate-900">Dashboard</h1>
            <p className="mt-1 text-sm text-slate-600">
              Manage your products in one place.
            </p>
          </div>

          {/* User info + Logout */}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <p className="text-sm text-slate-700">
                <span className="font-semibold text-slate-900">
                  {`${user.first_name} ${user.last_name}`}
                </span>{" "}
                • {user.email}
              </p>
            </div>

            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Logout
            </button>
          </div>
        </div>

        {/* Products */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <Package className="h-5 w-5 text-slate-700" aria-hidden="true" />
              <h2 className="text-base font-semibold text-slate-900">
                Your products
              </h2>
              <span className="ml-1 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                {products.length}
              </span>
            </div>

            <Button type="button" onClick={openModal} className="sm:w-auto">
              <span className="inline-flex items-center gap-2">
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add product
              </span>
            </Button>
          </div>

          {products.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-sm font-medium text-slate-900">
                No products yet
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Click “Add product” to create your first one.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 p-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product, key) => (
                <ProductCard {...product} key={key} />
              ))}
            </div>
          )}
        </div>

        {/* Create Product Modal */}
        <CreateProductModal
          isModalOpen={isModalOpen}
          closeModal={closeModal}
          setProducts={setProducts}
        />
      </div>
    </div>
  );
}
