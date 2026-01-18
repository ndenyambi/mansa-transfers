"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Phone, User } from "lucide-react";
import { Button, TextInput } from "@/components";
import Image from "next/image";
import { useState } from "react";
import {
  api,
  ENV,
  formatCmPhone,
  formatCurrencyXaf,
  getImage,
  normalizeCameroonPhone,
  PaymentForm,
  paymentSchema,
} from "@/utils";
import Link from "next/link";
import type { PaymentApiRes, SingleProduct } from "@/types";

export default function PublicPaymentPage({
  id,
  description,
  image,
  price,
  title,
  user,
}: SingleProduct) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [reference, setReference] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(paymentSchema),
  });

  const onSubmit = async (values: PaymentForm) => {
    setSubmitError(null);
    setSubmitSuccess(false);
    setIsSubmitting(true);

    try {
      const { email, full_name, momo_number } = values;
      const res = await api.put<PaymentApiRes>(`/products/${id}/purchase`, {
        email,
        name: full_name,
        phone: normalizeCameroonPhone(momo_number),
      });

      reset();
      setReference(res.reference);
      setSubmitSuccess(true);
    } catch (error) {
      const errMessage =
        (error as Error)?.message || "Payment failed. Please try again.";

      setSubmitError(errMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Left: Product + Merchant */}
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <div className="border-b border-slate-100 bg-slate-50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <Image
                width={2048}
                height={2048}
                src={getImage(image)}
                alt={title}
                className="h-72 w-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h1 className="text-lg font-semibold text-slate-900">
                    {title}
                  </h1>
                  {description ? (
                    <p className="mt-2 text-sm text-slate-600">{description}</p>
                  ) : (
                    <p className="mt-2 text-sm text-slate-400 italic">
                      No description
                    </p>
                  )}
                </div>

                <div className="shrink-0 rounded-xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white">
                  {formatCurrencyXaf(Number(price))}
                </div>
              </div>

              {/* Merchant card */}
              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-sm font-semibold text-slate-900">
                  Merchant contact
                </p>

                <div className="mt-3 space-y-2 text-sm text-slate-700">
                  <div className="flex items-center gap-2">
                    <User
                      className="h-4 w-4 text-slate-500"
                      aria-hidden="true"
                    />
                    <span className="font-medium text-slate-900">
                      {user.first_name} {user.last_name}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Phone
                      className="h-4 w-4 text-slate-500"
                      aria-hidden="true"
                    />
                    <span>{formatCmPhone(user.phone)}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Mail
                      className="h-4 w-4 text-slate-500"
                      aria-hidden="true"
                    />
                    <span>{user.email}</span>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-xs text-slate-500">
                This is a public payment page. You don’t need to be logged in.
              </p>
            </div>
          </div>

          {/* Right: Payment form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-slate-900">
                Pay with Mobile Money
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Enter your details to proceed with the payment.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {submitError ? (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
                  {submitError}
                </div>
              ) : null}

              {submitSuccess ? (
                <>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-700">
                    Payment successful! Thank you for your purchase. We've sent
                    your invoice to your email address with your receipt
                    attached to it. You can also download your receipt by
                    clicking on the button below.
                  </div>

                  <Link
                    href={`${ENV.BASE_URL}/receipts/${reference}`}
                    className="inline-flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100"
                  >
                    Download receipt
                  </Link>
                </>
              ) : null}

              <TextInput
                label="Full name"
                name="full_name"
                register={register}
                error={errors.full_name?.message}
                placeholder="e.g., John Doe"
                autoComplete="name"
                disabled={isSubmitting}
              />

              <TextInput
                label="Email"
                name="email"
                register={register}
                error={errors.email?.message}
                placeholder="you@example.com"
                type="email"
                autoComplete="email"
                disabled={isSubmitting}
              />

              <TextInput
                label="MoMo number (MTN or Orange)"
                name="momo_number"
                register={register}
                error={errors.momo_number?.message}
                placeholder="+237 6xx xxx xxx"
                inputMode="tel"
                autoComplete="tel"
                helperText="Examples: 6xxxxxxxx, +2376xxxxxxxx"
                disabled={isSubmitting}
              />

              <div className="pt-2">
                <Button
                  type="submit"
                  className="w-full"
                  isLoading={isSubmitting}
                  disabled={isSubmitting}
                  loadingText="Processing..."
                >
                  Pay {formatCurrencyXaf(Number(price))}
                </Button>

                <p className="mt-3 text-center text-xs text-slate-500">
                  By continuing, you agree to the merchant’s terms.
                </p>
              </div>
            </form>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-900">Note</p>
              <p className="mt-1 text-xs text-slate-600">
                This payment is handled in a secured and encrypted environment
                in order to protect your data. Any data provided here is
                confidential and securely kept by us.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
