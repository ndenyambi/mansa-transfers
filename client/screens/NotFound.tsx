"use client";

import { ACCESS_TOKEN_COOKIE, getCookieClient } from "@/utils";
import Link from "next/link";

const NotFoundScreen = () => {
  const token = getCookieClient(ACCESS_TOKEN_COOKIE);

  return (
    <div className="h-screen bg-linear-to-b from-slate-50 to-white">
      <div className="mx-auto flex max-w-3xl flex-col justify-center h-full items-center px-4 py-16 text-center">
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-10 shadow-sm">
          <p className="text-sm font-semibold text-slate-500">404</p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900">
            Page not found
          </h1>
          <p className="mt-3 text-sm text-slate-600">
            The page you’re looking for doesn’t exist or may have been moved.
          </p>

          <Link
            href="/login"
            className="inline-flex capitalize mt-8 items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-200"
          >
            Go to {token ? "dashboard" : "login"}
          </Link>
        </div>

        <p className="mt-6 text-xs text-slate-500">
          If you think this is a mistake, check the link or go back.
        </p>
      </div>
    </div>
  );
};

export default NotFoundScreen;
