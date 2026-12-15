import { NextRequest, NextResponse } from "next/server";

export default async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const refresh_token = request.cookies.get("user_refresh_token")?.value;

  const clearCookies = () => {
    request.cookies.delete("user_refresh_token");
    return NextResponse.redirect(new URL("/", request.url));
  };

  if (!refresh_token) {
    return clearCookies();
  }

  if (pathname === "/dashboard" || pathname === "/dashboard/") {
    return NextResponse.redirect(new URL("/dashboard", request.nextUrl));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
