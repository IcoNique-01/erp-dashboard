import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AuthProvider } from "@/lib/AuthContext";
import Wrapper from "./Wrapper";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Enterprise Resource Planning",
  description:
    "Iconic ERP is a business management platform for tracking sales, inventory, customers, and performance analytics in one place.",
  applicationName: "Iconic ERP",
  keywords: [
    "ERP",
    "dashboard",
    "sales",
    "inventory",
    "customers",
    "analytics",
  ],
  icons: {
    icon: "/assets/img/Nexus ERP Growth Emblem-logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col items-center justify-center">
        <AuthProvider>
          <Wrapper>{children}</Wrapper>
        </AuthProvider>
      </body>
    </html>
  );
}
