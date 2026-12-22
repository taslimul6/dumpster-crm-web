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

  if (!session) return area ? go("/unauthorized") : NextResponse.next();

  if (!area) return go(homeFor(session.user.role)); // signed-in users do not need /login or /register
  if (session.user.role !== area[1]) return go("/access-denied");
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/operator/:path*", "/admin/:path*", "/login", "/register"],
};
