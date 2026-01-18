"use client";

import { ACCESS_TOKEN_COOKIE, clearCookieClient } from "@/utils";

export default function ErrorScreen() {
  const goToLogin = () => {
    clearCookieClient(ACCESS_TOKEN_COOKIE);
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-white">
      <div className="mx-auto flex min-h-screen max-w-3xl items-center justify-center px-4 py-16">
        <div className="w-full rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center shadow-sm sm:px-10">
          <p className="text-sm font-semibold text-slate-500">Error</p>

          <h2 className="mt-2 text-2xl font-semibold text-slate-900">
            Something went wrong
          </h2>

          <p className="mt-3 text-sm text-slate-600">
            An unexpected error occurred. Please try again.
          </p>

          <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex capitalize items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-200"
            >
              Try again
            </button>

            <button
              onClick={goToLogin}
              className="inline-flex capitalize items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100"
            >
              Go to login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
