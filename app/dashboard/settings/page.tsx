import type { Metadata } from "next";
import Navbar from "../Navbar";

export const metadata: Metadata = {
  title: "Settings",
  description: "Manage your account, preferences, and business settings.",
};

export default function page() {
  return (
    <section className="flex flex-col space-y-3 w-full">
      <div className=" sticky top-0">
        <Navbar title="user settings" />
      </div>
    </section>
  );
}
