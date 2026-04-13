import { NextResponse, type NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import type { UserRole } from "@/generated/prisma/client";

interface RouteGuard {
  pattern: RegExp;
  allowedRoles: UserRole[];
}

const PROTECTED_ROUTES: RouteGuard[] = [
  {
    pattern: /^\/painel(\/.*)?$/,
    allowedRoles: ["BUYER", "SELLER", "OWNER", "AGENT", "AGENCY", "MANAGER"],
  },
  {
    pattern: /^\/criar-anuncio(\/.*)?$/,
    allowedRoles: ["SELLER", "OWNER", "AGENT", "AGENCY", "MANAGER"],
  },
];

interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();

function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const existing = buckets.get(key);

  if (!existing || existing.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (existing.count >= limit) return false;

  existing.count += 1;
  return true;
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  const real = request.headers.get("x-real-ip");
  if (real) return real;
  return "unknown";
}

function applySecurityHeaders(response: NextResponse): NextResponse {
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  return response;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const ip = getClientIp(request);

  // Rate limit: 100 req/min global, 30 req/min on auth, 10 req/min on upload
  const isAuthPath = pathname.startsWith("/api/auth") || pathname === "/login" || pathname === "/registo";
  const isUploadPath = pathname.startsWith("/api/upload");

  const limit = isUploadPath ? 10 : isAuthPath ? 30 : 100;
  const bucketKey = `${ip}:${isUploadPath ? "upload" : isAuthPath ? "auth" : "global"}`;

  if (!rateLimit(bucketKey, limit, 60_000)) {
    return new NextResponse("Too Many Requests", {
      status: 429,
      headers: { "Retry-After": "60" },
    });
  }

  // Remove trailing slashes
  if (pathname !== "/" && pathname.endsWith("/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(0, -1);
    return NextResponse.redirect(url, 308);
  }

  // Auth guards
  const guard = PROTECTED_ROUTES.find((r) => r.pattern.test(pathname));
  if (guard) {
    const token = await getToken({
      req: request,
      secret: process.env.NEXTAUTH_SECRET,
    });

    if (!token) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = "/login";
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }

    const role = token.role as UserRole | undefined;
    if (!role || !guard.allowedRoles.includes(role)) {
      const forbidden = request.nextUrl.clone();
      forbidden.pathname = "/painel";
      return NextResponse.redirect(forbidden);
    }
  }

  return applySecurityHeaders(NextResponse.next());
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images|fonts).*)"],
};
