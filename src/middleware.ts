import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_ROUTES = ["/login", "/register"];
const AUTH_REQUIRED_ROUTES = ["/dashboard", "/surveys", "/chat"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("earneasy_auth")?.value;
  const isAuthenticated = !!token;

  // Redirect authenticated users away from login/register
  if (isAuthenticated && PUBLIC_ROUTES.includes(pathname)) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // Protect auth-required routes
  if (!isAuthenticated && AUTH_REQUIRED_ROUTES.some((r) => pathname === r || pathname.startsWith(r + "/"))) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/surveys/:path*", "/chat/:path*", "/login", "/register"],
};
