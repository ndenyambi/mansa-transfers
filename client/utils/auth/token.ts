import type { SetTokenOptions } from "@/types";
import {
  ACCESS_TOKEN_COOKIE,
  clearCookieClient,
  clearCookieServer,
  getCookieClient,
  getCookieServer,
  isServer,
  setCookieClient,
  setCookieServer,
} from "@/utils";

export async function setToken(token: string, opts?: SetTokenOptions) {
  if (isServer()) return setCookieServer(ACCESS_TOKEN_COOKIE, token, opts);
  return setCookieClient(ACCESS_TOKEN_COOKIE, token, opts);
}

export async function getToken(): Promise<string | undefined> {
  if (isServer()) return getCookieServer(ACCESS_TOKEN_COOKIE);
  return getCookieClient(ACCESS_TOKEN_COOKIE);
}

export async function clearToken(opts?: SetTokenOptions) {
  if (isServer()) return clearCookieServer(ACCESS_TOKEN_COOKIE, opts);
  return clearCookieClient(ACCESS_TOKEN_COOKIE, opts);
}

// Optional: synchronous client-only getter (handy inside useEffect guards)
export function getTokenSyncClient(): string | undefined {
  if (isServer()) return undefined;
  return getCookieClient(ACCESS_TOKEN_COOKIE);
}
