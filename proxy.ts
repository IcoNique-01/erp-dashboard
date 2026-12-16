import { NextRequest, NextResponse } from "next/server";

export default async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const refresh_token = request.cookies.get("user_refresh_token")?.value;

  const clearCookies = () => {
    const response = NextResponse.redirect(new URL("/", request.url));

    response.cookies.delete("user_refresh_token");
    return response;
  };

  if (!refresh_token) {
    return clearCookies();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
