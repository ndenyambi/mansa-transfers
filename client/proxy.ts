import { NextResponse, type NextRequest } from "next/server";
import {
  ACCESS_TOKEN_COOKIE,
  PROTECTED_PREFIXES,
  GUEST_ONLY_PREFIXES,
  SIGNIN_ROUTE,
  DEFAULT_AUTHED_REDIRECT,
  startsWithAny,
  formatNextParam,
} from "@/utils";

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const search = req.nextUrl.search;

  // 5) Now URL is /{locale}/..., run auth logic on the internal path (without locale)
  const token = req.cookies.get(ACCESS_TOKEN_COOKIE)?.value;

  const isProtected = startsWithAny(pathname, PROTECTED_PREFIXES);
  const isGuestOnly = startsWithAny(pathname, GUEST_ONLY_PREFIXES);

  if (isProtected && !token) {
    const url = req.nextUrl.clone();
    url.pathname = SIGNIN_ROUTE;
    url.search = `?next=${formatNextParam(pathname, search)}`;
    return NextResponse.redirect(url);
  }

  if (isGuestOnly && token) {
    const url = req.nextUrl.clone();
    url.pathname = DEFAULT_AUTHED_REDIRECT;
    url.search = "";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|css|pdf|js|map|txt|woff2?|ttf|otf|eot)).*)",
  ],
};
