import { NextResponse, NextRequest } from "next/server";
import { cookies } from "next/headers";

export async function POST(request: NextRequest) {
  const cookieStore = await cookies();
  const refresh_token = cookieStore.get("user_refresh_token")?.value;

  if (!refresh_token) {
    return NextResponse.json(
      {
        success: false,
        message: "Authenticated cookie not detected",
      },
      { status: 401 },
    );
  }

  cookieStore.delete("user_refresh_token");

  return NextResponse.json(
    {
      success: true,
      message: "Logout successful",
    },
    { status: 200 },
  );
}
