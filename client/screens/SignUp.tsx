"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { TextInput, Button } from "@/components";
import {
  api,
  DEFAULT_AUTHED_REDIRECT,
  normalizeCameroonPhone,
  setToken,
  SignUpForm,
  signUpSchema,
} from "@/utils";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AuthApiRes, type AuthUniqueField } from "@/types";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function SignUpScreen() {
  const router = useRouter();
  const uniqueFields: AuthUniqueField[] = ["email", "phone"];
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    control,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signUpSchema),
  });

  const formValues = useWatch({ control });
  const emailValue = formValues?.email;
  const phoneValue = formValues?.phone;

  const onSubmit = async (values: SignUpForm) => {
    // Make sure form only submits when email and phone are new
    if (uniqueFields.some((field) => hasUniqueError(field))) return;

    // Everything is okay. Begin form submission
    setIsSubmitting(true);
    try {
      const res = await api.post<AuthApiRes>("/auth/signup", {
        ...values,
        phone: normalizeCameroonPhone(values.phone),
      });

      reset();
      toast.success(res.message);
      await setToken(res.token);
      router.push(DEFAULT_AUTHED_REDIRECT);
    } catch (error) {
      toast.error((error as Error)?.message);
      setIsSubmitting(false);
    }
  };

  const hasUniqueError = useCallback(
    (field: AuthUniqueField) => errors[field]?.type === "taken",
    [errors],
  );

  const validateFieldAgainstSchema = useCallback(
    (field: AuthUniqueField, value: string): boolean => {
      try {
        if (field === "email") {
          signUpSchema.shape.email.parse(value);
          return true;
        }
        if (field === "phone") {
          signUpSchema.shape.phone.parse(value);
          return true;
        }
      } catch {
        return false;
      }
      return false;
    },
    [],
  );

  const checkFieldUniqueness = useCallback(
    async (field: AuthUniqueField, value: string) => {
      if (!value || !validateFieldAgainstSchema(field, value)) return;

      try {
        await api.post("/auth/unique/check", { [field]: value });
        if (hasUniqueError(field)) clearErrors(field);
      } catch (error) {
        setError(field, {
          type: "taken",
          message: (error as Error)?.message as string,
        });
      }
    },
    [validateFieldAgainstSchema, setError, clearErrors, hasUniqueError],
  );

  // Debounced uniqueness checks
  useEffect(() => {
    if (!emailValue || !validateFieldAgainstSchema("email", emailValue)) return;

    const timeoutId = setTimeout(() => {
      checkFieldUniqueness("email", emailValue);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [emailValue, validateFieldAgainstSchema, checkFieldUniqueness]);

  useEffect(() => {
    if (!phoneValue || !validateFieldAgainstSchema("phone", phoneValue)) return;

    const timeoutId = setTimeout(() => {
      checkFieldUniqueness("phone", normalizeCameroonPhone(phoneValue));
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [phoneValue, validateFieldAgainstSchema, checkFieldUniqueness]);

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-white">
      <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-4 py-10">
        {/* Wider card on desktop to use horizontal space */}
        <div className="w-full max-w-2xl">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 text-center">
              <h1 className="text-xl font-semibold text-slate-900">
                Create your account
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Simple, fast, and secure.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <TextInput
                  label="First name"
                  name="first_name"
                  register={register}
                  error={errors.first_name?.message}
                  placeholder="John"
                  autoComplete="given-name"
                />

                <TextInput
                  label="Last name"
                  name="last_name"
                  register={register}
                  error={errors.last_name?.message}
                  placeholder="Doe"
                  autoComplete="family-name"
                />

                <TextInput
                  label="Email"
                  name="email"
                  register={register}
                  error={errors.email?.message}
                  placeholder="you@example.com"
                  type="email"
                  autoComplete="email"
                />

                <TextInput
                  label="Phone (MTN or Orange)"
                  name="phone"
                  register={register}
                  error={errors.phone?.message}
                  placeholder="+237 6xx xxx xxx"
                  inputMode="tel"
                  autoComplete="tel"
                  helperText="Examples: 6xxxxxxxx, +2376xxxxxxxx"
                />

                {/* Password spans full width (still compact) */}
                <div className="lg:col-span-2">
                  <TextInput
                    label="Password"
                    name="password"
                    register={register}
                    error={errors.password?.message}
                    placeholder="••••••••"
                    type="password"
                    autoComplete="new-password"
                  />
                </div>

                {/* Button full width */}
                <div className="lg:col-span-2 pt-1">
                  <Button
                    type="submit"
                    className="w-full"
                    isLoading={isSubmitting}
                    disabled={isSubmitting} // only disable while submitting
                    loadingText="Creating account..."
                  >
                    Create account
                  </Button>

                  <p className="mt-6 text-center text-sm text-slate-600">
                    Already have an account?{" "}
                    <Link
                      href="/login"
                      className="font-semibold text-slate-900 underline decoration-slate-300 underline-offset-4 hover:decoration-slate-500"
                    >
                      Sign in
                    </Link>
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
