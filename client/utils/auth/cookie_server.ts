import type { SetTokenOptions } from "@/types";

export async function setCookieServer(
  name: string,
  value: string,
  opts: SetTokenOptions = {},
) {
  const { cookies } = await import("next/headers");
  const cookieStore = await cookies();

  const {
    maxAgeSeconds = 60 * 60 * 24 * 180, // 180 days
    path = "/",
    sameSite = "lax",
    secure = process.env.NODE_ENV === "production",
    domain,
  } = opts;

  cookieStore.set(name, value, {
    maxAge: maxAgeSeconds,
    path,
    sameSite,
    secure,
    // httpOnly: true, // <- enable if you want HttpOnly (then client cannot read token)
    domain,
  });
}

export async function getCookieServer(name: string) {
  const { cookies } = await import("next/headers");
  const cookieStore = await cookies();

  return cookieStore.get(name)?.value;
}

export async function clearCookieServer(
  name: string,
  opts: SetTokenOptions = {},
) {
  await setCookieServer(name, "", { ...opts, maxAgeSeconds: 0 });
}
