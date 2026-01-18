// Access token cookie key
export const ACCESS_TOKEN_COOKIE = "access_token";

// Routes that require authentication
export const PROTECTED_PREFIXES = [
  "/dashboard",
  // add more prefixes...
];

// Routes that are accessible only to guests (not authenticated users)
export const GUEST_ONLY_PREFIXES = [
  "/login",
  "/signup",
  // add more...
];

export const SIGNIN_ROUTE = "/login";
export const DEFAULT_AUTHED_REDIRECT = "/dashboard";
