import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isClerkEnabled } from "@/lib/auth-config";

const protectedRoutePrefixes = [
  "/dashboard",
  "/history",
  "/favorites",
  "/settings",
  "/api/generate-image",
  "/api/enhance-prompt",
  "/api/history",
  "/api/favorite",
  "/api/image",
];

export default async function middleware(req: NextRequest) {
  // If Clerk is not configured, let all requests through
  if (!isClerkEnabled()) {
    return NextResponse.next();
  }

  const pathname = req.nextUrl.pathname;
  const isProtectedRoute = protectedRoutePrefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );

  if (!isProtectedRoute) {
    return NextResponse.next();
  }

  // Dynamically import Clerk middleware only for routes that actually need auth.
  const { clerkMiddleware } = await import("@clerk/nextjs/server");

  return clerkMiddleware((auth, request) => {
    auth.protect();
  })(req, {} as never);
}

export const config = {
  matcher: [
    // Skip Next.js internals and all static files
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
