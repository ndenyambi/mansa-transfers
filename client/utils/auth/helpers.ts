export function startsWithAny(pathname: string, prefixes: string[]) {
  // Normalize and treat each as a prefix ("/x" guards "/x" and "/x/...").
  return prefixes.some((p) => {
    const pref = p.endsWith("/") ? p.slice(0, -1) : p;
    if (pref === "") return pathname === "/";
    return pathname === pref || pathname.startsWith(pref + "/");
  });
}

export function formatNextParam(pathname: string, search: string) {
  const raw = `${pathname}${search || ""}`;
  return encodeURIComponent(raw)
    .replace(/%20/g, "+") // spaces -> '+'
    .replace(/%2B/g, "+") // keep literal '+'
    .replace(/%2F/g, "/") // show slashes
    .replace(/%3F/g, "?") // show '?'
    .replace(/%3D/g, "=") // show '='
    .replace(/%26/g, "&"); // show '&'
}

export function isServer() {
  return typeof window === "undefined";
}
