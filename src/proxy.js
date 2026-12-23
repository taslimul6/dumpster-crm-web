import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { homeFor, ROLES } from "@/lib/roles";

const AREAS = [
  ["/admin", ROLES.admin],
  ["/operator", ROLES.operator],
  ["/dashboard", ROLES.customer],
];

// Server-side page protection. The API checks every request again with the JWT.
export async function proxy(request) {
  const { pathname } = request.nextUrl;
  const session = await auth.api.getSession({ headers: request.headers });
  const area = AREAS.find(([prefix]) => pathname === prefix || pathname.startsWith(`${prefix}/`));
  const go = (path) => NextResponse.redirect(new URL(path, request.url));

  if (!session) return area ? go("/login") : NextResponse.next();

  const home = homeFor(session.user.role);
  if (!area) return go(home); // signed-in users do not need /login or /register
  if (session.user.role !== area[1] || pathname !== home) return go(home);
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/operator/:path*", "/admin/:path*", "/login", "/register"],
};
