import type { SetTokenOptions } from "@/types";

export function setCookieClient(
  name: string,
  value: string,
  opts: SetTokenOptions = {},
) {
  const {
    maxAgeSeconds = 60 * 60 * 24 * 30,
    path = "/",
    sameSite = "lax",
    secure = typeof window !== "undefined" &&
      window.location.protocol === "https:",
    domain,
  } = opts;

  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    `Path=${path}`,
    `Max-Age=${maxAgeSeconds}`,
    `SameSite=${sameSite}`,
  ];
  if (secure) parts.push("Secure");
  if (domain) parts.push(`Domain=${domain}`);

  document.cookie = parts.join("; ");
}

export function getCookieClient(name: string) {
  const cookie = document.cookie
    .split("; ")
    .find((row) => row.startsWith(name + "="));
  return cookie ? decodeURIComponent(cookie.split("=")[1]) : undefined;
}

export function clearCookieClient(name: string, opts: SetTokenOptions = {}) {
  setCookieClient(name, "", { ...opts, maxAgeSeconds: 0 });
}
