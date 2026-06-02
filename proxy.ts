import { decodeJwt } from "jose";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

// Define paths that require authentication and those that are for auth only
const protectedPaths = ["/user-dashboard", "/admin-dashboard"];
const authPaths = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
];
const fullAdminRoles = new Set(["ADMIN", "SUPER_ADMIN"]);
const limitedAdminRoles = new Set(["EMPLOYEE", "MANAGER"]);
const allowedLimitedAdminPrefixes = [
  "/admin-dashboard/users",
  "/admin-dashboard/orders",
  "/admin-dashboard/payment",
];

type DecodedToken = {
  role?: string;
  userRole?: string;
  user?: {
    role?: string;
    userRole?: string;
  };
  data?: {
    role?: string;
    userRole?: string;
  };
};

const normalizeRole = (role?: string) => role?.trim().toUpperCase();

const getRoleFromToken = (accessToken: string) => {
  const decoded = decodeJwt(accessToken) as DecodedToken;

  const rawRole =
    decoded.role ??
    decoded.userRole ??
    decoded.user?.role ??
    decoded.user?.userRole ??
    decoded.data?.role ??
    decoded.data?.userRole;

  return normalizeRole(rawRole);
};

const isFullAdminRole = (role?: string) => Boolean(role && fullAdminRoles.has(role));

const isLimitedAdminRole = (role?: string) =>
  Boolean(role && limitedAdminRoles.has(role));

const isAdminRole = (role?: string) =>
  isFullAdminRole(role) || isLimitedAdminRole(role);

const isAllowedLimitedAdminPath = (pathname: string) =>
  allowedLimitedAdminPrefixes.some((prefix) => pathname.startsWith(prefix));

const getAdminDefaultRedirect = (role?: string) =>
  isLimitedAdminRole(role) ? "/admin-dashboard/users" : "/admin-dashboard";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Get token from cookies
  const accessToken = request.cookies.get("accessToken")?.value;

  // 1. If hitting auth pages (login/register/etc.) while already logged in
  if (authPaths.some((path) => pathname.startsWith(path))) {
    if (accessToken) {
      try {
        const role = getRoleFromToken(accessToken);

        if (isAdminRole(role)) {
          return NextResponse.redirect(
            new URL(getAdminDefaultRedirect(role), request.url),
          );
        }

        return NextResponse.redirect(new URL("/user-dashboard", request.url));
      } catch (error) {
        console.error("Token decoding failed in middleware:", error);
        // If token is invalid, let them stay on auth pages
        return NextResponse.next();
      }
    }
    return NextResponse.next();
  }

  // 2. If hitting protected paths
  if (protectedPaths.some((path) => pathname.startsWith(path))) {
    // Allow public access to reputation-analyze even within user-dashboard
    if (pathname === "/user-dashboard/reputation-analyze") {
      return NextResponse.next();
    }

    if (!accessToken) {
      // Not logged in, redirect to login page
      return NextResponse.redirect(new URL("/login", request.url));
    }

    try {
      const role = getRoleFromToken(accessToken);

      // Role-based authorization
      if (pathname.startsWith("/admin-dashboard")) {
        if (!isAdminRole(role)) {
          return NextResponse.redirect(new URL("/user-dashboard", request.url));
        }

        if (isLimitedAdminRole(role) && !isAllowedLimitedAdminPath(pathname)) {
          return NextResponse.redirect(
            new URL("/admin-dashboard/users", request.url),
          );
        }
      }

      if (pathname.startsWith("/user-dashboard") && isAdminRole(role)) {
        return NextResponse.redirect(
          new URL(getAdminDefaultRedirect(role), request.url),
        );
      }
    } catch (error) {
      console.error("Token decoding failed in middleware:", error);
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    "/user-dashboard/:path*",
    "/admin-dashboard/:path*",
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
  ],
};
