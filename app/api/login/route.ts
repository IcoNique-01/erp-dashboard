import axios from "axios";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

interface formProp {
  email: string;
  password: string;
}
export async function POST(request: Request) {
  const API_BASE_URL = process.env.API_BASE_URL;
  const cookieStore = await cookies();
  const formData: formProp = await request.json();
  const loginRequest = async (API_BASE_URL: string, formData: formProp) => {
    return await axios.post(`${API_BASE_URL}/erp-login`, formData, {
      timeout: 10000,
      headers: { Accept: "application/json" },
    });
  };

  if (!API_BASE_URL) {
    return NextResponse.json(
      {
        success: false,
        message: "Server configuration error. Missing variable",
      },
      { status: 500 },
    );
  }

  let response;
  try {
    response = await loginRequest(API_BASE_URL, formData);

    const drop = response.data;

    if (drop.refresh_token) {
      cookieStore.set("user_refresh_token", drop.refresh_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
        sameSite: "lax",
      });
    }

    return NextResponse.json(
      {
        success: true,
        message: drop.message,
        access_token: drop.access_token,
      },
      { status: response.status },
    );
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      return NextResponse.json(
        {
          success: false,
          message: error.response.data.message || "Request failed.",
        },
        { status: error.response.status },
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Connection to secure authenticated server failed.",
      },
      { status: 500 },
    );
  }
}
