"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Phone, User } from "lucide-react";
import { Button, TextInput } from "@/components";
import Image from "next/image";

// --------- Static product + merchant (no API) ----------
const mockProduct = {
  id: "p_123",
  title: "Leather Bracelet",
  imageUrl: "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716",
  description:
    "Minimal premium bracelet for daily wear. Comfortable, elegant, and durable.",
  price: 12990,
};

const merchant = {
  full_name: "Yaakyi NdeTek",
  phone: "+237 678 123 456",
  email: "merchant@example.com",
};

function formatCurrencyXaf(value: number) {
  return new Intl.NumberFormat("fr-FR").format(value) + " XAF";
}

// --------- Cameroon MTN/Orange validation ----------
function normalizeCameroonPhone(input: string) {
  const digits = input.replace(/\D/g, "");
  if (digits.startsWith("237") && digits.length === 12) return digits.slice(3);
  return digits;
}

function isMtnOrOrangeCameroon(phoneLocal9: string) {
  if (!/^\d{9}$/.test(phoneLocal9)) return false;
  if (!phoneLocal9.startsWith("6")) return false;

  const mtn2 = ["67", "68"];
  const mtn3 = ["650", "651", "652", "653", "654"];
  const orange2 = ["69"];
  const orange3 = ["655", "656", "657", "658", "659"];

  const p2 = phoneLocal9.slice(0, 2);
  const p3 = phoneLocal9.slice(0, 3);

  return (
    mtn2.includes(p2) ||
    orange2.includes(p2) ||
    mtn3.includes(p3) ||
    orange3.includes(p3)
  );
}

// --------- Payment form schema ----------
const paymentSchema = z.object({
  full_name: z
    .string()
    .min(2, "Full name must be at least 2 characters.")
    .max(80)
    .trim(),
  email: z.string().email("Please enter a valid email address.").trim(),
  momo_number: z
    .string()
    .min(8, "Please enter a valid MoMo number.")
    .transform((v) => v.trim())
    .refine((v) => isMtnOrOrangeCameroon(normalizeCameroonPhone(v)), {
      message: "MoMo number must be a valid Cameroon MTN or Orange number.",
    }),
});

type PaymentForm = z.infer<typeof paymentSchema>;

export default function PublicPaymentPage() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PaymentForm>({
    resolver: zodResolver(paymentSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues: {
      full_name: "",
      email: "",
      momo_number: "",
    },
  });

  const onSubmit = async (values: PaymentForm) => {
    setSubmitError(null);
    setSubmitSuccess(false);
    setIsSubmitting(true);

    try {
      const payload = {
        ...values,
        momo_number: normalizeCameroonPhone(values.momo_number),
        product_id: mockProduct.id,
      };

      // ✅ TODO: call your public payment API here
      // await fetch("/api/pay", { method: "POST", body: JSON.stringify(payload) });

      console.log("Payment payload (ready for API):", payload);

      // Static success state
      setSubmitSuccess(true);
    } catch {
      setSubmitError("Payment initialization failed. Please try again.");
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
                src={mockProduct.imageUrl}
                alt={mockProduct.title}
                className="h-72 w-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h1 className="text-lg font-semibold text-slate-900">
                    {mockProduct.title}
                  </h1>
                  {mockProduct.description ? (
                    <p className="mt-2 text-sm text-slate-600">
                      {mockProduct.description}
                    </p>
                  ) : (
                    <p className="mt-2 text-sm text-slate-400 italic">
                      No description
                    </p>
                  )}
                </div>

                <div className="shrink-0 rounded-xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white">
                  {formatCurrencyXaf(mockProduct.price)}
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
                      {merchant.full_name}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Phone
                      className="h-4 w-4 text-slate-500"
                      aria-hidden="true"
                    />
                    <span>{merchant.phone}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Mail
                      className="h-4 w-4 text-slate-500"
                      aria-hidden="true"
                    />
                    <span>{merchant.email}</span>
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
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-700">
                  Payment initialized successfully (static). Plug your API next.
                </div>
              ) : null}

              <TextInput<PaymentForm>
                label="Full name"
                name="full_name"
                register={register}
                error={errors.full_name?.message}
                placeholder="e.g., John Doe"
                autoComplete="name"
                disabled={isSubmitting}
              />

              <TextInput<PaymentForm>
                label="Email"
                name="email"
                register={register}
                error={errors.email?.message}
                placeholder="you@example.com"
                type="email"
                autoComplete="email"
                disabled={isSubmitting}
              />

              <TextInput<PaymentForm>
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
                  Pay {formatCurrencyXaf(mockProduct.price)}
                </Button>

                <p className="mt-3 text-center text-xs text-slate-500">
                  By continuing, you agree to the merchant’s terms.
                </p>
              </div>
            </form>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-900">Note</p>
              <p className="mt-1 text-xs text-slate-600">
                This is a static page with validation only. Your real payment
                flow will be added in the submit handler.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
