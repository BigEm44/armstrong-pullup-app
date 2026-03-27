import { NextResponse, type NextRequest } from "next/server";

export default async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const sessionCookie = request.cookies.get("better-auth.session_token");

  const isAuthPage =
    pathname.startsWith("/login") || pathname.startsWith("/signup");
  const isDashboardPage =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/workout") ||
    pathname.startsWith("/history");
  const isRoot = pathname === "/";

  if (sessionCookie && (isAuthPage || isRoot)) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  if (!sessionCookie && isDashboardPage) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
